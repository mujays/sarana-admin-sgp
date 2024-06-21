import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
  const accessToken = request.cookies.get("session");
  const accessTokenProgram = request.cookies.get("session_program");

  if (request.nextUrl.pathname === "/login") {
    if (accessToken) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  if (request.nextUrl.pathname === "/" || request.nextUrl.pathname.startsWith("/core") || request.nextUrl.pathname.startsWith("/program")) {
    if (!accessToken) {
      return NextResponse.redirect(new URL(`/login`, request.url));
    }

    if (request.nextUrl.pathname.startsWith("/program")) {
      if (!accessTokenProgram) {
        return NextResponse.redirect(new URL(`/`, request.url));
      }
    }
  }
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ["/login/:path*", "/:path*"],
};
