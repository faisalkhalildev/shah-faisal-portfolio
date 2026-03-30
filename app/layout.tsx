import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: {
    default: 'Shah Faisal Khalil | Full-Stack Web Developer',
    template: '%s | Shah Faisal Khalil',
  },
  description:
    'Full-Stack Web Developer specializing in Vue.js, Nuxt.js, React.js, Next.js, and Node.js. Available for remote opportunities worldwide.',
  generator: 'v0.app',
  keywords: [
    'Full-Stack Developer',
    'Vue.js',
    'Nuxt.js',
    'React.js',
    'Next.js',
    'Node.js',
    'TypeScript',
    'Web Developer',
    'Pakistan',
    'Remote Developer',
    'Peshawar',
    'Frontend Developer',
    'Backend Developer',
  ],
  authors: [{ name: 'Shah Faisal Khalil' }],
  creator: 'Shah Faisal Khalil',
  publisher: 'Shah Faisal Khalil',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://shahfaisalkhalil.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://shahfaisalkhalil.com/',
    siteName: 'Shah Faisal Khalil Portfolio',
    title: 'Shah Faisal Khalil | Full-Stack Web Developer',
    description:
      'Building modern, scalable web applications with Vue.js, Nuxt.js, React.js, Next.js, and Node.js',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'Shah Faisal Khalil - Full-Stack Web Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shah Faisal Khalil | Full-Stack Web Developer',
    description:
      'Building modern, scalable web applications with Vue.js, Nuxt.js, React.js, Next.js, and Node.js',
    creator: '@shahfaisalkhalil',
    images: [
      {
        url: '/twitter-image.png',
        width: 1200,
        height: 675,
        alt: 'Shah Faisal Khalil - Full-Stack Web Developer',
      },
    ],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
        type: 'image/png',
        sizes: '32x32',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
        type: 'image/png',
        sizes: '32x32',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: [
      {
        url: '/apple-icon.png',
        type: 'image/png',
        sizes: '180x180',
      },
      {
        url: '/apple-touch-icon.png',
        type: 'image/png',
        sizes: '180x180',
      },
    ],
    shortcut: '/favicon.ico',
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
    // yandex: 'your-yandex-verification-code',
    // yahoo: 'your-yahoo-verification-code',
    // facebook: 'your-facebook-verification-code',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${geistMono.variable} font-sans antialiased overflow-hidden`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
