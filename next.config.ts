import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/testimonials",
        destination: "/#testimonials",
        permanent: true,
      },
      {
        source: "/about",
        destination: "/#about",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/#contact",
        permanent: true,
      },
      {
        source: "/pricing",
        destination: "/#pricing",
        permanent: true,
      },
      {
        source: "/pricing/:id*",
        destination: "/#pricing",
        permanent: true,
      },
      {
        source: "/services",
        destination: "/#our-services",
        permanent: true,
      },
      {
        source: "/portfolio",
        destination: "/#our-work",
        permanent: true,
      },
      {
        source: "/work",
        destination: "/#our-work",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
