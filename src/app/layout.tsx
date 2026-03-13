import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Arilyd and Associates - Financial & Business Consultancy',
  description: 'Professional financial and business consultancy services including company registration, tax services, bookkeeping, payroll management, and business development.',
  keywords: 'financial consultancy, business consultancy, company registration, tax services, bookkeeping, payroll, business development, accounting',
  openGraph: {
    title: 'Arilyd and Associates - Financial & Business Consultancy',
    description: 'Tailored business consultancy and financial services for Ghana and East Africa.',
    url: 'https://www.arilydassociates.com',
    siteName: 'Arilyd & Associates',
    images: [
      {
        url: '/images/servicebanner.jpg',
        width: 1200,
        height: 630,
        alt: 'Arilyd and Associates professional business services',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arilyd and Associates - Financial & Business Consultancy',
    description: 'Tailored business consultancy and financial services for Ghana and East Africa.',
    images: ['/images/servicebanner.jpg'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  metadataBase: new URL('https://www.arilydassociates.com'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
