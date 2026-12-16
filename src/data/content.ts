export interface Service {
  name: string
  forWho: string
  includes: string[]
  timeline: string
  price: string
}

// Prices: replace "Fixed quote" with "From $___" once you decide your rates.
export const SERVICES: Service[] = [
  {
    name: 'Business website',
    forWho: 'For local businesses, consultants and new brands that need a fast site that brings in enquiries.',
    includes: ['Custom design, up to 6 pages', 'Mobile-first and fast to load', 'SEO setup and Google indexing', 'Contact form and WhatsApp button', 'Deployment on your domain'],
    timeline: '1–2 weeks',
    price: 'Fixed quote',
  },
  {
    name: 'Web app or SaaS MVP',
    forWho: 'For founders who need a working product with accounts, a database and payments, ready for real users.',
    includes: ['Next.js frontend and Node.js API', 'Login, roles and dashboards', 'MongoDB or Postgres database', 'Stripe payments and emails', 'Hosting, monitoring and handover'],
    timeline: '3–6 weeks',
    price: 'Fixed quote',
  },
  {
    name: 'AI features and automation',
    forWho: 'For teams that want a chatbot, AI search or automated workflows added to a product they already run.',
    includes: ['AI chat or support assistant', 'Document and data extraction', 'n8n and API workflows', 'Background jobs and reminders', 'Works with your existing stack'],
    timeline: '1–3 weeks',
    price: 'Fixed quote',
  },
]

export const PROCESS = [
  { step: '01', title: 'Free call', text: 'A 20-minute call about your goals, users and budget. You get a clear scope and a fixed quote within two days.' },
  { step: '02', title: 'Design', text: 'I design the main screens first, so you see the product before any code is written and can change it cheaply.' },
  { step: '03', title: 'Build', text: 'Weekly demos on a live preview link. You always know what is done and what comes next.' },
  { step: '04', title: 'Launch and support', text: 'Deployment on your domain, a handover of code and accounts, and 30 days of free fixes after launch.' },
]

export const FACTS = [
  { label: 'Experience', value: 'Frontend developer intern at DevelopersHub Corporation' },
  { label: 'Education', value: 'BS Computer Science, COMSATS University' },
  { label: 'Freelance', value: 'Full-stack and AI projects for clients on Upwork' },
  { label: 'Hours', value: 'Overlaps with UK, EU and Gulf working hours' },
]

/**
 * Real client testimonials only. The section stays hidden while this list is empty.
 * Example: { quote: '...', name: 'Jane Doe', role: 'Founder, Acme' }
 */
export const TESTIMONIALS: { quote: string; name: string; role: string }[] = []

export const FAQ = [
  {
    q: 'How much does a project cost?',
    a: 'Every project gets a fixed quote after the free call, based on the pages, features and integrations you need. You know the full price before any work starts, and payment is split into milestones.',
  },
  {
    q: 'How long does it take?',
    a: 'A business website usually takes one to two weeks. A web app or SaaS MVP takes three to six weeks, depending on the features. You get a timeline with dates in the quote.',
  },
  {
    q: 'Do I own the code?',
    a: 'Yes. The code lives in your GitHub account, and the hosting, domain and database are set up under your name. Nothing is locked to me.',
  },
  {
    q: 'Can you work on my existing project?',
    a: 'Yes. I can add features, fix bugs, speed up a slow site or add AI to an app you already run. I start with a short review of the codebase.',
  },
  {
    q: 'Which technologies do you use?',
    a: 'Next.js and React for the frontend, Node.js and Express for APIs, MongoDB, Redis and Postgres for data, Stripe for payments, and LangChain with OpenAI or Groq for AI features.',
  },
  {
    q: 'What happens after launch?',
    a: 'You get 30 days of free fixes. After that I offer monthly support for updates, new features and monitoring, or I hand everything over to your team.',
  },
]

/**
 * "Problems I've already solved" — common client requests, each answered with a live project.
 * These are example requests, not client quotes. `you` is what a visitor might ask, `me` is my reply.
 */
export interface SolvedRequest {
  you: string
  me: string
  linkLabel: string
  href: string
}

export const SOLVED: SolvedRequest[] = [
  {
    you: 'I need an AI chatbot trained on my business info that answers customers 24/7.',
    me: 'I\u2019ve built that. My AI Client Assistant answers with live data and remembers every customer it talks to.',
    linkLabel: 'See AI Client Assistant',
    href: '/work/ai-client-assistant',
  },
  {
    you: 'Can you build an online store where customers get answers before they leave the cart?',
    me: 'Yes. Snitch is a full clothing store with an AI shopping assistant and a seller dashboard.',
    linkLabel: 'See Snitch',
    href: '/work/snitch',
  },
  {
    you: 'Making invoices and chasing payments takes hours of my week.',
    me: 'InvoicePilot turns one sentence into a tax-ready invoice and sends reminders until it\u2019s paid.',
    linkLabel: 'See InvoicePilot AI',
    href: '/work/invoicepilot',
  },
  {
    you: 'I want a SaaS where users sign up, save their work and use AI features.',
    me: 'Scriber AI does exactly that: accounts, an AI CV writer and ATS scoring, live on Vercel.',
    linkLabel: 'See Scriber AI',
    href: '/work/scriber-ai',
  },
  {
    you: 'Can you automate our follow-ups so the team stops doing them by hand?',
    me: 'Sure. InvoicePilot runs scheduled follow-ups on a job queue and stops the moment the client pays.',
    linkLabel: 'See how it works',
    href: '/work/invoicepilot',
  },
  {
    you: 'I just need a fast website that brings enquiries to my WhatsApp.',
    me: 'That\u2019s my Business website package: mobile-first, SEO set up and a WhatsApp button on every page.',
    linkLabel: 'See services',
    href: '/#services',
  },
]
