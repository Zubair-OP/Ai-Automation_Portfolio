import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { PERSON } from '@/lib/site'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' })

const title = 'Muhammad Zubair | Full-Stack Web Developer for Startups & Small Businesses'
const description =
  'Freelance full-stack web developer. I design and build fast websites, web apps and SaaS products with Next.js, React and Node.js, and add AI features when your product needs them.'

export const metadata: Metadata = {
  metadataBase: new URL(PERSON.siteUrl),
  title: { default: title, template: '%s | Muhammad Zubair' },
  description,
  applicationName: 'Muhammad Zubair',
  authors: [{ name: PERSON.name, url: PERSON.siteUrl }],
  creator: PERSON.name,
  keywords: [
    'freelance full-stack developer',
    'Next.js developer',
    'React developer',
    'Node.js developer',
    'SaaS MVP development',
    'web app developer',
    'website developer for small business',
    'AI chatbot development',
    'MERN stack developer Pakistan',
  ],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  openGraph: { type: 'website', locale: 'en_US', url: '/', siteName: PERSON.name, title, description },
  twitter: { card: 'summary_large_image', title, description },
  icons: { icon: '/favicon.svg' },
  alternates: { canonical: '/' },
}

export const viewport: Viewport = {
  themeColor: '#f7f6f2',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${PERSON.siteUrl}/#person`,
      name: PERSON.name,
      url: PERSON.siteUrl,
      image: `${PERSON.siteUrl}${PERSON.photo}`,
      jobTitle: PERSON.role,
      email: `mailto:${PERSON.email}`,
      address: { '@type': 'PostalAddress', addressCountry: 'PK' },
      sameAs: [PERSON.github, PERSON.linkedin, PERSON.upwork].filter(Boolean),
      knowsAbout: ['Next.js', 'React', 'Node.js', 'MongoDB', 'TypeScript', 'SaaS development', 'AI integration'],
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${PERSON.siteUrl}/#service`,
      name: `${PERSON.name} — Full-Stack Web Development`,
      url: PERSON.siteUrl,
      provider: { '@id': `${PERSON.siteUrl}/#person` },
      areaServed: 'Worldwide',
      serviceType: ['Website development', 'Web application development', 'SaaS MVP development', 'AI integration'],
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
