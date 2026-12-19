import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Public demo: open the audit interface directly.
      { source: "/", destination: "/audit", permanent: false },
    ];
  },
};

export default nextConfig;
