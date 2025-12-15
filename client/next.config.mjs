/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  crossOrigin: "use-credentials",

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "storyblok-cdn.mindvalley.com",
      },
    ],
  },
};

export default nextConfig;
