import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const nextConfig: NextConfig = {
  // Pin the project root: a stray lockfile in the home folder otherwise
  // makes Turbopack watch the wrong directory and serve stale builds.
  turbopack: {
    root: path.dirname(fileURLToPath(import.meta.url)),
  },
  // removes next js button
  devIndicators: false,
  images: {
    domains: ["lh3.googleusercontent.com", "mn-la.com", "cdn.shopify.com"],
  },

  /* config options here */
};

export default nextConfig;
