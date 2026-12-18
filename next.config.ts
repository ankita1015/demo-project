import type { NextConfig } from "next";

// "export" builds a plain static site into /out, which any free host can serve.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
