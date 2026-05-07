import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin()

const nextConfig = {
  images: { formats: ['image/webp', 'image/avif'] },
  swcMinify: true,
}

export default withNextIntl(nextConfig)
