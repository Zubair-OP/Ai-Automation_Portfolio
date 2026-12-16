import Image from 'next/image'
import type { Project } from '@/data/projects'
import { cn } from '@/lib/utils'

function host(url?: string) {
  if (!url) return ''
  try {
    return new URL(url).host
  } catch {
    return url
  }
}

export function BrowserFrame({ url, children, className }: { url?: string; children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-[12px] border border-black/10 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_24px_48px_-24px_rgba(20,20,20,0.35)]',
        className,
      )}
    >
      <div className="flex h-8 items-center gap-3 border-b border-black/[0.07] bg-[#f6f5f2] px-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        {url && (
          <span className="mx-auto max-w-[60%] truncate rounded-md bg-white px-3 py-0.5 font-mono text-[10.5px] text-black/50">
            {host(url)}
          </span>
        )}
        <span className="w-[42px]" aria-hidden />
      </div>
      {children}
    </div>
  )
}

/** Live HTML mock of the AI Client Assistant (its public page is only a login screen). */
export function ChatMock() {
  return (
    <div className="flex aspect-[16/10] flex-col bg-[#0d0f10] text-[#e8eaeb]" aria-hidden>
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="grid size-5 place-items-center rounded-md bg-[#11b5a4]/20 text-[10px] font-bold text-[#2fd3c0]">P</span>
          <span className="text-[11px] font-medium sm:text-xs">Client Assistant</span>
        </div>
        <span className="flex items-center gap-1.5 text-[10px] text-white/50">
          <span className="size-1.5 rounded-full bg-[#2fd3c0]" /> Online
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-end gap-2.5 overflow-hidden p-4 text-[10.5px] leading-relaxed sm:p-5 sm:text-[12px]">
        <div className="max-w-[72%] self-end rounded-2xl rounded-br-sm bg-[#11b5a4] px-3 py-2 text-[#04201d]">
          Do you ship to Dubai, and how long does it take?
        </div>
        <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-white/[0.07] px-3 py-2">
          Yes. Orders to the UAE arrive in 3 to 5 working days, and shipping is free over $80. Last time you asked
          about the linen shirt in M, it is back in stock.
          <div className="mt-1.5 flex gap-1.5 text-[9.5px] text-white/45 sm:text-[10px]">
            <span className="rounded bg-white/10 px-1.5 py-0.5">shipping-policy</span>
            <span className="rounded bg-white/10 px-1.5 py-0.5">order #2041</span>
          </div>
        </div>
        <div className="max-w-[60%] self-end rounded-2xl rounded-br-sm bg-[#11b5a4] px-3 py-2 text-[#04201d]">
          Great, add it to my cart.
        </div>
        <div className="flex w-14 items-center gap-1 rounded-2xl rounded-bl-sm bg-white/[0.07] px-3 py-2.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="size-1.5 rounded-full bg-white/70"
              style={{ animation: `dot-bounce 1.2s ${i * 0.15}s infinite` }}
            />
          ))}
        </div>
      </div>
      <div className="m-3 mt-0 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-[10px] text-white/40 sm:m-4 sm:mt-0 sm:text-[11px]">
        Ask anything…
        <span className="rounded-md bg-[#11b5a4] px-2 py-0.5 font-medium text-[#04201d]">Send</span>
      </div>
    </div>
  )
}

export function ProjectCover({
  project,
  priority = false,
  sizes = '(min-width: 1024px) 560px, 100vw',
  className,
  frameAspect = 'aspect-[16/10]',
}: {
  project: Project
  priority?: boolean
  sizes?: string
  className?: string
  frameAspect?: string
}) {
  return (
    <div
      className={cn('relative overflow-hidden rounded-2xl px-[7%] pt-[7%]', className)}
      style={{ backgroundColor: project.tint }}
    >
      <BrowserFrame url={project.url} className="rounded-b-none border-b-0 transition-transform duration-500 ease-out-soft group-hover:-translate-y-1.5">
        {project.cover === 'chat' ? (
          <ChatMock />
        ) : (
          <div className={cn('relative', frameAspect)}>
            <Image
              src={project.cover}
              alt={`${project.name} home page`}
              fill
              priority={priority}
              sizes={sizes}
              className="object-cover object-top"
            />
          </div>
        )}
      </BrowserFrame>
    </div>
  )
}
