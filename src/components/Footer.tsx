import Link from 'next/link'
import { NAV, PERSON } from '@/lib/site'
import { PROJECTS } from '@/data/projects'
import { Logo } from '@/components/Navbar'

export function Footer() {
  const social = [
    { label: 'GitHub', href: PERSON.github },
    { label: 'LinkedIn', href: PERSON.linkedin },
    ...(PERSON.upwork ? [{ label: 'Upwork', href: PERSON.upwork }] : []),
  ]
  return (
    <footer className="border-t bg-background">
      <div className="wrap grid grid-cols-1 gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-[15px] text-muted-foreground">
            Full-stack web developer building websites, web apps and AI features for startups and small businesses.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-[13px] font-medium text-muted-foreground">Site</h2>
          <ul className="mt-4 space-y-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="link-draw inline-block py-1.5 text-[15px]">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-[13px] font-medium text-muted-foreground">Case studies</h2>
          <ul className="mt-4 space-y-1">
            {PROJECTS.map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`} className="link-draw inline-block py-1.5 text-[15px]">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[13px] font-medium text-muted-foreground">Elsewhere</h2>
          <ul className="mt-4 space-y-1">
            {social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-draw inline-block py-1.5 text-[15px]">
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${PERSON.email}`} className="link-draw inline-block py-1.5 text-[15px]">
                Email
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-col gap-2 border-t py-6 text-[13px] text-muted-foreground sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {PERSON.name}. All rights reserved.</p>
        <p>Product names and logos are trademarks of their owners.</p>
      </div>
    </footer>
  )
}
