import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/services/weight-loss', destination: '/services/ozempic', permanent: true },
      { source: '/llm.txt', destination: '/llms.txt', permanent: true },
      { source: '/blog/telemedicine-for-busy-professionals', destination: '/blog/telehealth-for-houston-professionals', permanent: true },
      { source: '/blog/what-to-expect-from-house-call', destination: '/blog/house-call-doctor-houston-what-to-expect', permanent: true },
    ];
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'static.wixstatic.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        port: '',
        pathname: '/**',
      }
    ],
  },
};

export default nextConfig;
