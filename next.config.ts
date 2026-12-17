import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained production server (used for deployment; `next dev` unaffected)
  output: "standalone",
  // Ensure the Prisma query engine + generated client ship with the traced bundle
  outputFileTracingIncludes: {
    "/**": ["./node_modules/.prisma/client/**"],
  },
};

export default nextConfig;
