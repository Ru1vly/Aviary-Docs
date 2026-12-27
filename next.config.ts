import type {NextConfig} from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  reactStrictMode: true,
  devIndicators: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Allow access to remote image placeholder and disable Next image optimization for static hosting.
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**', // This allows any path under the hostname
      },
    ],
  },
  output: 'export',
  trailingSlash: true,
  basePath: process.env.BASE_PATH || (process.env.GITHUB_ACTIONS && !process.env.CUSTOM_DOMAIN ? '/Aviary-Docs' : ''),
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.googletagmanager.com; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: https:; connect-src 'self' https://*.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com;",
          },
        ],
      },
    ];
  },
  webpack: (config, {dev, isServer}) => {
    if (!dev && !isServer) {
      config.output.filename = 'static/chunks/[name]-[contenthash].min.js';
      config.output.chunkFilename = 'static/chunks/[name]-[contenthash].min.js';
      for (const plugin of config.plugins || []) {
        if (plugin?.options?.filename && typeof plugin.options.filename === 'string' && plugin.options.filename.includes('.css')) {
          plugin.options.filename = 'static/css/[contenthash].min.css';
          plugin.options.chunkFilename = 'static/css/[contenthash].min.css';
        }
      }
    }
    return config;
  },
};

export default nextConfig;
