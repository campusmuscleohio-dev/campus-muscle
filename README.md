npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev

/** @type {import('next').NextConfig} */
 
module.exports = {
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
}
