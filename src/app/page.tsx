import { Hero } from '@/components/sections/Hero'
import { Work } from '@/components/sections/Work'
import { Solved } from '@/components/sections/Solved'
import { Services } from '@/components/sections/Services'
import { Process } from '@/components/sections/Process'
import { About } from '@/components/sections/About'
import { Testimonials } from '@/components/sections/Testimonials'
import { Faq } from '@/components/sections/Faq'
import { Contact } from '@/components/sections/Contact'
import { FAQ } from '@/data/content'

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Hero />
      <Work />
      <Solved />
      <Services />
      <Process />
      <About />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  )
}
