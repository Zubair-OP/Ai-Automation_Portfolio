/**
 * Everything personal lives here. Edit this file to update the whole site.
 */
export const PERSON = {
  name: 'Muhammad Zubair',
  firstName: 'Zubair',
  initials: 'MZ',
  role: 'Full-Stack Web Developer',
  location: 'Pakistan',
  timezone: 'Asia/Karachi',
  github: 'https://github.com/Zubair-OP',
  linkedin: 'https://www.linkedin.com/in/muhammad-zubair-merndev',
  email: 'zbrlgnd@gmail.com',
  whatsappNumber: '923495573970',
  whatsappDisplay: '+92 349 5573970',
  // Paste your Upwork profile URL here to show it in the footer and contact block.
  upwork: '',
  resumePath: '/Muhammad-Zubair-Resume.pdf',
  photo: '/zubi.jpeg',
  siteUrl: 'https://mzubair.dev',
} as const

/**
 * Cal.com booking link, e.g. "zubair/discovery-call" (your username / event slug).
 * Free account at https://cal.com. While empty, "Book a call" opens WhatsApp instead.
 */
export const CAL_LINK = ''

export const whatsappUrl = (text = "Hi Zubair, I'd like to talk about a project.") =>
  `https://wa.me/${PERSON.whatsappNumber}?text=${encodeURIComponent(text)}`

export const NAV = [
  { label: 'Work', href: '/#work' },
  { label: 'Services', href: '/#services' },
  { label: 'Process', href: '/#process' },
  { label: 'About', href: '/#about' },
  { label: 'FAQ', href: '/#faq' },
] as const

export const TOOLS = [
  { name: 'Next.js', icon: 'nextjs' },
  { name: 'React', icon: 'react' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'Node.js', icon: 'nodejs' },
  { name: 'MongoDB', icon: 'mongodb' },
  { name: 'Redis', icon: 'redis' },
  { name: 'Tailwind CSS', icon: 'tailwindcss' },
  { name: 'Stripe', icon: 'stripe' },
  { name: 'LangChain', icon: 'langchain' },
  { name: 'OpenAI', icon: 'openai' },
  { name: 'n8n', icon: 'n8n' },
  { name: 'AWS', icon: 'aws' },
] as const
