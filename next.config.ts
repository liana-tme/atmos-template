import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: {
    // Modern formats first: AVIF is the smallest, WebP the fallback for older browsers.
    formats: ["image/avif", "image/webp"],
    // Photo quality steps the sections use (75 is the default; large photos use 80 or 85).
    qualities: [75, 80, 85],
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      // Tailwind runs on the global stylesheet only (it @imports tokens.css).
      // Component *.module.css files stay CSS modules and read tokens via var().
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
