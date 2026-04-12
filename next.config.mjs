/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  images: {
    loader: "default",
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "realta360.s3.eu-central-1.wasabisys.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "brantro.s3.amazonaws.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/ads-slots/:path*",
        destination: "/ad-slots/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
