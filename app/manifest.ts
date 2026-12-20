import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Toks.Live',
    short_name: 'Toks.Live',
    description: 'Watch, connect and enjoy videos, music, live entertainment and community.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#080d1d',
    theme_color: '#111a35',
    categories: ['social', 'entertainment', 'music'],
    icons: [
      { src: '/icons/tokslive-icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
      { src: '/icons/tokslive-maskable.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'maskable' }
    ]
  }
}