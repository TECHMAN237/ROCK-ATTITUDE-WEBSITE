import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Pas de fichier AGENTS.md généré par `next dev` dans le dépôt du client.
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: {
    // AVIF : 20 à 40 % plus léger que WebP (forfaits mobiles), mais coûteux à générer la première fois.
    // Les sources sont statiques : les versions optimisées restent en cache 31 jours.
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2_678_400,
    deviceSizes: [360, 480, 640, 828, 1080, 1280, 1600, 1920],
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      {
        source: "/media/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
