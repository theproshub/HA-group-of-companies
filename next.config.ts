import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Pin the workspace root. Without this, Turbopack walks up and finds an
  // unrelated pnpm-lock.yaml in the home directory and warns on every build.
  turbopack: {
    root: __dirname,
  },
}

export default nextConfig
