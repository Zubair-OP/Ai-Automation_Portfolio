import { TESTIMONIALS } from '@/data/content'

/** Renders only when real testimonials exist in src/data/content.ts */
export function Testimonials() {
  if (TESTIMONIALS.length === 0) return null
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="border-t bg-card py-24 lg:py-32">
      <div className="wrap">
        <p className="eyebrow">Client reviews</p>
        <h2 id="reviews-title" className="mt-3 text-4xl font-semibold sm:text-5xl">
          What clients say about the work
        </h2>
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="flex flex-col rounded-2xl border bg-background p-7">
              <blockquote className="text-lg leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-auto pt-6 text-sm">
                <span className="font-medium">{t.name}</span>
                <span className="text-muted-foreground"> · {t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
