/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` writes a plain static site to ./out
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  // The behaviour layer attaches DOM listeners once on mount; StrictMode's
  // double-invoked effects would attach them twice in development.
  reactStrictMode: false,
};

export default nextConfig;
