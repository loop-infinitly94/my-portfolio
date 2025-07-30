import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shyam | Portfolio',
  description: 'A showcase of my projects and skills',
  openGraph: {
    title: 'Shyam | Portfolio',
    description: 'A showcase of my projects and skills',
    url: 'https://shyam-portfolio.vercel.app',
    siteName: 'Shyam | Portfolio',
    images: [
      {
        url: '/Me.png',
        width: 1200,
        height: 630,
        alt: 'Shyam Portfolio Open Graph Image',
      },
    ],
    locale: 'en_US',
    type: 'website',
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  )
}
