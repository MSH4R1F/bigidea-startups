/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'trustmrr.com',
      },
      {
        protocol: 'https',
        hostname: 'd21oz30g4w22sz.cloudfront.net',
      },
      {
        protocol: 'https',
        hostname: 'files.stripe.com',
      },
    ],
  },
}

module.exports = nextConfig


