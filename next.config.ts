import type { NextConfig } from "next";

const staticExport = process.env.STATIC_EXPORT === "true";
const repoBase = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  ...(staticExport ? { output: "export" as const, trailingSlash: true } : {}),
  basePath: repoBase,
  assetPrefix: repoBase,
  images: { unoptimized: true },
  typescript: { ignoreBuildErrors: staticExport },
};

export default nextConfig;
