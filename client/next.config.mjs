/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  crossOrigin: "use-credentials",
  output: "standalone",

  // Configure Turbopack to resolve path aliases explicitly using relative paths
  turbopack: {
    resolveAlias: {
      "@/lib/utils": "./src/lib/utils.js",
      "@/lib": "./src/lib",
      "@/components": "./src/components",
      "@/hooks": "./src/hooks",
      "@/contexts": "./src/contexts",
      "@/sections": "./src/sections",
      "@/app": "./src/app",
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
