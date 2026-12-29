import Image from 'next/image'
import type { Project } from '@/data/projects'
import { cn } from '@/lib/utils'

/*
  Marketing composition for each project: a desktop browser and a phone showing the real
  live screens, plus one floating card that shows the product's main feature in HTML.
  Every size inside the art is in cqw (percent of the art's width), so the whole
  composition scales as one picture from a phone card to the case-study banner.
*/

function host(url?: string) {
  if (!url) return ''
  try {
    return new URL(url).host
  } catch {
    return url
  }
}

function Browser({ url, children, className }: { url?: string; children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-[1.4cqw] bg-white shadow-[0_0.2cqw_0.4cqw_rgba(0,0,0,0.08),0_4cqw_8cqw_-3cqw_rgba(20,20,20,0.45)] ring-1 ring-black/10',
        className,
      )}
    >
      <div className="flex h-[3.4cqw] items-center gap-[1.2cqw] border-b border-black/[0.07] bg-[#f6f5f2] px-[1.4cqw]">
        <div className="flex gap-[0.6cqw]" aria-hidden>
          <span className="size-[0.95cqw] rounded-full bg-[#ff5f57]" />
          <span className="size-[0.95cqw] rounded-full bg-[#febc2e]" />
          <span className="size-[0.95cqw] rounded-full bg-[#28c840]" />
        </div>
        {url && (
          <span className="mx-auto max-w-[60%] truncate rounded-[0.6cqw] bg-white px-[1.2cqw] py-[0.15cqw] font-mono text-[1.15cqw] text-black/50">
            {host(url)}
          </span>
        )}
        <span className="w-[4cqw]" aria-hidden />
      </div>
      {children}
    </div>
  )
}

function Phone({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'rounded-[3.6cqw] bg-[#141414] p-[0.75cqw] shadow-[0_0.3cqw_0.6cqw_rgba(0,0,0,0.12),0_5cqw_9cqw_-3cqw_rgba(20,20,20,0.6)] ring-1 ring-white/10',
        className,
      )}
    >
      <div className="relative aspect-[390/844] overflow-hidden rounded-[2.9cqw] bg-white">
        {children}
        <span className="absolute top-[1cqw] left-1/2 h-[1.6cqw] w-[6.5cqw] -translate-x-1/2 rounded-full bg-[#141414]" aria-hidden />
      </div>
    </div>
  )
}

function Float({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'absolute rounded-[1.8cqw] bg-white p-[1.8cqw] text-[1.55cqw] leading-snug text-[#141414] shadow-[0_0.2cqw_0.5cqw_rgba(0,0,0,0.08),0_4cqw_7cqw_-2.5cqw_rgba(20,20,20,0.45)] ring-1 ring-black/[0.06] transition-transform duration-500 ease-out-soft group-hover:-translate-y-[0.6cqw]',
        className,
      )}
      aria-hidden
    >
      {children}
    </div>
  )
}

/* ---------- feature cards, one per product ---------- */

function InvoiceFloat() {
  return (
    <Float className="bottom-[7%] left-[4%] w-[36%]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[1.25cqw] text-black/50">INV-2026-101</span>
        <span className="rounded-full bg-[#dcf5ea] px-[1cqw] py-[0.2cqw] text-[1.25cqw] font-semibold text-[#0b7a52]">Paid</span>
      </div>
      <p className="mt-[1cqw] text-[1.3cqw] text-black/55">Stripe Inc. · Net 14</p>
      <p className="mt-[0.2cqw] text-[3.3cqw] font-semibold tracking-tight">$4,484.00</p>
      <div className="mt-[1.2cqw] space-y-[0.7cqw] border-t border-black/[0.07] pt-[1.2cqw] text-[1.3cqw]">
        <p className="flex items-center gap-[0.8cqw]"><span className="size-[0.9cqw] rounded-full bg-[#0f9d6b]" />Sent from one sentence</p>
        <p className="flex items-center gap-[0.8cqw]"><span className="size-[0.9cqw] rounded-full bg-[#0f9d6b]" />2 reminders, then paid</p>
      </div>
    </Float>
  )
}

function SnitchFloat() {
  return (
    <Float className="bottom-[8%] left-[4%] w-[38%]">
      <div className="flex items-center gap-[0.9cqw]">
        <span className="grid size-[3cqw] place-items-center rounded-full bg-[#141414] text-[1.3cqw] font-bold text-white">AI</span>
        <div className="leading-tight">
          <p className="text-[1.45cqw] font-semibold">Shopping assistant</p>
          <p className="text-[1.2cqw] text-black/50">replies in 1s</p>
        </div>
      </div>
      <p className="mt-[1.2cqw] ml-auto w-fit max-w-[85%] rounded-[1.2cqw] rounded-br-[0.3cqw] bg-[#f3d36b] px-[1.2cqw] py-[0.7cqw]">
        Does the acid wash tee run small?
      </p>
      <p className="mt-[0.8cqw] max-w-[92%] rounded-[1.2cqw] rounded-bl-[0.3cqw] bg-[#f2f1ec] px-[1.2cqw] py-[0.7cqw]">
        It&rsquo;s true to size. Most buyers pick their usual M. Add it to the cart?
      </p>
    </Float>
  )
}

