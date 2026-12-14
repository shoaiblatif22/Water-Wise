import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  async redirects() {
    return [
      // Links shared from the old Create React App frontend
      { source: "/bathingwater/:id", destination: "/bathing-waters/:id", permanent: true },
    ];
  },
};

export default nextConfig;
