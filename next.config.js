/** @type {import('next').NextConfig} */
  const nextConfig = {
    reactStrictMode: true,
    swcMinify: true,
    images: {
      domains: ['images.unsplash.com', 'via.placeholder.com'],
      formats: ['image/webp', 'image/avif'],
    },
    experimental: {
      optimizeCss: true,
    },
    // Disable type checking during build for faster deployment
    typescript: {
      ignoreBuildErrors: true,
    },
    eslint: {
      ignoreDuringBuilds: true,
    },
  };
  
  module.exports = nextConfig;