import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optimized for Vercel deployment
  reactStrictMode: true,

  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000, // 1 year
  },

  // Performance optimizations
  compress: true,
  poweredByHeader: false,

  // Experimental features
  experimental: {
    optimizePackageImports: ['lucide-react', 'react-bootstrap', 'framer-motion'],
  },

  // URL configuration
  trailingSlash: false,

  // SCSS support (already installed)
  sassOptions: {
    silenceDeprecations: ['legacy-js-api'],
  },
};

export default nextConfig;
