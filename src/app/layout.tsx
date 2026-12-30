import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'
import { ContactCorner } from '@/shared/components/layout/ContactCorner'
import { EvenText } from '@/shared/components/layout/EvenText'
import { Footer } from '@/shared/components/layout/Footer'
import { Header } from '@/shared/components/layout/Header'
import { IdleImages } from '@/shared/components/layout/IdleImages'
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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* A range of weights is one file for all of them, so bold words do not change later than the rest */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400..700&family=Sora:wght@600..700&display=swap"
        />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(organization) }} />
        <div id="top">
          <SkipLink />
          <NetworkBar />
          <Header />
          <SmoothScroll />
          <ScrollProgress />
          <IdleImages />
          <EvenText />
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
