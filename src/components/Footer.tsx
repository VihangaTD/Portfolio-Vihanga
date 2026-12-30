import { navigation, site } from '../data/site'

export function Footer() {
  const linkClass = 'inline-flex min-h-11 items-center text-mute transition-colors hover:text-paper'
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-6 py-8 text-sm lg:flex-row lg:items-center lg:justify-between">
        <p className="text-mute">
          © {new Date().getFullYear()} {site.fullName}
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6">
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className={linkClass}>
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href={site.github} className={linkClass}>
                GitHub
              </a>
            </li>
            <li>
              <a href={site.linkedin} className={linkClass}>
                LinkedIn
              </a>
            </li>
            <li>
              <a href="#top" className={linkClass}>
                Back to top
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
