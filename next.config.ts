import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static export — `next build` emits a deployable `out/` directory.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
