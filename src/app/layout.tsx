import type { Metadata } from 'next'
import { Manrope, Sora } from 'next/font/google'
import type { ReactNode } from 'react'
import './globals.css'
import { ContactCorner } from '@/shared/components/layout/ContactCorner'
import { Footer } from '@/shared/components/layout/Footer'
import { Header } from '@/shared/components/layout/Header'
import { NetworkBar } from '@/shared/components/layout/NetworkBar'
import { ScrollProgress } from '@/shared/components/layout/ScrollProgress'
import { SkipLink } from '@/shared/components/layout/SkipLink'
import { SmoothScroll } from '@/shared/components/layout/SmoothScroll'
import { site } from '@/shared/config/site'
import { jsonLd, organization } from '@/shared/lib/jsonLd'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  // './' is the address of the page itself
  alternates: { canonical: './' },
  // Title and description come from each page, the picture from opengraph-image.png
  openGraph: { type: 'website', siteName: site.name, locale: 'en_GB', url: './' },
  twitter: { card: 'summary_large_image' },
}

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-manrope',
  adjustFontFallback: false,
})

const sora = Sora({
  subsets: ['latin'],
  weight: ['600', '700'],
  display: 'swap',
  variable: '--font-sora',
  adjustFontFallback: false,
})

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth" className={`${manrope.variable} ${sora.variable}`}>
      <head />
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(organization) }} />
        <div id="top">
          <SkipLink />
          <NetworkBar />
          <Header />
          <SmoothScroll />
          <ScrollProgress />
          <main id="content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <ContactCorner />
        </div>
      </body>
    </html>
  )
}
