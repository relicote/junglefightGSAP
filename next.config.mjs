/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.tapology.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www3-cdn.sherdog.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn.sherdog.com",
        pathname: "/**",
      },
    ],
  },
}

export default nextConfig
