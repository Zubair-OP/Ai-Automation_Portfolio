'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SERVICES, type Service } from '@/data/content'
import { cn } from '@/lib/utils'

/*
  Stacking cards: every card is sticky, each one a little lower than the one before,
  so the next card slides up and stops on top of it. While the later cards arrive,
  the cards underneath shrink a little, which reads as a deck of cards.
*/

const THEMES = [
  { card: 'bg-card text-foreground border', muted: 'text-muted-foreground', line: 'border-border', check: 'text-brand-ink', button: 'outline' as const },
  { card: 'bg-foreground text-background', muted: 'text-background/65', line: 'border-background/15', check: 'text-brand', button: 'invert' as const },
  { card: 'bg-brand-soft text-foreground', muted: 'text-foreground/65', line: 'border-foreground/10', check: 'text-brand-ink', button: 'default' as const },
]

function StackCard({
  service,
  index,
  total,
  progress,
}: {
  service: Service
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const reduce = useReducedMotion()
  const t = THEMES[index % THEMES.length]
  // Shrink once the following cards start to cover this one.
  const start = index / total
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - 1 - index) * 0.045])

  return (
    <li
      className="sticky top-[calc(5.5rem+var(--i)*1rem)] lg:top-[max(5.5rem,calc(50vh-12.5rem+var(--i)*1.25rem))]"
      style={{ '--i': index } as React.CSSProperties}
    >
      <motion.article
        style={reduce ? undefined : { scale }}
        className={cn(
          'grid origin-top grid-cols-1 gap-8 rounded-3xl p-7 shadow-[0_-12px_40px_-24px_rgba(20,20,20,0.35)] sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:p-12',
          t.card,
        )}
      >
        <div className="flex flex-col">
          <div className="flex items-center gap-3">
            <span className={cn('font-mono text-sm', t.muted)}>0{index + 1}</span>
            {index === 1 && (
              <span className="rounded-full bg-brand px-2.5 py-1 text-[11.5px] font-medium whitespace-nowrap text-white">
                Most asked
              </span>
            )}
          </div>
          <h3 className="mt-5 text-3xl font-semibold sm:text-4xl">{service.name}</h3>
          <p className={cn('mt-4 max-w-md text-lg leading-relaxed', t.muted)}>{service.forWho}</p>

          <div className={cn('mt-8 grid grid-cols-2 gap-6 border-t pt-6 lg:mt-auto', t.line)}>
            <div>
              <p className={cn('text-[13px]', t.muted)}>Typical timeline</p>
              <p className="mt-0.5 font-medium">{service.timeline}</p>
            </div>
            <div>
              <p className={cn('text-[13px]', t.muted)}>Price</p>
              <p className="mt-0.5 font-medium">{service.price}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col">
          <p className={cn('text-[13px]', t.muted)}>What you get</p>
          <ul className="mt-4 space-y-3.5 text-[15.5px]">
            {service.includes.map((item) => (
              <li key={item} className="flex gap-3">
                <Check className={cn('mt-0.5 size-[18px] shrink-0', t.check)} aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <Button
            asChild
            size="lg"
            variant={t.button === 'outline' ? 'outline' : 'default'}
            className={cn('mt-8 w-full sm:w-fit', t.button === 'invert' && 'bg-background text-foreground hover:bg-background/90')}
          >
            <Link href="/#contact">Get a quote</Link>
          </Button>
        </div>
      </motion.article>
    </li>
  )
}

export function Services() {
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start center', 'end end'] })

  return (
    <section id="services" aria-labelledby="services-title" className="border-y pt-24 pb-8 lg:pt-32 lg:pb-10">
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

        <ol ref={listRef} className="mt-14 flex flex-col gap-[14vh]" aria-label="Services">
          {SERVICES.map((s, i) => (
            <StackCard key={s.name} service={s} index={i} total={SERVICES.length} progress={scrollYProgress} />
          ))}
          {/* room for the finished stack to stay pinned before it scrolls away */}
          <li aria-hidden className="-mt-[14vh] h-[30vh]" role="presentation" />
        </ol>
      </div>
    </section>
  )
}
