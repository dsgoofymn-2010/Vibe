/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  images: { unoptimized: true },
  poweredByHeader: false,
  devIndicators: false,
  outputFileTracingRoot: process.cwd(),
};

export default config;
