/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';
const cspDirectives = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "script-src 'self' 'unsafe-inline'" + (isProd ? '' : " 'unsafe-eval'") + ' https://www.googletagmanager.com https://*.googletagmanager.com https://www.google-analytics.com',
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://fonts.gstatic.com",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://region1.google-analytics.com https://www.googletagmanager.com https://*.googletagmanager.com" + (isProd ? '' : ' ws: wss:'),
  "frame-src 'self' https://www.google.com https://maps.google.com https://www.youtube.com https://www.youtube-nocookie.com",
  "media-src 'self' blob:",
].join('; ');

const nextConfig = {
  // ── Performance & Build Optimization ─────────────────────────────
  compress: true,           // Enable Gzip/Brotli response compression
  poweredByHeader: false,   // Remove "X-Powered-By: Next.js" leak
  reactStrictMode: true,    // Surface bugs early in development
  experimental: {
    cpus: 4,                // Cap worker processes to 4 during build (prevents DB connection spikes)
  },

  // ── Image Optimization ───────────────────────────────────────────
  images: {
    // All media is self-hosted on sovereign Hostinger storage (/photos/ and /images/)
    remotePatterns: [],
    // Serve modern compressed formats (AVIF first, WebP fallback)
    formats: ['image/avif', 'image/webp'],
    // Cache optimized images for 60 days
    minimumCacheTTL: 60 * 60 * 24 * 60,
  },

  // ── Security Headers ─────────────────────────────────────────────
  async headers() {
    return [
      {
        // Homepage agent discovery link
        source: '/',
        headers: [
          {
            key: 'Link',
            value: '</llms.txt>; rel="alternate"; type="text/markdown"',
          },
        ],
      },
      {
        // LLM agent discovery file headers
        source: '/llms.txt',
        headers: [
          {
            key: 'Content-Type',
            value: 'text/markdown; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=43200',
          },
        ],
      },
      {
        // Full LLM agent discovery file headers
        source: '/llms-full.txt',
        headers: [
          {
            key: 'Content-Type',
            value: 'text/markdown; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=43200',
          },
        ],
      },
      {
        // Apply to all routes
        source: '/(.*)',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',                        // Prevent clickjacking
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',                           // Prevent MIME-type sniffing
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',   // Limit referrer exposure
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(self)', // Lock browser APIs
          },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',                                // Speed up DNS lookups
          },
          {
            key: 'Content-Security-Policy',
            value: cspDirectives,
          },
        ],
      },
      {
        // Aggressively cache static images for 1 year (immutable)
        source: '/images/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        // Prevent font & icon files from appearing in GSC "Crawled - currently not indexed"
        source: '/_next/static/media/(.*)',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/favicon.ico',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        // Aggressively cache photos folder for 1 year
        source: '/photos/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },

  // ── 301 Permanent SEO Redirects ──────────────────────────────────
  async redirects() {
    return [
      // Apex to WWW 301 Canonical Redirect
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'thenationalpackersmovers.com',
          },
        ],
        destination: 'https://www.thenationalpackersmovers.com/:path*',
        permanent: true,
      },

      // Duplicate city aliases -> canonical branch pages
      { source: '/branches/jharkhand/kodarma', destination: '/branches/jharkhand/koderma', permanent: true },
      { source: '/branches/jharkhand/sahebganj', destination: '/branches/jharkhand/sahibganj', permanent: true },
      { source: '/branches/jharkhand/daltonganj', destination: '/branches/jharkhand/medininagar', permanent: true },
      { source: '/branches/west-bengal/medinipur', destination: '/branches/west-bengal/midnapore', permanent: true },
      { source: '/branches/west-bengal/bolpur', destination: '/branches/west-bengal/shantiniketan', permanent: true },
      { source: '/branches/bihar/arrah', destination: '/branches/bihar/ara', permanent: true },
      { source: '/branches/odisha/berhampur', destination: '/branches/odisha/brahmapur', permanent: true },
      { source: '/branches/uttar-pradesh/allahabad', destination: '/branches/uttar-pradesh/prayagraj', permanent: true },
      { source: '/branches/uttar-pradesh/faizabad', destination: '/branches/uttar-pradesh/ayodhya', permanent: true },

      // Legacy route aliases
      { source: '/routes/allahabad-to-:dest', destination: '/routes/prayagraj-to-:dest', permanent: true },
      { source: '/routes/faizabad-to-:dest', destination: '/routes/ayodhya-to-:dest', permanent: true },
      { source: '/routes/kodarma-to-:dest', destination: '/routes/koderma-to-:dest', permanent: true },
      { source: '/routes/berhampur-to-:dest', destination: '/routes/brahmapur-to-:dest', permanent: true },

      // Fix legacy monsoon blog URLs with literal % encoding
      {
        source: '/blog/moving-in-the-monsoon-expert-tips-for-a-100%25-waterproof-relocation',
        destination: '/blog/moving-in-the-monsoon-expert-tips-for-a-100-percent-waterproof-relocation-best-packers-movers',
        permanent: true,
      },
      {
        source: '/blog/moving-in-the-monsoon-expert-tips-for-a-100%25-waterproof-relocation-best-packers-movers',
        destination: '/blog/moving-in-the-monsoon-expert-tips-for-a-100-percent-waterproof-relocation-best-packers-movers',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

