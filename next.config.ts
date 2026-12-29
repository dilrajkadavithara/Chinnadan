import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Force non-www → www for canonical SEO consistency
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "chinnadan.online",
          },
        ],
        destination: "https://www.chinnadan.online/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
