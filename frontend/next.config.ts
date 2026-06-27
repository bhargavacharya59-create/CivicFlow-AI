import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,   // silence the "multiple lockfiles" workspace warning
  },
};

export default nextConfig;
