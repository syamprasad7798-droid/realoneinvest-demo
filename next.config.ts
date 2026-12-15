import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // proxy.ts handles old trailing-slash URLs in one hop together with the redirect map.
  skipTrailingSlashRedirect: true,
  async redirects() {
    // Old WordPress image URLs: the files were copied to /media with the same year/month path.
    return [{ source: "/wp-content/uploads/:path*", destination: "/media/:path*", permanent: true }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
