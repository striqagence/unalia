import type { Metadata } from 'next'
import localFont from 'next/font/local'
import type { ReactNode } from 'react'
import { BrandSymbol } from '@/components/BrandSymbol'
import { ScrollToTop } from '@/components/ScrollToTop'
import './styles.css'

// Outfit auto-hébergée (pas d’appel à Google Fonts, conforme RGPD)
const outfit = localFont({
  src: [
    { path: '../../fonts/outfit-latin-wght-normal.woff2', weight: '100 900', style: 'normal' },
    { path: '../../fonts/outfit-latin-ext-wght-normal.woff2', weight: '100 900', style: 'normal' },
  ],
  variable: '--font-outfit',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'),
  title: { default: 'Unalia · réseau d’experts indépendants', template: '%s · Unalia' },
  description:
    'Unalia réunit des experts indépendants qui travaillent ensemble autour des dirigeants de TPE-PME : un seul point d’entrée, chaque décision vue sous tous ses angles.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={outfit.variable}>
      <body>
        <ScrollToTop />
        <BrandSymbol />
        {children}
      </body>
    </html>
  )
}
