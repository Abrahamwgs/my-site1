import type { NextConfig } from "next";
import path from "path";

const repo = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isGithubPages = process.env.GITHUB_PAGES === "true";
const isUserSite = repo?.endsWith(".github.io") ?? false;
const basePath =
  isGithubPages && repo && !isUserSite ? `/${repo}` : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  images: { unoptimized: true },
  trailingSlash: true,
  transpilePackages: ["@splinetool/react-spline", "@splinetool/runtime"],
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
