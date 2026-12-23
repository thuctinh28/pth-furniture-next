import type { NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";

// ─── Locale routing middleware ────────────────────────────────────────────────
// Routes:
//   /           → redirects to /en (default)
//   /en/...     → English pages
//   /vi/...     → Vietnamese pages
//
// URL strategy: prefix-based (/en, /vi) rather than subdomain
// so that social sharing and SEO work cleanly on a single domain.

const localise = createMiddleware({
  locales: ["en", "vi"],
  defaultLocale: "en",
  localePrefix: "always",

  // Alternate link headers for SEO hreflang
  alternateLinks: true,
});

export default function middleware(request: NextRequest) {
  const response = localise(request);
  const rewrite = response.headers.get("x-middleware-rewrite");
  // Prefixed routes already match the app directory. Avoid proxying a
  // same-path rewrite when Next normalises a loopback IP to localhost.
  if (rewrite && /^\/(en|vi)(?:\/|$)/.test(request.nextUrl.pathname)) {
    const target = new URL(rewrite);
    if (
      target.pathname === request.nextUrl.pathname &&
      target.search === request.nextUrl.search
    ) {
      response.headers.delete("x-middleware-rewrite");
      response.headers.set("x-middleware-next", "1");
    }
  }
  return response;
}

export const config = {
  // Match all paths except Next.js internals and static files
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|mp4|webm|glb|gltf|woff|woff2|ttf|otf)).*)",
  ],
};
