import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[70svh] flex-col items-start justify-center py-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-5xl font-semibold">This page does not exist</h1>
      <p className="mt-4 text-lg text-muted-foreground">The link may be old, or the address has a typo.</p>
      <Button asChild size="lg" className="mt-8">
        <Link href="/">Go to the home page</Link>
      </Button>
    </section>
  )
}
