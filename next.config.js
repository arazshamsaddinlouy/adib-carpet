/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
    BASE_API_URL: process.env.BASE_API_URL,
  },
};

module.exports = nextConfig;
