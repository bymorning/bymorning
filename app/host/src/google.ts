/**
 * The deployment's Google access tokens for Vertex AI. Core reads the
 * Installation's project, location and federation from BYMORNING_VERTEX_*
 * (validated by `Host.resolve`); this source only exchanges a stored
 * service-account key, or the deployment's AWS identity, for a token.
 */
export { source as credential } from "@bymorning/backend-google/credential"
