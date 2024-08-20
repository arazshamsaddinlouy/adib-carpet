/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  env: {
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
    BASE_API_URL: process.env.BASE_API_URL,
    NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL,
    NEXTAUTH_URL: process.env.NEXTAUTH_URL,
  },
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "rozhincarpet.com",
        port: "",
        pathname: "/",
      },
    ],
  },
};

module.exports = nextConfig;
