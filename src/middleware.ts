import { NextRequest, NextResponse } from "next/server";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intlMiddleware = createIntlMiddleware(routing);

// Routes that require authentication
const protectedPrefixes = ["/portal", "/admin"];

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Strip locale prefix for route matching
  const pathnameWithoutLocale = pathname.replace(/^\/(en)/, "") || "/";

  // Check if this is a protected route
  const isProtected = protectedPrefixes.some((prefix) =>
    pathnameWithoutLocale.startsWith(prefix)
  );

  if (isProtected) {
    // Check for auth session (Auth.js v5 stores session token in cookie)
    const sessionToken =
      request.cookies.get("authjs.session-token")?.value ||
      request.cookies.get("__Secure-authjs.session-token")?.value;

    if (!sessionToken) {
      // Redirect to register with locale preserved
      const locale = pathname.match(/^\/(en)/)?.[1] || "en";
      const registerUrl = new URL(`/${locale}/register`, request.url);
      registerUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(registerUrl);
    }
  }

  // Run i18n middleware for all requests
  return intlMiddleware(request);
}

export const config = {
  matcher: [
    "/",
    "/(en)/:path*",
    "/((?!api|_next|_vercel|.*\\..*).*)",
  ],
};
