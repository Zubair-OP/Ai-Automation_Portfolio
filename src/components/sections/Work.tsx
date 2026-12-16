import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '@/data/projects'
import { ProjectCover } from '@/components/ProjectCover'

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="wrap py-24 lg:py-32">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="eyebrow">Selected work</p>
          <h2 id="work-title" className="mt-3 text-4xl font-semibold sm:text-5xl">
            Four products, live and in use
          </h2>
        </div>
        <p className="max-w-sm text-muted-foreground">
          Each one designed, built and deployed by me, from the database to the last button.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
        {PROJECTS.map((p) => (
          <Link key={p.slug} href={`/work/${p.slug}`} className="group block">
            <ProjectCover project={p} sizes="(min-width: 768px) 580px, 100vw" />
            <div className="mt-5 flex items-start justify-between gap-6">
              <div>
                <p className="flex items-center gap-2 text-[13px] text-muted-foreground">
                  <span className="font-medium text-foreground">{p.name}</span>
                  <span aria-hidden>·</span>
                  {p.category}
                </p>
                <h3 className="mt-2 text-xl leading-snug font-semibold sm:text-[22px]">{p.title}</h3>
              </div>
              <span className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-input bg-card transition-all duration-300 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
                <ArrowUpRight className="size-4" aria-hidden />
              </span>
            </div>
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
              {p.stack.slice(0, 5).map((s) => (
                <li key={s} className="rounded-full border bg-card px-2.5 py-1 text-[12px] text-muted-foreground">
                  {s}
                </li>
              ))}
            </ul>
          </Link>
        ))}
      </div>
    </section>
  )
}
