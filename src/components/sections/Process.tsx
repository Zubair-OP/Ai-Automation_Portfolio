import { PROCESS } from '@/data/content'

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-foreground py-24 text-background lg:py-32">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow !text-background/55">Process</p>
            <h2 id="process-title" className="mt-3 text-4xl font-semibold sm:text-5xl">
              How a project runs, week by week
            </h2>
          </div>
          <p className="max-w-md text-lg text-background/65 lg:justify-self-end">
            Four steps, one point of contact, and a live preview link from the first week.
          </p>
        </div>

        <ol className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-background/10 bg-background/10 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p) => (
            <li key={p.step} className="flex flex-col bg-foreground p-7 sm:p-8">
              <span className="font-mono text-sm text-brand">{p.step}</span>
              <h3 className="mt-10 text-xl font-semibold lg:mt-16">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-background/65">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
