import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack'],
    });
    config.ignoreWarnings = [{module: /antd/}, {module: /rc-util/}];
    return config;
  },
  experimental: {
    serverActions: {
      // Tambahkan konfigurasi bodySizeLimit
      bodySizeLimit: '10mb', // atau ukuran yang diinginkan (2mb, 5mb, dll)
      allowedOrigins: ['localhost:3000', 'api-jap.vercel.com'],
    },
  },
};

export default nextConfig;
