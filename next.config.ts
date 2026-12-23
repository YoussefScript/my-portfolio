import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the app's current Next 16 rendering and compiler settings enabled.
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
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
