import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build the site as plain static files in `out/`, for hosting on GitHub Pages (no Node.js server there).
  output: "export",
  // Write each page as `<page>/index.html`, which GitHub Pages serves at `/<page>/`.
  trailingSlash: true,
  // GitHub Pages cannot resize images on request, so images are served as-is from `public/`.
  images: { unoptimized: true },
  // Partial prerendering and partial prefetching need a server, so they are off for the static export.
};

export default nextConfig;
