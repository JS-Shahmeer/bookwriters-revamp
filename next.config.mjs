/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export", // Static export (HTML written to /out)
  images: {
    // Required for static export: no image optimization server
    unoptimized: true,
  },
};

export default nextConfig;
