import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: false,
  // partialPrefetching intentionally OFF: with it on, the root layout's
  // Header/Navbar (client components using usePathname/useSession) are
  // streamed as PPR segments that duplicate in the DOM and fail to
  // hydrate on some routes in `next dev`. Without it, layouts render
  // as part of the static shell. Revisit on a future Next.js release.
  reactCompiler: true,
  images: {
    // Service images are arbitrary URLs entered by branch managers.
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "**" },
    ],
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
