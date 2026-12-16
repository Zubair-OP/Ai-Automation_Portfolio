import Link from 'next/link'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SERVICES } from '@/data/content'
import { cn } from '@/lib/utils'

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="border-y bg-card py-24 lg:py-32">
      <div className="wrap">
        <div className="max-w-2xl">
          <p className="eyebrow">Services</p>
          <h2 id="services-title" className="mt-3 text-4xl font-semibold sm:text-5xl">
            Three ways I can help your business
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Every project starts with a free call and ends with a fixed quote, so you know the price and the
            timeline before anything is built.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const featured = i === 1
            return (
              <article
                key={s.name}
                className={cn(
                  'flex flex-col rounded-2xl border p-7 transition-transform duration-300 hover:-translate-y-0.5 sm:p-8',
                  featured ? 'border-foreground bg-foreground text-background' : 'bg-background',
                )}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-[22px] font-semibold">{s.name}</h3>
                  {featured && (
                    <span className="shrink-0 whitespace-nowrap rounded-full bg-brand px-2.5 py-1 text-[11.5px] font-medium text-white">Most asked</span>
                  )}
                </div>
                <p className={cn('mt-3 leading-relaxed', featured ? 'text-background/70' : 'text-muted-foreground')}>
                  {s.forWho}
                </p>
                <ul className="mt-7 space-y-3 text-[15px]">
                  {s.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check className={cn('mt-0.5 size-4 shrink-0', featured ? 'text-brand' : 'text-brand-ink')} aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className={cn('mt-auto flex items-end justify-between gap-4 border-t pt-6', featured ? 'border-background/15' : '')}>
                  <div>
                    <p className={cn('text-[13px]', featured ? 'text-background/60' : 'text-muted-foreground')}>Typical timeline</p>
                    <p className="mt-0.5 font-medium">{s.timeline}</p>
                  </div>
                  <div className="text-right">
                    <p className={cn('text-[13px]', featured ? 'text-background/60' : 'text-muted-foreground')}>Price</p>
                    <p className="mt-0.5 font-medium">{s.price}</p>
                  </div>
                </div>
                <Button
                  asChild
                  variant={featured ? 'default' : 'outline'}
                  className={cn('mt-6 w-full', featured && 'bg-background text-foreground hover:bg-background/90')}
                >
                  <Link href="/#contact">Get a quote</Link>
                </Button>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
