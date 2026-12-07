import { NextResponse } from "next/server";
import { getCanonicalPath } from "./lib/slugs";

export function proxy(request) {
  const { pathname } = request.nextUrl;

  const canonicalPath = getCanonicalPath(pathname);
  if (canonicalPath !== pathname && /^\/(?:projects|services|contact)(?:\/[a-z0-9-]+)?$/.test(canonicalPath)) {
    const url = request.nextUrl.clone();
    url.pathname = canonicalPath;
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.svg|manifest.json|.*\\..*).*)"],
};
