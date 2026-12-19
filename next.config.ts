import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  experimental: {
    globalNotFound: true,
  },
  // Turkish (the default language) is served at "/" without a middleware: config rewrites/redirects
  // are resolved by the platform router and are not billed as Middleware invocations.
  async rewrites() {
    return [{ source: "/", destination: "/tr" }];
  },
  async redirects() {
    return [{ source: "/tr", destination: "/", permanent: true }];
  },
  // Vercel serves /public with max-age=0, so every home view re-requests both hero GLBs (304s still
  // count as Edge Requests). Rename the file when a model changes, or visitors may keep the old one for a week.
  async headers() {
    return [
      {
        source: "/assets/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
