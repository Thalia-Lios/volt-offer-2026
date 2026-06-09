/** @type {import('next').NextConfig} */

// GitHub Pages serves this project at https://<user>.github.io/volt-offer-2026/
// so production builds need that path prefix. Local dev stays at the root.
const repo = "volt-offer-2026";
const isProd = process.env.NODE_ENV === "production";

const nextConfig = {
  output: "export",
  basePath: isProd ? `/${repo}` : "",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
