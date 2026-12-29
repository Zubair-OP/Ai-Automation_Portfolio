/** One real screen of a product, shown in the case-study gallery */
export interface Shot {
  src: string
  caption: string
  width: number
  height: number
}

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
  /** Desktop screenshot in /public/work. The phone one has the same name plus -mobile */
  cover: string
  shots: Shot[]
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
    shots: [
      { src: '/work/invoicepilot/features.webp', caption: 'What is open, what is late, and reminders that send themselves', width: 2160, height: 1350 },
      { src: '/work/invoicepilot/tax.webp', caption: 'Tax worked out line by line, and three PDF templates', width: 2160, height: 1350 },
      { src: '/work/invoicepilot/pricing.webp', caption: 'Three plans, from free to unlimited invoices', width: 2160, height: 1350 },
    ],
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
    shots: [
      { src: '/work/snitch/collection.webp', caption: 'The shop page, with new arrivals and prices', width: 2160, height: 1350 },
      { src: '/work/snitch/product.webp', caption: 'Product page with colour variants and stock', width: 2160, height: 1350 },
      { src: '/work/snitch/assistant.webp', caption: 'The AI assistant answering a shopper’s question', width: 2160, height: 1350 },
    ],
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
    shots: [
      { src: '/work/scriber-ai/templates.webp', caption: 'Six templates that filters can read, shown as the builder prints them', width: 2160, height: 1350 },
      { src: '/work/scriber-ai/writing.webp', caption: 'Rewrites, the ATS score and skill suggestions', width: 2160, height: 1350 },
      { src: '/work/scriber-ai/steps.webp', caption: 'The step-by-step form for each section of the CV', width: 2160, height: 1350 },
      { src: '/work/scriber-ai/pricing.webp', caption: 'Free, Pro and Premium plans', width: 2160, height: 1350 },
    ],
    tint: '#f6e4dc',
  },
  {
    slug: 'devproof',
    name: 'DevProof',
    title: 'Blogging platform that tests the code in every tutorial',
    category: 'Developer platform · Automation',
    year: '2026',
    summary:
      'Developers publish tutorials with code that readers can run inside the post. DevProof runs that code again on a nightly schedule and shows a badge: Working or Broken.',
    problem:
      'Coding tutorials get old. A package releases a new version, the example stops working, and neither the reader nor the author finds out. Readers lose time on code that can no longer run.',
    solution:
      'A full-stack platform with a Next.js site, an Express API and a PostgreSQL database. Authors write in a Markdown editor, and readers edit and run the examples in the browser. A scheduled job runs each example in its own locked-down Docker container with the newest package versions, then updates the badge with the versions, the error and the check history. An example must fail twice in the same run before it is marked Broken.',
    features: [
      { title: 'Code that runs in the post', text: 'Readers change and run JavaScript examples on the page. The author’s original never changes.' },
      { title: 'Scheduled code checks', text: 'Each example is tested with the newest packages and gets a badge with the time, versions and any error.' },
      { title: 'Safe sandbox', text: 'Every check gets a new container with no network, no secrets, 256 MB of memory and a 10-second limit.' },
      { title: 'Writing and community', text: 'Live preview, autosave and version history for authors. Search, comments, likes and bookmarks for readers.' },
    ],
    role: ['Product design', 'Frontend', 'Backend & API', 'Automation & sandbox', 'Testing', 'Deployment'],
    stack: ['Next.js', 'TypeScript', 'Express', 'PostgreSQL', 'Docker', 'Prisma', 'Supabase', 'Redis', 'GitHub Actions', 'Playwright'],
    url: 'https://devproof.devzubair.me',
    repo: 'https://github.com/Zubair-OP/devproof',
    cover: '/work/devproof.webp',
    shots: [
      { src: '/work/devproof/broken-post.webp', caption: 'A broken example, with the versions, the error and the last checks', width: 1280, height: 900 },
      { src: '/work/devproof/editor.webp', caption: 'The editor: Markdown on the left, the finished post on the right', width: 1280, height: 760 },
      { src: '/work/devproof/dark.webp', caption: 'The home page in dark mode', width: 2160, height: 1350 },
    ],
    tint: '#e3e8dc',
  },
]

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug)
