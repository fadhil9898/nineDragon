import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

// GANTI dengan domain asli setelah deploy
const SITE = 'https://9dragon.vercel.app'

export const metadata = {
  metadataBase: new URL(SITE),
  title: '9 Dragon — Makan Enak, Kuliah Tenang, Dompet Aman',
  description:
    '9 Dragon: solusi makan praktis dan lezat di sela jadwal kuliah padat tanpa menguras isi dompet. Paket hemat, antar ke kelas, langganan mingguan, dan katering organisasi.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: '9 Dragon',
    title: '9 Dragon — Makan Enak, Kuliah Tenang, Dompet Aman',
    description: 'Makan praktis dan lezat di sela jadwal kuliah padat. Mulai dari Rp 12 rb.',
    url: SITE,
    images: [{ url: '/og.png', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
}

export const viewport = { themeColor: '#ffffff' }

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={inter.variable}>
      <body>{children}</body>
    </html>
  )
}
