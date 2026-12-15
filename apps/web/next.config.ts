import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

if (process.env.OPSREPLAY_STANDALONE === "1") {
  nextConfig.output = "standalone";
}

export default nextConfig;
