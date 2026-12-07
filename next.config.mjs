/** @type {import('next').NextConfig} */
const nextConfig = {
 reactStrictMode: true,
  output: "export", // Ensure this is part of the main config object
  eslint: {
    // Disable ESLint during builds if desired
    ignoreDuringBuilds: true,
  },
  images: {
    // Disable strict optimization checks for images
    unoptimized: true,
  },
};

export default nextConfig;
