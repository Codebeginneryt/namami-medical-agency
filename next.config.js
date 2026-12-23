/** @type {import('next').NextConfig} */
const backendUrl = (
  process.env.BACKEND_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:4000"
).replace(/\/$/, "");

const nextConfig = {
  reactStrictMode: true,
  trailingSlash: false,
  // Avoid worker SIGTERM when many product pages generate in parallel
  staticPageGenerationTimeout: 180,
  images: {
    formats: ["image/webp", "image/avif"],
    deviceSizes: [640, 750, 828, 1080],
    imageSizes: [96, 128, 160, 230, 320, 384],
    minimumCacheTTL: 60 * 60 * 24 * 365,
    dangerouslyAllowSVG: true,
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
  compress: true,
  poweredByHeader: false,
  async rewrites() {
    // Same-origin proxy → backend (browser never cross-origin → no CORS)
    // Keep /api/contact and /api/catalog on this Next app
    return [
      {
        source: "/api/auth/:path*",
        destination: `${backendUrl}/api/auth/:path*`,
      },
      {
        source: "/api/admin/:path*",
        destination: `${backendUrl}/api/admin/:path*`,
      },
      {
        source: "/api/products",
        destination: `${backendUrl}/api/products`,
      },
      {
        source: "/api/products/:path*",
        destination: `${backendUrl}/api/products/:path*`,
      },
      {
        source: "/api/categories",
        destination: `${backendUrl}/api/categories`,
      },
      {
        source: "/api/categories/:path*",
        destination: `${backendUrl}/api/categories/:path*`,
      },
      {
        // Avoid clashing with local Next /api/catalog
        source: "/api/remote-catalog",
        destination: `${backendUrl}/api/catalog`,
      },
    ];
  },
  headers: async () => [
    {
      source: "/products/:path*",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=31536000, immutable",
        },
      ],
    },
    {
      source: "/images/:path*",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=31536000, immutable",
        },
      ],
    },
  ],
};

module.exports = nextConfig;
