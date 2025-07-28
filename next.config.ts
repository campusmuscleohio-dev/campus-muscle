import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  //for login with google button
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.google.com",
        pathname: "/favicon.ico",
      },
    ],
  },
};

export default nextConfig;
