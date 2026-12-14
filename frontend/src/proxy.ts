import { NextResponse, type NextRequest } from "next/server";
import { apiUrl } from "@/lib/config";

/**
 * Forwards browser calls to `/api/*` to the backend API (set by `API_URL`),
 * keeping the path and query string. The browser only ever talks to this app,
 * so the API needs no CORS setup and its address is never exposed.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  return NextResponse.rewrite(new URL(`${pathname}${search}`, apiUrl()));
}

export const config = {
  matcher: "/api/:path*",
};
