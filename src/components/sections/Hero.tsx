import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BookCall } from '@/components/BookCall'
import { ProjectCover } from '@/components/ProjectCover'
import { PERSON } from '@/lib/site'
import { PROJECTS } from '@/data/projects'

export function Hero() {
  const lead = PROJECTS[0]
  return (
    <section id="top" aria-labelledby="hero-title" className="wrap grid grid-cols-1 min-h-[calc(100svh-4rem)] items-center gap-12 py-12 lg:grid-cols-[1fr_1.12fr] lg:gap-14 lg:py-16">
      <div>
        <div className="enter flex items-center gap-3" style={{ animationDelay: '40ms' }}>
          <Image
            src={PERSON.photo}
            alt={PERSON.name}
            width={48}
            height={48}
            priority
            className="size-12 rounded-full object-cover object-[50%_28%] ring-2 ring-card"
          />
          <div className="leading-tight">
            <p className="text-[15px] font-medium">Hi, I&rsquo;m {PERSON.firstName}</p>
            <p className="flex items-center gap-1.5 text-[13px] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-emerald-600" aria-hidden />
              Available for new projects
            </p>
          </div>
        </div>

        <h1
          id="hero-title"
          className="enter mt-8 text-[2.6rem] leading-[1.04] font-semibold sm:text-6xl lg:text-[3.55rem] xl:text-[3.8rem]"
          style={{ animationDelay: '120ms' }}
        >
          Full-stack web developer for startups and small businesses
        </h1>

        <p className="enter mt-6 max-w-[34rem] text-lg leading-relaxed text-muted-foreground" style={{ animationDelay: '200ms' }}>
          I design and build websites, web apps and SaaS products with Next.js and Node.js, from the first screen to
          launch, and add AI features when your product needs them.
        </p>

        <div className="enter mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '280ms' }}>
          <BookCall size="lg" />
          <Button asChild size="lg" variant="outline">
            <Link href="/#work">
              See my work
              <ArrowDown aria-hidden />
            </Link>
          </Button>
        </div>

        <p className="enter mt-9 flex flex-wrap gap-x-5 gap-y-2 text-[13.5px] text-muted-foreground" style={{ animationDelay: '360ms' }}>
          <span><strong className="font-semibold text-foreground">4 products</strong> launched in 2026</span>
          <span><strong className="font-semibold text-foreground">Fixed quote</strong> before work starts</span>
          <span><strong className="font-semibold text-foreground">You own</strong> the code</span>
        </p>
      </div>

      <Link
        href={`/work/${lead.slug}`}
        className="group enter block"
        style={{ animationDelay: '220ms' }}
        aria-label={`${lead.name} case study`}
      >
        <ProjectCover project={lead} priority sizes="(min-width: 1024px) 580px, 100vw" frameAspect="aspect-[16/11]" className="rounded-3xl px-[8%] pt-[9%]" />
      </Link>
    </section>
  )
}
