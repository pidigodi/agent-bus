import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep custom webpack adjustments but explicitly opt-in to Turbopack
  // by providing an (empty) turbopack config. This prevents Next.js from
  // erroring when Turbopack is the default bundler but a webpack config
  // is present.
  turbopack: {},
  webpack: (config) => {
    config.resolve.alias = {
      ...(config.resolve.alias ?? {}),
    };
    return config;
  },
};

export default nextConfig;
