import React from "react"
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import './globals.css'

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: 'DermaLux Clinic | Эрүүл арьс, Итгэлтэй гоо сайхан',
  description: 'DermaLux Clinic - Монголын шилдэг арьс эмчилгээ, гоо сайхны үйлчилгээ. Батга, нөсөө, лазер эмчилгээ, Botox, Filler үйлчилгээ.',
  keywords: ['арьс эмчилгээ', 'гоо сайхан', 'dermatology', 'батга', 'лазер', 'botox', 'filler', 'Монгол'],
  openGraph: {
    title: 'DermaLux Clinic | Эрүүл арьс, Итгэлтэй гоо сайхан',
    description: 'Монголын шилдэг арьс эмчилгээ, гоо сайхны үйлчилгээ',
    type: 'website',
    locale: 'mn_MN',
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="mn">
      <body className={`${inter.className} antialiased`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
