import type { NextConfig } from "next";

// GitHub Pages demo build (static files only). Set PAGES_BASE_PATH, e.g. "/realoneinvest-demo".
// Pages cannot run the redirect proxy, custom headers or server rendering, so those are left out
// of that build. The normal build (Vercel) is unchanged.
const pagesBasePath = process.env.PAGES_BASE_PATH;
const isPagesBuild = pagesBasePath !== undefined;

const baseConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
  // Free-licence stock photos (Unsplash) used for service and "why invest" imagery.
  images: { remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }] },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'" },
        ],
      },
    ];
  },
  // proxy.ts handles old trailing-slash URLs in one hop together with the redirect map.
  skipTrailingSlashRedirect: true,
  async redirects() {
    // Old WordPress image URLs: the files were copied to /media with the same year/month path.
    return [{ source: "/wp-content/uploads/:path*", destination: "/media/:path*", permanent: true }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const pagesConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
  output: "export",
  basePath: pagesBasePath || undefined,
  trailingSlash: true,
  images: { loader: "custom", loaderFile: "./src/lib/pages-image-loader.ts" },
  env: { NEXT_PUBLIC_BASE_PATH: pagesBasePath ?? "" },
  turbopack: baseConfig.turbopack,
};

const nextConfig = isPagesBuild ? pagesConfig : baseConfig;

export default nextConfig;
