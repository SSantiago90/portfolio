import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/en/profesor", destination: "/en/instructor", permanent: true },
      { source: "/es/instructor", destination: "/es/profesor", permanent: true },
      { source: "/instructor", destination: "/en/instructor", permanent: true },
      { source: "/profesor", destination: "/es/profesor", permanent: true },
    ];
  },
};

export default nextConfig;
