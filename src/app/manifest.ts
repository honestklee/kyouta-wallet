import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'KyoutaWallet - Personal Finance',
    short_name: 'KyoutaWallet',
    description: 'Dompet pixel salju cerdas untuk memantau saldo Livin, GoPay, DANA & Tunai',
    start_url: '/',
    display: 'standalone',
    background_color: '#EEF8FF',
    theme_color: '#0EA5E9',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
