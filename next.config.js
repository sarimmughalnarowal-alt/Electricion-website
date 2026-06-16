/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["images.unsplash.com", "via.placeholder.com"],
  },
  experimental: {
    optimizePackageImports: ["react-icons", "framer-motion"],
  },
};

module.exports = nextConfig;
