import type { NextConfig } from "next";

// GitHub Pages serves project sites at https://<user>.github.io/<repo>/.
// The deploy workflow injects NEXT_PUBLIC_BASE_PATH for that sub-path.
// Local development leaves it empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath,
  images: { unoptimized: true },
};

export default nextConfig;
