import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import { JourneyProvider } from '@/components/JourneyContext'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Orlando Carvalho | Do especialista ao autor publicado',
  description:
    'Orlando Carvalho conduz especialistas, mentores e empresários na transformação de conhecimento em patrimônio intelectual — da clareza à publicação.',
  openGraph: {
    title: 'Orlando Carvalho | Do especialista ao autor publicado',
    description: 'Organizo conhecimento para que ele continue gerando valor por décadas.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <JourneyProvider>{children}</JourneyProvider>
      </body>
    </html>
  )
}