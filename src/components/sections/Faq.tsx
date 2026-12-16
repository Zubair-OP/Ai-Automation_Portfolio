import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { FAQ } from '@/data/content'
import { PERSON } from '@/lib/site'

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t py-24 lg:py-32">
      <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title" className="mt-3 text-4xl font-semibold sm:text-5xl">
            Questions clients ask first
          </h2>
          <p className="mt-5 text-muted-foreground">
            Something else on your mind? Email{' '}
            <a href={`mailto:${PERSON.email}`} className="link-draw font-medium text-foreground">
              {PERSON.email}
            </a>
            .
          </p>
        </div>
        <Accordion type="single" collapsible defaultValue="item-0" className="border-t">
          {FAQ.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`}>
              <AccordionTrigger className="py-5 text-left text-[17px] font-medium hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
