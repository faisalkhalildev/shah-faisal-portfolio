import type { Metadata } from 'next'
import { PortfolioStructuredData } from '@/components/structured-data'
import { Suspense } from 'react'

export const metadata: Metadata = {
  title: 'Shah Faisal Khalil | Full-Stack Web Developer',
  description:
    'Full-Stack Web Developer specializing in Vue.js, Nuxt.js, React.js, Next.js, and Node.js. Based in Peshawar, Pakistan. Open to remote opportunities worldwide.',
  keywords: [
    'Full-Stack Developer',
    'Vue.js',
    'Nuxt.js',
    'React.js',
    'Next.js',
    'Node.js',
    'Web Developer',
    'Pakistan',
    'Remote Developer',
  ],
  authors: [{ name: 'Shah Faisal Khalil' }],
  openGraph: {
    title: 'Shah Faisal Khalil | Full-Stack Web Developer',
    description:
      'Building modern web applications with Vue.js, Nuxt.js, React.js, and Node.js',
    type: 'website',
    locale: 'en_US',
    url: 'https://shahfaisalkhalil.com/',
    siteName: 'Shah Faisal Khalil Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shah Faisal Khalil | Full-Stack Web Developer',
    description:
      'Building modern web applications with Vue.js, Nuxt.js, React.js, and Node.js',
    creator: '@shahfaisalkhalil',
  },
  metadataBase: new URL('https://shahfaisalkhalil.com'),
  alternates: {
    canonical: '/',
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
  verification: {
    // Add your verification codes here
    // google: 'your-google-verification-code',
  },
}

function PortfolioContent() {
  return (
    <iframe
      src="/portfolio.html"
      className="w-full h-screen border-0"
      title="Shah Faisal Khalil Portfolio"
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  )
}

export default function PortfolioPage() {
  return (
    <>
      <PortfolioStructuredData />
      <Suspense
        fallback={
          <div className="flex h-screen w-full items-center justify-center bg-black text-white">
            <div className="text-center">
              <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
              <p className="text-lg">Loading portfolio...</p>
            </div>
          </div>
        }
      >
        <PortfolioContent />
      </Suspense>
    </>
  )
}
