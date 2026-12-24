import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'
import { Footer } from '@/shared/components/layout/Footer'
import { Header } from '@/shared/components/layout/Header'
import { NetworkBar } from '@/shared/components/layout/NetworkBar'
import { ScrollProgress } from '@/shared/components/layout/ScrollProgress'
import { site } from '@/shared/config/site'

export const metadata: Metadata = {
  title: site.name,
  icons: { icon: '/logo-icon.svg' },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Marks that JavaScript is available before the first paint (see Intro.module.css) */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        {/* Same font request as the original site, so weights and line breaks match */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600&family=Sora:wght@600;700&display=swap"
        />
      </head>
      <body>
        <div id="top">
          <NetworkBar />
          <Header />
          <ScrollProgress />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
