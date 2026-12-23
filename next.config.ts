import type { NextConfig } from "next";

// Host-dependent path prefix:
//   Vercel            → served at the domain root, so no prefix.
//   GitHub Pages      → project sites live under /<repo>/, so the Pages
//                       workflow builds with NEXT_PUBLIC_BASE_PATH=/portfolio.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Fully static export — `next build` emits a deployable `out/` directory.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  ...(basePath ? { basePath } : {}),
  // next/link and next/image apply basePath themselves; plain <a href> and any
  // other hand-written absolute path must read it from here.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
