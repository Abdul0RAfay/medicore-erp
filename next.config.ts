import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  serverExternalPackages: ["mongoose", "bcryptjs"],
  images: {
    // Source files are 1280px or narrower. Do not ask the optimizer for a 2x frame larger than that.
    deviceSizes: [640, 768, 1024, 1280],
    imageSizes: [160, 320, 480, 640],
  },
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
