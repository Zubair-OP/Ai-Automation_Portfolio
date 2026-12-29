'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { Dialog } from 'radix-ui'
import type { Shot } from '@/data/projects'
import { cn } from '@/lib/utils'

const control =
  'grid size-11 shrink-0 place-items-center rounded-full border border-input bg-card transition-colors hover:border-foreground/40'

/** Thumbnails of real screens. Each one opens larger, with next and previous. */
export function ProjectGallery({ name, shots }: { name: string; shots: Shot[] }) {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const thumbs = useRef<(HTMLButtonElement | null)[]>([])
  const shot = shots[index]
  const move = (step: number) => setIndex((i) => (i + step + shots.length) % shots.length)

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <ul className="mt-6 grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
        {shots.map((s, i) => {
          const wide = i === 0 && shots.length % 2 === 1
          return (
            <li key={s.src} className={cn(wide && 'sm:col-span-2')}>
              <Dialog.Trigger asChild>
                <button
                  ref={(el) => {
                    thumbs.current[i] = el
                  }}
                  type="button"
                  onClick={() => setIndex(i)}
                  className="group block w-full cursor-pointer rounded-lg text-left"
                >
                  <span className="relative block aspect-[16/10] overflow-hidden rounded-lg border bg-muted transition-shadow duration-300 group-hover:shadow-[0_24px_40px_-24px_rgba(20,20,20,0.45)]">
                    <Image
                      src={s.src}
                      alt=""
                      fill
                      sizes={wide ? '(min-width: 1024px) 740px, 100vw' : '(min-width: 1024px) 365px, (min-width: 640px) 50vw, 100vw'}
                      className="object-cover object-top transition-transform duration-500 ease-out-soft group-hover:scale-[1.02] motion-reduce:transform-none"
                    />
                    <span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full border bg-card text-foreground shadow-sm">
                      <Maximize2 className="size-4" aria-hidden />
                    </span>
                  </span>
                  <span className="mt-3 block text-[15px] leading-snug text-muted-foreground group-hover:text-foreground">
                    <span className="sr-only">Open larger: </span>
                    {s.caption}
                  </span>
                </button>
              </Dialog.Trigger>
            </li>
          )
        })}
      </ul>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={(e) => {
            // Go back to the thumbnail of the screen that was just on view
            e.preventDefault()
            thumbs.current[index]?.focus()
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') move(1)
            if (e.key === 'ArrowLeft') move(-1)
          }}
          className="fixed top-1/2 left-1/2 z-50 flex max-h-[94dvh] w-[min(1200px,calc(100vw-24px),calc((94dvh-150px)*1.6))] min-w-[min(340px,calc(100vw-24px))] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl bg-card outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 motion-reduce:animate-none"
        >
          <div className="flex items-center justify-between gap-4 border-b py-3 pr-3 pl-5">
            <div>
              <Dialog.Title className="text-[15px] font-semibold">{name}</Dialog.Title>
              <p className="text-[13px] text-muted-foreground sm:hidden">Swipe the picture to see all of it</p>
            </div>
            <Dialog.Close className={control} aria-label="Close">
              <X className="size-4" aria-hidden />
            </Dialog.Close>
          </div>

          {/* On a phone the picture is wider than the screen, so its text stays readable: swipe sideways to see the rest */}
          <div key={shot.src} className="min-h-0 overflow-auto overscroll-contain bg-muted" tabIndex={-1}>
            <Image
              src={shot.src}
              alt={shot.caption}
              width={shot.width}
              height={shot.height}
              sizes="(min-width: 640px) 1200px, 190vw"
              className="h-auto w-[190vw] max-w-none sm:w-full"
            />
          </div>

          <div className="flex items-center justify-between gap-4 border-t p-3 pl-5">
            <p className="text-[14px] leading-snug text-muted-foreground" aria-live="polite">
              <span className="mr-2 font-mono text-[13px] text-foreground">
                {index + 1} of {shots.length}
              </span>
              {shot.caption}
            </p>
            <div className="flex gap-2">
              <button type="button" className={control} onClick={() => move(-1)} aria-label="Previous screen">
                <ChevronLeft className="size-5" aria-hidden />
              </button>
              <button type="button" className={control} onClick={() => move(1)} aria-label="Next screen">
                <ChevronRight className="size-5" aria-hidden />
              </button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
