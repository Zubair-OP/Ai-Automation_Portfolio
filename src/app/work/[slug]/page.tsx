import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BookCall } from '@/components/BookCall'
import { ProjectCover } from '@/components/ProjectCover'
import { ProjectGallery } from '@/components/ProjectGallery'
import { PROJECTS, getProject } from '@/data/projects'
import { PERSON } from '@/lib/site'

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) return {}
  const title = `${p.name}: ${p.title}`
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { type: 'article', title, description: p.summary, url: `/work/${p.slug}` },
  }
}

export default async function CaseStudy({ params }: Params) {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) notFound()

  const i = PROJECTS.findIndex((x) => x.slug === p.slug)
  const next = PROJECTS[(i + 1) % PROJECTS.length]

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: p.name,
    headline: p.title,
    description: p.summary,
    url: `${PERSON.siteUrl}/work/${p.slug}`,
    dateCreated: p.year,
    author: { '@type': 'Person', name: PERSON.name, url: PERSON.siteUrl },
  }

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <header className="wrap pt-10 pb-14 lg:pt-14">
        <Link href="/#work" className="link-draw inline-flex items-center gap-2 py-2 text-[14px] text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden /> All work
        </Link>
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow">
              {p.name} · {p.category} · {p.year}
            </p>
            <h1 className="enter mt-4 text-4xl leading-[1.06] font-semibold sm:text-5xl lg:text-6xl">{p.title}</h1>
            <p className="enter mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground" style={{ animationDelay: '100ms' }}>
              {p.summary}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            {p.url && (
              <Button asChild size="lg">
                <a href={p.url} target="_blank" rel="noopener noreferrer">
                  Open the live app <ArrowUpRight aria-hidden />
                </a>
              </Button>
            )}
            <Button asChild size="lg" variant="outline">
              <a href={p.repo} target="_blank" rel="noopener noreferrer">
                See the code
              </a>
            </Button>
          </div>
        </div>
      </header>

      <div className="wrap">
        <ProjectCover project={p} priority sizes="(min-width: 1200px) 1140px, 100vw" aspect="aspect-[4/3] md:aspect-[16/9]" className="enter rounded-3xl" />
      </div>

      <div className="wrap grid grid-cols-1 gap-12 py-20 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-28">
        <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
          <div>
            <h2 className="text-[13px] text-muted-foreground">My role</h2>
            <ul className="mt-2 space-y-1 font-medium">
              {p.role.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[13px] text-muted-foreground">Tech stack</h2>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <li key={s} className="rounded-full border bg-card px-2.5 py-1 text-[13px]">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="space-y-14">
          <section aria-labelledby="problem">
            <h2 id="problem" className="text-2xl font-semibold sm:text-3xl">The problem</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{p.problem}</p>
          </section>
          <section aria-labelledby="solution">
            <h2 id="solution" className="text-2xl font-semibold sm:text-3xl">What I built</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{p.solution}</p>
          </section>
          <section aria-labelledby="screens">
            <h2 id="screens" className="text-2xl font-semibold sm:text-3xl">Inside the product</h2>
            <ProjectGallery name={p.name} shots={p.shots} />
          </section>
          <section aria-labelledby="features">
            <h2 id="features" className="text-2xl font-semibold sm:text-3xl">Key features</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {p.features.map((f) => (
                <div key={f.title} className="rounded-2xl border bg-card p-6">
                  <h3 className="font-semibold">{f.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{f.text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <section aria-labelledby="cta" className="border-t bg-card">
        <div className="wrap flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center">
          <div>
            <h2 id="cta" className="text-3xl font-semibold sm:text-4xl">Need a product like this?</h2>
            <p className="mt-3 text-muted-foreground">Tell me what you&rsquo;re building and get a fixed quote.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <BookCall size="lg" />
            <Button asChild size="lg" variant="outline">
              <Link href={`/work/${next.slug}`}>
                Next: {next.name} <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </article>
  )
}
