import type { NextConfig } from "next";

// GitHub Pages serves project sites from /<repo>, so the export needs a prefix.
const basePath = process.env.GITHUB_PAGES === "true" ? "/AD-SkatingBoard_Ecom" : "";

const nextConfig: NextConfig = {
  transpilePackages: ["three"],
  ...(basePath
    ? {
        output: "export" as const,
        basePath,
        assetPrefix: basePath,
        trailingSlash: true,
        images: { unoptimized: true },
        outputFileTracingRoot: process.cwd(),
      }
    : {}),
};

export default nextConfig;
