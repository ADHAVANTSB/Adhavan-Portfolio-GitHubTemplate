import dotenv from "dotenv";
import path from "node:path";

dotenv.config();

/** @type {import('next').NextConfig} */

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const pagesBasePath = "/Adhavan-Portfolio-GitHubTemplate";

const nextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: path.resolve("."),
  turbopack: { root: path.resolve(".") },
  ...(isGitHubPages
    ? {
        output: "export",
        basePath: pagesBasePath,
        trailingSlash: true,
      }
    : {
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                { key: "X-Frame-Options", value: "DENY" },
                {
                  key: "Permissions-Policy",
                  value: "camera=(), microphone=(), geolocation=()",
                },
              ],
            },
          ];
        },
      }),
  productionBrowserSourceMaps: false,
  images: isGitHubPages
    ? { unoptimized: true }
    : {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.ctfassets.net", // Contentful
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "robohash.org", // Profile avatars
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "api.dicebear.com", // Avatar API
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn.jsdelivr.net", // Popular image CDN
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "githubusercontent.com", // GitHub-hosted images
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.unsplash.com", // Unsplash images
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.cloudinary.com", // Cloudinary-hosted images
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.googleusercontent.com", // Google Drive images
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "**", // Fallback for unknown sources
      },
    ],
    dangerouslyAllowSVG: true,
  },
};

export default nextConfig;
