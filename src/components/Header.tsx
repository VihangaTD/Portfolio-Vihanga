import { Download, Menu, X } from 'lucide-react'
import { m } from 'motion/react'
import { useEffect, useState } from 'react'
import { navigation, sectionIds, site } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { Dialog } from './Dialog'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

function Wordmark() {
  return (
    <a
      href="#top"
      aria-label="Vihanga, back to top"
      className="flex h-11 items-center font-display text-xl font-semibold tracking-tight"
    >
      Vihanga<span className="text-ember">.</span>
    </a>
  )
}

export function Header() {
  const active = useActiveSection(sectionIds)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  // Leaving the mobile layout while the menu is open would strand it.
  useEffect(() => {
    if (!menuOpen) return
    const desktop = window.matchMedia('(min-width: 64rem)')
    const close = () => setMenuOpen(false)
    desktop.addEventListener('change', close)
    return () => desktop.removeEventListener('change', close)
  }, [menuOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? 'border-line bg-ink/95' : 'border-transparent'
      }`}
    >
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Wordmark />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  className={`relative flex h-11 items-center px-4 text-sm transition-colors hover:text-paper ${
                    active === id ? 'text-paper' : 'text-paper/75'
                  }`}
                >
                  {label}
                  {active === id && (
                    <m.span
                      layoutId="nav-indicator"
                      className="absolute inset-x-4 bottom-1.5 h-0.5 bg-ember"
                      transition={{ type: 'spring', stiffness: 420, damping: 38 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.cv}
            download
            className="flex h-11 items-center gap-2 bg-paper px-4 text-sm font-medium text-ink transition-colors hover:bg-ember"
          >
            <Download className="size-4" aria-hidden="true" />
            <span className="max-[359px]:sr-only">Download CV</span>
          </a>
          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
            className="grid size-11 place-items-center border border-line bg-ink lg:hidden"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <Dialog
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-ink text-paper"
      >
        <div className="flex min-h-full flex-col">
          <div className="shell flex h-18 shrink-0 items-center justify-between">
            <span className="font-display text-xl font-semibold tracking-tight">
              Vihanga<span className="text-ember">.</span>
            </span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="grid size-11 place-items-center border border-line"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile" className="shell my-auto py-6">
            <ul>
              {navigation.map(({ id, label }) => (
                <li key={id} className="border-b border-line first:border-t">
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? 'location' : undefined}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between py-3 font-poster text-[clamp(2.75rem,14vw,4.5rem)] leading-none uppercase aria-[current]:text-ember"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="shell flex gap-6 pb-8 text-sm">
            <a href={site.github} className="flex h-11 items-center gap-2">
              <GitHubIcon /> GitHub
            </a>
            <a href={site.linkedin} className="flex h-11 items-center gap-2">
              <LinkedInIcon /> LinkedIn
            </a>
          </div>
        </div>
      </Dialog>
    </header>
  )
}
