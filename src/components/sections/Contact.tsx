import { Mail, MessageCircle } from 'lucide-react'
import { BookCall } from '@/components/BookCall'
import { ContactForm } from '@/components/ContactForm'
import { PERSON, whatsappUrl } from '@/lib/site'

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t bg-muted/60 py-24 lg:py-32">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title" className="mt-3 text-4xl font-semibold sm:text-5xl">
            Tell me about your project
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Book a free 20-minute call, or send the details and I&rsquo;ll reply by email with questions and a
            rough plan.
          </p>

          <BookCall size="lg" className="mt-8" />

          <ul className="mt-10 space-y-4 border-t pt-8">
            <li>
              <a href={`mailto:${PERSON.email}`} className="group flex items-center gap-4">
                <span className="grid size-11 place-items-center rounded-full border bg-card transition-colors group-hover:bg-foreground group-hover:text-background">
                  <Mail className="size-[18px]" aria-hidden />
                </span>
                <span>
                  <span className="block text-[13px] text-muted-foreground">Email</span>
                  <span className="link-draw font-medium">{PERSON.email}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
                <span className="grid size-11 place-items-center rounded-full border bg-card transition-colors group-hover:bg-foreground group-hover:text-background">
                  <MessageCircle className="size-[18px]" aria-hidden />
                </span>
                <span>
                  <span className="block text-[13px] text-muted-foreground">WhatsApp</span>
                  <span className="link-draw font-medium">{PERSON.whatsappDisplay}</span>
                </span>
              </a>
            </li>
          </ul>
        </div>

        <ContactForm />
      </div>
    </section>
  )
}
