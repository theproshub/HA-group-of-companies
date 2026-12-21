import type { NextConfig } from 'next'

// STATIC_EXPORT=1 (set by `npm run build:cloudflare`) builds the whole site as
// plain files in ./out for Cloudflare. Without it, the build is unchanged.
const staticExport = process.env.STATIC_EXPORT === '1'

const nextConfig: NextConfig = {
  ...(staticExport
    ? // A static export has no server to resize images, so serve them as-is.
      { output: 'export' as const, images: { unoptimized: true } }
    : {}),
  // Pin the workspace root. Without this, Turbopack walks up and finds an
  // unrelated pnpm-lock.yaml in the home directory and warns on every build.
  turbopack: {
    root: __dirname,
  },
  // A production build and `next dev` both write to `.next` and will clobber
  // each other, which shows up as routes mysteriously 404ing in dev. Setting
  // NEXT_DIST_DIR lets a verification build run alongside a live dev server.
  // Unset (the default, and on Vercel) this stays `.next`.
  distDir: process.env.NEXT_DIST_DIR || '.next',
}

export default nextConfig
