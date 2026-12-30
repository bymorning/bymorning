/**
 * The sign-in page for a person who was on `location`, so sign-in returns them there. The server admits only a
 * same-origin path as the redirect. Already on the sign-in page, the location is kept as it is, so a second
 * unauthorized redirect does not drop the first one's return path.
 */
export const loginPath = (location: { readonly pathname: string; readonly search: string; readonly hash: string }) => {
  if (location.pathname === "/login") return `${location.pathname}${location.search}`
  const current = `${location.pathname}${location.search}${location.hash}`
  return current === "/" ? "/login" : `/login?${new URLSearchParams({ redirect: current })}`
}
