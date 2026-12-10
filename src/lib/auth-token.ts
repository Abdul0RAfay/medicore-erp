import { getToken, type JWT } from "next-auth/jwt";
import type { NextRequest } from "next/server";

/**
 * Read the Auth.js session JWT from either cookie name.
 *
 * NextAuth rewrites the request URL to `AUTH_URL` before it sets the cookie.
 * When that URL is HTTPS the cookie is `__Secure-authjs.session-token` and the
 * JWT salt is that full name. `getToken()` defaults `secureCookie` to false, so
 * it looks for `authjs.session-token` and cannot decrypt the production cookie.
 * HTTP development uses the unprefixed name. Trying both keeps the proxy in
 * step with the route handler on either transport.
 */
export async function readSessionToken(request: NextRequest): Promise<JWT | null> {
  const secret = process.env.AUTH_SECRET;
  const secureToken = await getToken({ req: request, secret, secureCookie: true });
  if (secureToken) return secureToken;
  return getToken({ req: request, secret, secureCookie: false });
}
