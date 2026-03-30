'use client'

import { useEffect, useState } from 'react'

interface StructuredDataProps {
  name?: string
  jobTitle?: string
  description?: string
  url?: string
  sameAs?: string[]
  worksLocation?: string
  knowsAbout?: string[]
  email?: string
  telephone?: string
  address?: string
}

export function StructuredData({
  name = 'Shah Faisal Khalil',
  jobTitle = 'Full-Stack Web Developer',
  description = 'Full-Stack Web Developer specializing in Vue.js, Nuxt.js, React.js, Next.js, and Node.js',
  url = 'https://shahfaisalkhalil.com',
  sameAs = [],
  worksLocation = 'Peshawar, Pakistan',
  knowsAbout = [
    'Vue.js',
    'Nuxt.js',
    'React.js',
    'Next.js',
    'Node.js',
    'TypeScript',
    'JavaScript',
    'Tailwind CSS',
    'PostgreSQL',
    'MongoDB',
  ],
  email,
  telephone,
  address,
}: StructuredDataProps) {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    jobTitle,
    description,
    url,
    sameAs: sameAs.length > 0 ? sameAs : undefined,
    worksLocation: {
      '@type': 'Place',
      name: worksLocation,
    },
    knowsAbout,
    email,
    telephone,
    address: address
      ? {
          '@type': 'PostalAddress',
          addressCountry: 'Pakistan',
        }
      : undefined,
  }

  if (!isMounted) {
    return null
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}

// Portfolio-specific structured data
export function PortfolioStructuredData() {
  return (
    <StructuredData
      name="Shah Faisal Khalil"
      jobTitle="Full-Stack Web Developer"
      description="Full-Stack Web Developer specializing in Vue.js, Nuxt.js, React.js, Next.js, and Node.js. Based in Peshawar, Pakistan."
      url="https://shahfaisalkhalil.com"
      worksLocation="Peshawar, Pakistan"
      knowsAbout={[
        'Vue.js',
        'Nuxt.js',
        'React.js',
        'Next.js',
        'Node.js',
        'TypeScript',
        'JavaScript',
        'Tailwind CSS',
        'PostgreSQL',
        'MongoDB',
        'GraphQL',
        'REST APIs',
        'Git',
        'Docker',
        'AWS',
      ]}
      sameAs={[
        // Add your actual social links
        // 'https://github.com/yourusername',
        // 'https://linkedin.com/in/yourusername',
        // 'https://twitter.com/yourusername',
      ]}
    />
  )
}
