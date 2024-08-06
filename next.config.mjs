/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "sekolahgurupemimpin.s3.ap-southeast-1.amazonaws.com",
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/api/core/:path*",
        destination: `${process.env.NEXT_PUBLIC_API_BASE_URL}/:path*`,
      },
      {
        source: "/api/program/:path*",
        destination: `${process.env.NEXT_PUBLIC_API_BASE_URL_PROGRAM}/:path*`,
      },
      {
        source: "/api/finance/:path*",
        destination: `${process.env.NEXT_PUBLIC_API_BASE_URL_FINANCE}/:path*`,
      },
    ];
  },
};

export default nextConfig;
