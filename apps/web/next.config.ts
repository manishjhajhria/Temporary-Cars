import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable transpilation of monorepo packages
  transpilePackages: ["@tc/db", "@tc/types", "@tc/utils", "@repo/ui"],

  // Image optimization for Cloudinary
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com", // Google OAuth avatars
      },
    ],
  },
};

export default nextConfig;
