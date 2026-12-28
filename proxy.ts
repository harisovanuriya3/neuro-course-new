import { NextResponse, type NextRequest } from "next/server";
import { htmlLanguage, normalizeLanguage } from "./lib/interface";

const unverifiedUnusedPortraits = new Set([
  "/images/module1/virtual-patient-real.webp",
  "/images/module1/virtual-teacher-real.webp",
]);

function excludedMediaPath(path: string) {
  return path === "/neuro_recovery_verified_assets"
    || path.startsWith("/neuro_recovery_verified_assets/")
    || unverifiedUnusedPortraits.has(path);
}

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  // Preserve archival copies in source, but do not deliver them as course media.
  if (excludedMediaPath(path)) return new NextResponse(null, { status: 404 });
  if (path === "/_next/image") {
    const source = request.nextUrl.searchParams.get("url");
    if (source?.startsWith("/") && !source.startsWith("//")) {
      try {
        const sourcePath = decodeURIComponent(new URL(source, request.nextUrl.origin).pathname);
        if (excludedMediaPath(sourcePath)) return new NextResponse(null, { status: 404 });
      } catch { return new NextResponse(null, { status: 400 }); }
    }
    return NextResponse.next();
  }
  const headers = new Headers(request.headers);
  headers.set("x-course-language", htmlLanguage[normalizeLanguage(request.nextUrl.searchParams.get("lang"))]);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/_next/image", "/images/module1/virtual-patient-real.webp", "/images/module1/virtual-teacher-real.webp",
    "/neuro_recovery_verified_assets/:path*", "/", "/modules/:path*", "/modules-dynamic/:path*",
    "/login", "/dashboard", "/calendar", "/resources", "/sections", "/draw", "/exam", "/module-15-lab", "/module-16-lab", "/module-17-lab", "/module-18-lab"],
};
