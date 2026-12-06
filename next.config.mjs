/** @type {import('next').NextConfig} */
const repoName = "Utsav-Portfolio";

const nextConfig = {
  output: "export",
  // Required so assets/routes work under https://utsavj06.github.io/Utsav-Portfolio/
  basePath: process.env.NODE_ENV === "production" ? `/${repoName}` : "",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
