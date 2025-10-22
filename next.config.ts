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
  // Increase server action body size limit for file uploads (default is 1MB)
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb', // Allows up to ~5 images at 2MB each
    },
  },
};

export default nextConfig;
