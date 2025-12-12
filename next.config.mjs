/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.resolve.alias.canvas = false;

    return config;
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "sekolahgurupemimpin.s3.ap-southeast-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "sgp-new-s3.s3.ap-southeast-1.amazonaws.com",
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/file/:path*",
        destination: `https://sekolahgurupemimpin.s3.ap-southeast-1.amazonaws.com/:path*`,
      },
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
      {
        source: "/api/crm/:path*",
        destination: `${process.env.NEXT_PUBLIC_API_BASE_URL_CRM}/:path*`,
      },
      {
        source: "/api/cms/:path*",
        destination: `${process.env.NEXT_PUBLIC_API_BASE_URL_CMS}/:path*`,
      },
    ];
  },
};

export default nextConfig;
