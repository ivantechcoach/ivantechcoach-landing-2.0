import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Ivan Tech Coach',
    short_name: 'Ivan Tech Coach',
    description: 'Infraestructura TI, ciberseguridad e IA aplicada.',
    start_url: '/es',
    display: 'standalone',
    background_color: '#040506',
    theme_color: '#040506',
    icons: [
      { src: '/images/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/images/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
