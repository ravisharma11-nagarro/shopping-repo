import type { NextConfig } from "next";
import path from "node:path";

const DOCS_URL = "http://localhost:3004";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  transpilePackages: [
    "@repo/ui",
    "repo/tailwind-config",
  ],

  output: "standalone",
  outputFileTracingRoot: path.join(__dirname, "../../"),

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "localhost",
      },
    ],
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
  },
  async rewrites() {
    return [
      {
        source: "/docs",
        destination: `${DOCS_URL}/docs`,
      },
      {
        source: "/docs/:path*",
        destination: `${DOCS_URL}/docs/:path*`,
      },
    ];
  },
};

export default nextConfig;