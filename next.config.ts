import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

module.exports = {
  experimental: {
    turbopackUseSystemTlsCerts: true,
  },
};

export default nextConfig;
