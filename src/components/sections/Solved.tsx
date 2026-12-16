'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
import { SOLVED, type SolvedRequest } from '@/data/content'
import { PERSON } from '@/lib/site'
import { cn } from '@/lib/utils'

// Each card hangs at its own angle; the swing keyframe rocks it around that angle.
const ANGLES = [-3, 2.2, -1.6, 3, -2.4, 1.4]
const TIMES = ['10:42', '14:05', '09:18', '16:37', '11:54', '19:20']

function Hanger() {
  return (
    <svg viewBox="0 0 160 74" className="relative z-10 mx-auto block w-[150px]" aria-hidden>
      {/* hook curling over the rail (rail centre is at y=12) */}
      <path
        d="M80 34 V26 C80 21 88 21 88 12 A8 8 0 1 0 72 12"
        fill="none"
        stroke="#8a8780"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* wooden shoulders */}
      <path
        d="M80 33 L14 63 Q6 67 12 71 L148 71 Q154 67 146 63 Z"
        fill="none"
        stroke="#a9794e"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <circle cx="80" cy="34" r="3.6" fill="#7b5534" />
      {/* clips that hold the card */}
      <rect x="38" y="66" width="12" height="9" rx="2" fill="#5c5b57" />
      <rect x="110" y="66" width="12" height="9" rx="2" fill="#5c5b57" />
    </svg>
  )
}

function ChatCard({ item, index, hidden }: { item: SolvedRequest; index: number; hidden?: boolean }) {
  return (
    <li
      className="hanging-item w-[292px] shrink-0 sm:w-[318px]"
      style={
        {
          '--r': `${ANGLES[index % ANGLES.length]}deg`,
          animationDelay: `${-index * 0.9}s`,
        } as React.CSSProperties
      }
      aria-hidden={hidden || undefined}
    >
      <Hanger />
      <Link
        href={item.href}
        tabIndex={hidden ? -1 : undefined}
        className="group -mt-[3px] block overflow-hidden rounded-[18px] border border-black/10 bg-[#efeae2] shadow-[0_2px_4px_rgba(0,0,0,0.06),0_28px_40px_-22px_rgba(20,20,20,0.45)] transition-transform duration-300 hover:-translate-y-0.5"
      >
        <div className="flex items-center gap-2.5 bg-[#f0f2f5] px-3.5 py-2.5">
          <Image
            src={PERSON.photo}
            alt=""
            width={32}
            height={32}
            className="size-8 rounded-full object-cover object-[50%_28%]"
          />
          <div className="leading-tight">
            <p className="text-[13px] font-semibold text-[#111b21]">{PERSON.name}</p>
            <p className="text-[11px] text-[#667781]">online</p>
          </div>
        </div>

        <div className="space-y-2 px-3 py-3.5 text-[13.5px] leading-snug text-[#111b21]">
          <div className="ml-auto max-w-[86%] rounded-lg rounded-tr-none bg-[#d9fdd3] px-2.5 pt-1.5 pb-1 shadow-[0_1px_0.5px_rgba(0,0,0,0.13)]">
            {item.you}
            <span className="mt-0.5 flex justify-end gap-1 text-[10.5px] text-[#667781]">
              {TIMES[index % TIMES.length]}
              <span className="text-[#53bdeb]">✓✓</span>
            </span>
          </div>
          <div className="max-w-[90%] rounded-lg rounded-tl-none bg-white px-2.5 pt-1.5 pb-1 shadow-[0_1px_0.5px_rgba(0,0,0,0.13)]">
            {item.me}
            <span className="mt-0.5 flex justify-end text-[10.5px] text-[#667781]">{TIMES[index % TIMES.length]}</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-black/[0.06] bg-white/70 px-3.5 py-2.5 text-[13px] font-medium text-[#111b21]">
          {item.linkLabel}
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </div>
      </Link>
    </li>
  )
}

export function Solved() {
  const [paused, setPaused] = useState(false)

  return (
    <section id="solved" aria-labelledby="solved-title" className="overflow-hidden border-t py-24 lg:py-32">
      <div className="wrap flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="eyebrow">Problems I&rsquo;ve already solved</p>
          <h2 id="solved-title" className="mt-3 text-4xl font-semibold sm:text-5xl">
            Ask for it, and see the version I&rsquo;ve built
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Common requests from businesses, each answered with a live product of mine. Open a chat to see the
            case study.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full border border-input bg-card px-4 text-[14px] font-medium transition-colors hover:border-foreground/30 md:self-auto"
        >
          {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
          {paused ? 'Play the chats' : 'Pause the chats'}
        </button>
      </div>

      <div
        className={cn('hanging-rail group/rail relative mt-14', paused && 'is-paused')}
        style={{
          maskImage: 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)',
          WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)',
        }}
      >
        {/* the rail every hanger hooks onto */}
        <div
          className="absolute inset-x-0 top-[7px] h-[10px] rounded-full bg-[linear-gradient(180deg,#d9d6cf_0%,#b5b1a8_45%,#8f8b82_100%)] shadow-[0_3px_6px_-2px_rgba(0,0,0,0.3)]"
          aria-hidden
        />
        <div className="hanging-track flex w-max">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              className="flex gap-8 pr-8 pb-10 sm:gap-10 sm:pr-10"
              aria-label={copy === 0 ? 'Example requests and the projects that answer them' : undefined}
              aria-hidden={copy === 1 || undefined}
            >
              {SOLVED.map((item, i) => (
                <ChatCard key={i} item={item} index={i} hidden={copy === 1} />
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
