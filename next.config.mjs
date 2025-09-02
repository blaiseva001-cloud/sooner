/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbo: {
      rules: {
        '*.mp4': {
          loaders: ['file-loader'],
          as: '*.mp4',
        },
      },
    },
  },
}

module.exports = nextConfig