/**
 * Absolute origin for metadata, sitemap and JSON-LD. Without this, absolute
 * URLs resolve against localhost in production.
 * Set NEXT_PUBLIC_SITE_URL for a custom domain; Vercel supplies VERCEL_URL.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")
).replace(/\/$/, "");