function ScriberFloat() {
  const bars = [
    ['Keywords', 94],
    ['Format', 98],
    ['Impact', 86],
  ] as const
  return (
    <Float className="bottom-[8%] left-[4%] w-[34%]">
      <div className="flex items-center gap-[1.4cqw]">
        <div
          className="grid size-[7cqw] shrink-0 place-items-center rounded-full"
          style={{ background: 'conic-gradient(#16a34a 0 92%, #e7efe9 92% 100%)' }}
        >
          <div className="grid size-[5.4cqw] place-items-center rounded-full bg-white text-[2.1cqw] font-semibold">92</div>
        </div>
        <div className="leading-tight">
          <p className="text-[1.25cqw] text-black/50">ATS score</p>
          <p className="text-[1.6cqw] font-semibold">Ready to send</p>
        </div>
      </div>
      <div className="mt-[1.4cqw] space-y-[0.9cqw]">
        {bars.map(([label, v]) => (
          <div key={label}>
            <div className="flex justify-between text-[1.2cqw] text-black/55">
              <span>{label}</span>
              <span>{v}</span>
            </div>
            <div className="mt-[0.3cqw] h-[0.6cqw] rounded-full bg-[#e7efe9]">
              <div className="h-full rounded-full bg-[#16a34a]" style={{ width: `${v}%` }} />
            </div>
          </div>
        ))}
      </div>
    </Float>
  )
}

function DevProofFloat() {
  const checks = [
    ['tailwind class', true],
    ['invoice tax', true],
    ['old uuid import', false],
  ] as const
  return (
    <Float className="bottom-[8%] left-[4%] w-[33%]">
      <p className="text-[1.25cqw] font-medium text-black/50">Code check</p>
      <ul className="mt-[1cqw] space-y-[0.8cqw]">
        {checks.map(([name, ok]) => (
          <li key={name} className="flex items-center justify-between rounded-[0.9cqw] bg-[#f1f4ee] px-[1cqw] py-[0.6cqw] text-[1.3cqw]">
            {name}
            <span className={cn('font-semibold', ok ? 'text-[#1f6b3a]' : 'text-[#ab1f3c]')}>{ok ? 'Working' : 'Broken'}</span>
          </li>
        ))}
      </ul>
      <p className="mt-[1.2cqw] border-t border-black/[0.07] pt-[1.1cqw] text-[1.3cqw]">
        <span className="font-semibold">Tested</span> with the newest packages
      </p>
    </Float>
  )
}

const ART: Record<string, { float: () => React.ReactNode; ground: string }> = {
  invoicepilot: { float: InvoiceFloat, ground: 'radial-gradient(120% 90% at 85% 0%, #f2fbf6 0%, #cfeadc 55%, #b7dfca 100%)' },
  snitch: { float: SnitchFloat, ground: 'radial-gradient(120% 90% at 85% 0%, #fdf3d6 0%, #f3dd9b 55%, #ebcd77 100%)' },
  'scriber-ai': { float: ScriberFloat, ground: 'radial-gradient(120% 90% at 85% 0%, #fdf4ef 0%, #f4dccf 55%, #ecc9b6 100%)' },
  devproof: { float: DevProofFloat, ground: 'radial-gradient(120% 90% at 85% 0%, #f6f8f1 0%, #dbe4d0 55%, #c5d3b6 100%)' },
}

export function ProjectCover({
  project,
  priority = false,
  sizes = '(min-width: 1024px) 560px, 100vw',
  className,
  aspect = 'aspect-[4/3]',
}: {
  project: Project
  priority?: boolean
  sizes?: string
  className?: string
  aspect?: string
}) {
  const art = ART[project.slug]
  const Feature = art?.float

  return (
    <div
      className={cn('@container relative overflow-hidden rounded-2xl', aspect, className)}
      style={{ background: art?.ground ?? project.tint }}
      role="img"
      aria-label={`${project.name} on desktop and mobile`}
    >
      {/* desktop */}
      <div className="absolute top-[9%] left-[6%] w-[70%] transition-transform duration-500 ease-out-soft group-hover:-translate-y-[0.5cqw]">
        <Browser url={project.url}>
          <div className="relative aspect-[16/10]">
            <Image src={project.cover} alt="" fill priority={priority} sizes={sizes} className="object-cover object-top" />
          </div>
        </Browser>
      </div>

      {/* phone */}
      <div className="absolute right-[6%] bottom-[-10%] w-[23%] transition-transform duration-500 ease-out-soft group-hover:-translate-y-[1.2cqw]">
        <Phone>
          <Image
            src={project.cover.replace(/\.(png|webp)$/, '-mobile.webp')}
            alt=""
            fill
            sizes="(min-width: 1024px) 180px, 30vw"
            className="object-cover object-top"
          />
        </Phone>
      </div>

      {Feature && <Feature />}
    </div>
  )
}
