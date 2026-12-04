/**
 * A PostgreSQL server that only negotiates TLS: it answers the client's SSLRequest with `S`, completes the
 * handshake with a self-signed certificate (for `localhost`, or for another name to prove hostname checks),
 * records whether the startup message arrived over it, and hangs up. It shows what TLS settings a caller
 * actually handed to the driver, without a real server.
 *
 * After the `S`, bytes are forwarded to a separate TLS listener: Bun cannot upgrade an accepted socket to a
 * server-side TLSSocket in place.
 */
export * as PostgresTLS from "./postgres-tls.js"

import { mkdtemp, rm, writeFile } from "node:fs/promises"
import { connect, createServer, type AddressInfo, type Server, type Socket } from "node:net"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { createServer as createTLSServer } from "node:tls"
import { Effect } from "effect"
import { cert, key, localhostCert, localhostKey } from "./tls.js"

/** PostgreSQL's SSLRequest: length 8, code 80877103. */
const sslRequest = Buffer.from([0, 0, 0, 8, 0x04, 0xd2, 0x16, 0x2f])

export interface Stub {
  readonly port: number
  /** A file holding the served certificate, which is its own CA, for `sslrootcert`. */
  readonly certificate: string
  /** Connections that asked for TLS. */
  readonly requests: () => number
  /** Connections whose startup message arrived over TLS, after the client accepted the certificate. */
  readonly startups: () => number
}

const listen = (server: Server, host?: string) =>
  new Promise<number>((resolve) => server.listen(0, host, () => resolve((server.address() as AddressInfo).port)))
const close = (server: Server) => new Promise<void>((resolve) => server.close(() => resolve()))

/** `localhost` serves a certificate for the name clients connect to; `other` one for `test.invalid`. */
export const make = (identity: "localhost" | "other" = "localhost") =>
  Effect.acquireRelease(
    Effect.promise(async () => {
      const served = identity === "localhost" ? { key: localhostKey, cert: localhostCert } : { key, cert }
      const directory = await mkdtemp(join(tmpdir(), "postgres-tls-"))
      const certificate = join(directory, "server.pem")
      await writeFile(certificate, served.cert)
      let requests = 0
      let startups = 0
      const sockets = new Set<Socket>()
      const track = (socket: Socket) => {
        sockets.add(socket)
        socket.on("close", () => sockets.delete(socket))
        socket.on("error", () => socket.destroy())
      }
      const tls = createTLSServer(served, (socket) => {
        track(socket)
        socket.once("data", () => {
          startups++
          socket.destroy()
        })
      })
      tls.on("tlsClientError", () => {})
      const tlsPort = await listen(tls, "127.0.0.1")
      const front = createServer((socket) => {
        track(socket)
        socket.once("data", (chunk) => {
          if (!chunk.equals(sslRequest)) return socket.destroy()
          requests++
          socket.write("S")
          const upstream = connect(tlsPort, "127.0.0.1")
          track(upstream)
          upstream.on("close", () => socket.destroy())
          socket.on("close", () => upstream.destroy())
          socket.pipe(upstream).pipe(socket)
        })
      })
      // Dual-stack, so `localhost` reaches it whichever address family resolves first.
      const port = await listen(front)
      const stub: Stub = { port, certificate, requests: () => requests, startups: () => startups }
      return { stub, servers: [front, tls], sockets, directory }
    }),
    ({ servers, sockets, directory }) =>
      Effect.promise(async () => {
        for (const socket of sockets) socket.destroy()
        await Promise.all(servers.map(close))
        await rm(directory, { recursive: true, force: true })
      }),
  ).pipe(Effect.map(({ stub }) => stub))
