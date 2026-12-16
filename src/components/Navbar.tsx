'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Menu } from 'lucide-react'
import { NAV, PERSON } from '@/lib/site'
import { BookCall } from '@/components/BookCall'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label={`${PERSON.name}, home`}>
      <span className="grid size-8 place-items-center rounded-full bg-foreground font-mono text-[12px] font-semibold text-background transition-transform duration-300 group-hover:-rotate-6">
        {PERSON.initials}
      </span>
      <span className="text-[15px] font-semibold tracking-tight">{PERSON.name}</span>
    </Link>
  )
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-colors duration-300',
        scrolled ? 'border-border bg-background/95 backdrop-blur-sm' : 'border-transparent bg-background',
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <div className="wrap flex h-16 items-center justify-between">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="link-draw py-1 text-[14px] text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <BookCall />
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border border-input bg-card md:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              <Menu className="size-5" aria-hidden />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full bg-background sm:max-w-sm">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <nav aria-label="Mobile" className="mt-16 flex flex-col px-6">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b py-4 text-2xl font-medium tracking-tight"
                >
                  {item.label}
                </Link>
              ))}
              <BookCall size="lg" className="mt-8 w-full" />
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
