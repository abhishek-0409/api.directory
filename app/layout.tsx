import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'API Directory — Free Public APIs for Developers',
  description:
    'Discover and explore 30+ free public APIs. Search by category, filter by auth type, and find the perfect API for your next project.',
  keywords: ['APIs', 'free APIs', 'public APIs', 'developer tools', 'API directory', 'REST API'],
  openGraph: {
    title: 'API Directory — Free Public APIs for Developers',
    description: 'A curated catalog of free public APIs. Search, filter, and integrate instantly.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-[#0d0d0d] text-white font-sans antialiased min-h-screen">
        {children}
      </body>
    </html>
  )
}
