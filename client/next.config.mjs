/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  crossOrigin: "use-credentials",
  output: "standalone",

  // Configure Turbopack to resolve path aliases - use simple @ alias
  turbopack: {
    resolveAlias: {
      "@": "./src",
    },
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "storyblok-cdn.mindvalley.com",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8000",
        pathname: "/static/**",
      },
      {
        protocol: "https",
        hostname: "127.0.0.1",
        port: "8000",
        pathname: "/static/**",
      },
      // Allow any localhost with any port for development
      {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "https",
        hostname: "localhost",
      },
    ],
  },
};

export default nextConfig;
