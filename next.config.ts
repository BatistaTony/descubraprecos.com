import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.sephora.com',
        port: '',
        pathname: '/is/image/**',
      },
      {
        protocol: 'https',
        hostname: 'images.ulta.com',
        port: '',
        pathname: '/is/image/**',
      },
      {
        protocol: 'https',
        hostname: 'static.douglas.de',
        port: '',
        pathname: '/images/**',
      },
      {
        protocol: 'https',
        hostname: 'static.notino.com',
        port: '',
        pathname: '/images/**',
      },
      {
        protocol: 'https',
        hostname: 'media.douglas.de',
        port: '',
        pathname: '/medias/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.notino.com',
        port: '',
        pathname: '/detail/**',
      },
      // Generic patterns for common image hosts
      {
        protocol: 'https',
        hostname: '**.sephora.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '**.douglas.de',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '**.notino.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'static.primor.eu',
        port: '',
        pathname: '/images/**',
      },
      {
        protocol: 'https',
        hostname: '**.primor.eu',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      }
    ],
  },
};

export default nextConfig;
