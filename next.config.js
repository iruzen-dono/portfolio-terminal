/** @type {import('next').NextConfig} */

// A portfolio has no forms, no upload and no reason to be framed by anyone:
// the cheapest useful hardening is the one that never breaks a render.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
];

const nextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: "/projects/xearn", destination: "/", permanent: true },
      { source: "/en/projects/xearn", destination: "/en", permanent: true },
    ];
  },
};

module.exports = nextConfig;
