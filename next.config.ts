import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  output: "export",
  basePath: "",
  images: {
    unoptimized: true,
  },
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
