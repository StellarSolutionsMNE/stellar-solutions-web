/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return ["/", "/about", "/services", "/contact", "/careers", "/work"].map((source) => ({
      source,
      destination: source === "/" ? "/me" : `/me${source}`,
      permanent: true,
    }))
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    domains: ["placeholder.svg"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
    unoptimized: true,
  },
  // Remove the experimental.optimizeCss option that was causing the critters error
}

export default nextConfig
