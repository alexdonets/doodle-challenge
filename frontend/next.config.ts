import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The backend sends no CORS headers, so the browser calls it through Next.js
  rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:8080/api/:path*",
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
