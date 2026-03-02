import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Providers from '@/components/Providers'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Klinik Mutiara | GP & Family Health Clinic',
  description:
    'Klinik Mutiara — Trusted GP clinic in Prima Sri Gombak since 2005. Providing compassionate care for the whole family.',
  keywords: 'klinik mutiara, GP clinic, Prima Sri Gombak, family health, vaccination, blood test, aesthetic',
  openGraph: {
    title: 'Klinik Mutiara | GP & Family Health Clinic',
    description: 'Trusted GP clinic in Prima Sri Gombak since 2005.',
    locale: 'en_MY',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
