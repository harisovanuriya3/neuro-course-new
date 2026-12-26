/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/modules/module-:id([1-9]|1[0-9]|2[0-5])", destination: "/modules/:id", permanent: true },
      { source: "/modules-dynamic/:id", destination: "/modules/:id", permanent: true },
    ];
  },
};

module.exports = nextConfig;
