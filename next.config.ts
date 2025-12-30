/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "", // leave empty if default
        pathname: "/**", // allow all paths
      },
    ],
  },
};

module.exports = nextConfig;
