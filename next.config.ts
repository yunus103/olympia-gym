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
};

export default nextConfig;
