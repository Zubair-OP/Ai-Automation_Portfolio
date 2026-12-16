import Image from 'next/image'
import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FACTS } from '@/data/content'
import { PERSON, TOOLS } from '@/lib/site'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="wrap py-24 lg:py-32">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-muted">
          <Image
            src={PERSON.photo}
            alt={`${PERSON.name}, full-stack web developer`}
            fill
            sizes="(min-width: 1024px) 460px, 100vw"
            className="object-cover object-[50%_32%] transition-transform duration-700 ease-out-soft hover:scale-[1.03]"
          />
        </div>

        <div className="flex flex-col">
          <p className="eyebrow">About</p>
          <h2 id="about-title" className="mt-3 text-4xl font-semibold sm:text-5xl">
            A developer who builds the whole product
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              I&rsquo;m {PERSON.name}, a full-stack web developer from {PERSON.location}. I work with founders and small
              teams who want one person to take a product from idea to launch: the design, the frontend, the API, the
              database and the deployment.
            </p>
            <p>
              You talk to the person writing the code. I explain decisions in plain words, show progress every week,
              and leave you with code you can hand to any developer later.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-5 border-t pt-8 sm:grid-cols-2">
            {FACTS.map((f) => (
              <div key={f.label}>
                <dt className="text-[13px] text-muted-foreground">{f.label}</dt>
                <dd className="mt-1 font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10">
            <h3 className="text-[13px] text-muted-foreground">Tools I use every week</h3>
            <ul className="mt-4 grid grid-cols-1 grid-cols-4 gap-2 sm:grid-cols-6">
              {TOOLS.map((t) => (
                <li
                  key={t.name}
                  title={t.name}
                  className="grid aspect-square place-items-center rounded-xl border bg-card transition-transform duration-300 hover:-translate-y-0.5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/icons/${t.icon}.svg`} alt={t.name} className="h-6 w-auto max-w-[60%] sm:h-7" loading="lazy" />
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild variant="outline">
              <a href={PERSON.resumePath} download>
                <Download aria-hidden />
                Download my CV
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={PERSON.github} target="_blank" rel="noopener noreferrer">See my GitHub</a>
            </Button>
            <Button asChild variant="outline">
              <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
