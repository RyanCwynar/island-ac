import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/island-ac",
  assetPrefix: "/island-ac/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
