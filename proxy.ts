import { NextResponse, type NextRequest } from "next/server";
import { htmlLanguage, normalizeLanguage } from "./lib/interface";

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  // Recovery copies are retained for the author; they are not course entry points.
  if (path === "/neuro_recovery_verified_assets" || path.startsWith("/neuro_recovery_verified_assets/")) {
    return new NextResponse(null, { status: 404 });
  }
  const headers = new Headers(request.headers);
  headers.set("x-course-language", htmlLanguage[normalizeLanguage(request.nextUrl.searchParams.get("lang"))]);
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: ["/neuro_recovery_verified_assets/:path*", "/", "/modules/:path*", "/modules-dynamic/:path*", "/login", "/dashboard", "/calendar", "/resources", "/draw", "/exam", "/module-15-lab", "/module-16-lab", "/module-17-lab", "/module-18-lab"] };
