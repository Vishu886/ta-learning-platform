import type { NextConfig } from "next";
import { withSerwist } from "@serwist/turbopack";

/**
 * Static export for GitHub Pages at
 * https://<username>.github.io/ta-learning-platform/
 */
const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? "/ta-learning-platform" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default withSerwist(nextConfig);
