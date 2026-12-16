export interface Project {
  slug: string
  name: string
  title: string
  category: string
  year: string
  summary: string
  problem: string
  solution: string
  features: { title: string; text: string }[]
  role: string[]
  stack: string[]
  url?: string
  repo: string
  /** Screenshot in /public/work, or 'chat' for the live HTML chat mock */
  cover: string | 'chat'
  tint: string
}

export const PROJECTS: Project[] = [
  {
    slug: 'invoicepilot',
    name: 'InvoicePilot AI',
    title: 'Invoicing SaaS that writes the invoice and chases the payment',
    category: 'SaaS · Payments · AI',
    year: '2026',
    summary:
      'Freelancers describe the job in one sentence. InvoicePilot turns it into a tax-ready PDF invoice, emails it to the client and sends reminders until it is paid.',
    problem:
      'Freelancers lose hours every week building invoices in spreadsheets and Word templates, then lose more chasing late payments by hand. Small mistakes in tax lines make clients send invoices back.',
    solution:
      'A full-stack SaaS where one plain sentence becomes a complete invoice. An AI parser fills the client, line items, rates and tax, the app renders a clean PDF, and a background job queue sends the invoice and follow-up reminders on a schedule until Stripe marks it paid.',
    features: [
      { title: 'Sentence to invoice', text: 'Type "40 hours of Next.js work at $95/hr for Stripe" and the form fills itself, taxes included.' },
      { title: 'Automatic reminders', text: 'BullMQ jobs on Redis send polite follow-ups on a schedule and stop the moment the invoice is paid.' },
      { title: 'Stripe payments', text: 'Each invoice carries a payment link; webhooks update the status in real time.' },
      { title: 'Tax-ready PDFs', text: 'GST lines (CGST, SGST, IGST) are calculated and printed on a pixel-perfect PDF.' },
    ],
    role: ['Product design', 'Frontend', 'Backend & API', 'Payments', 'Deployment'],
    stack: ['Next.js', 'React 19', 'Node.js', 'Express', 'MongoDB', 'Redis', 'BullMQ', 'Stripe'],
    url: 'https://invoicepilot-ai-sigma.vercel.app/',
    repo: 'https://github.com/Zubair-OP/invoicepilot_ai',
    cover: '/work/invoicepilot.webp',
    tint: '#dcefe6',
  },
  {
    slug: 'snitch',
    name: 'Snitch',
    title: 'Fashion store with an AI shopping assistant',
    category: 'E-commerce · AI',
    year: '2026',
    summary:
      'A complete online clothing store where an AI assistant answers shoppers in plain language, and sellers run products, orders and customers from one dashboard.',
    problem:
      'Online stores lose customers at the moment they have a question about size, fit or delivery. Nobody answers, and the cart is abandoned.',
    solution:
      'A MERN store with a built-in shopping assistant. LangChain and the Groq API answer questions about the catalogue in real time, streamed to the shopper over server-sent events, while the admin dashboard handles the store itself.',
    features: [
      { title: 'AI shopping assistant', text: 'Answers product, size and order questions instantly, using the real catalogue.' },
      { title: 'Streaming replies', text: 'Server-sent events stream each answer word by word, so it feels like a person typing.' },
      { title: 'Seller dashboard', text: 'Products, stock, orders and customers managed in one place.' },
      { title: 'Full checkout', text: 'Accounts, cart and order flow built end to end.' },
    ],
    role: ['Frontend', 'Backend & API', 'AI integration', 'Admin dashboard'],
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'LangChain', 'Groq API', 'SSE', 'Tailwind CSS'],
    url: 'https://backend-cohort-2-0-1-xbxh.onrender.com',
    repo: 'https://github.com/Zubair-OP/Backend---Cohort-2.0/tree/main/Snitch',
    cover: '/work/snitch.webp',
    tint: '#f4e3b8',
  },
  {
    slug: 'scriber-ai',
    name: 'Scriber AI',
    title: 'AI resume builder that scores and fixes CVs for ATS filters',
    category: 'SaaS · AI',
    year: '2026',
    summary:
      'Job seekers enter their details and get a recruiter-ready CV, an ATS score, and rewrites for every weak section until it passes.',
    problem:
      'Most CVs are rejected by applicant-tracking software before a person reads them. First-time applicants rarely know the rules those filters use.',
    solution:
      'A Next.js and TypeScript app that writes the CV with the OpenAI API, scores it against ATS rules, and rewrites the sections that score low. Users keep every version in their account.',
    features: [
      { title: 'CV writer', text: 'Turns a short form into a complete, well-structured CV.' },
      { title: 'ATS score', text: 'Scores keywords, structure and formatting the way filters do.' },
      { title: 'Section rewrites', text: 'One click rewrites a weak summary or bullet list.' },
      { title: 'Templates', text: 'Clean templates that export to PDF.' },
    ],
    role: ['Product design', 'Frontend', 'Backend & API', 'AI integration'],
    stack: ['Next.js', 'TypeScript', 'MongoDB', 'OpenAI API', 'Tailwind CSS'],
    url: 'https://scriber-ai.vercel.app/',
    repo: 'https://github.com/Zubair-OP/Scriber-Ai',
    cover: '/work/scriber.webp',
    tint: '#f6e4dc',
  },
  {
    slug: 'ai-client-assistant',
    name: 'AI Client Assistant',
    title: 'Support assistant that answers clients with live web data',
    category: 'AI · Real-time',
    year: '2026',
    summary:
      'A chat assistant that answers questions in seconds with up-to-date information from the web, and remembers every client it has spoken to.',
    problem:
      'Small teams lose leads because replies come hours later, and every support conversation starts again from zero.',
    solution:
      'A React and Node.js assistant built on LangChain. It searches the web for fresh answers, stores each conversation in MongoDB so it picks up where it left off, and streams replies over Socket.io and SSE.',
    features: [
      { title: 'Live web answers', text: 'Searches the web and cites fresh information instead of guessing.' },
      { title: 'Conversation memory', text: 'Each client’s history is saved, so the assistant remembers context.' },
      { title: 'Real-time streaming', text: 'Socket.io and SSE stream replies as they are written.' },
      { title: 'Private accounts', text: 'Sign-in and per-user history kept separate and secure.' },
    ],
    role: ['Frontend', 'Backend & API', 'AI integration', 'Real-time'],
    stack: ['React', 'Node.js', 'LangChain', 'Socket.io', 'SSE', 'MongoDB'],
    url: 'https://perplexity-2-pb86.onrender.com',
    repo: 'https://github.com/Zubair-OP/Backend---Cohort-2.0/tree/main/Perplexity',
    cover: 'chat',
    tint: '#dde6f3',
  },
]

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug)
