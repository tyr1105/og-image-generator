import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/og-image-generator",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
