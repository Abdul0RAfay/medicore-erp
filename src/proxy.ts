import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

import { ROUTE_GUARDS } from "@/config/navigation";
import { can, type Role } from "@/config/rbac";

const APP_PREFIXES = [
  "/dashboard",
  "/patients",
  "/appointments",
  "/billing",
  "/pharmacy",
  "/laboratory",
  "/staff",
  "/audit",
  "/settings",
  "/forbidden",
];

function isAppPath(pathname: string) {
  return APP_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = await getToken({
    req: request,
    secret: process.env.AUTH_SECRET,
  });
  const isLoggedIn = Boolean(token?.sub);
  const onApp = isAppPath(pathname);

  if (onApp && !isLoggedIn) {
    const url = new URL("/login", request.url);
    url.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(url);
  }

  if (isLoggedIn && (pathname === "/login" || pathname === "/register")) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  if (isLoggedIn && token?.role && pathname !== "/forbidden") {
    const guard = ROUTE_GUARDS.find((item) =>
      item.exact ? pathname === item.prefix : pathname === item.prefix || pathname.startsWith(`${item.prefix}/`),
    );
    if (guard && !can(token.role as Role, guard.permission)) {
      return NextResponse.redirect(new URL("/forbidden", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
