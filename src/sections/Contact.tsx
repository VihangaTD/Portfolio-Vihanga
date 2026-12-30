import { ArrowUpRight, Mail } from 'lucide-react'
import { CopyEmail } from '../components/CopyEmail'
import { Reveal } from '../components/Reveal'
import { site } from '../data/site'

const links = [
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'GitHub', href: site.github },
  { label: 'Download CV', href: site.cv, download: true },
]

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-y bg-[linear-gradient(115deg,#b32435_0%,#9c1f2e_42%,#4d101a_100%)]"
    >
      <div className="shell">
        <Reveal>
          <h2
            id="contact-title"
            className="max-w-[12ch] font-display text-[clamp(3rem,9.6vw,9.5rem)] leading-[0.93] font-semibold tracking-[-0.045em]"
          >
            Let’s build something meaningful.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-x-8 gap-y-12 lg:mt-24 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="text-lg">Email is the best way to reach me.</p>
            <p className="mt-2 font-display text-[clamp(1.4rem,3.6vw,3rem)] font-medium tracking-tight select-all">
              {site.email}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={`mailto:${site.email}`}
                className="flex h-13 items-center gap-3 bg-paper px-6 font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                <Mail className="size-4" aria-hidden="true" />
                Write an email
              </a>
              <CopyEmail />
            </div>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.08}>
            <ul className="border-t border-paper/35">
              {links.map(({ label, href, download }) => (
                <li key={label} className="border-b border-paper/35">
                  <a
                    href={href}
                    download={download}
                    className="group flex min-h-16 items-center justify-between text-xl font-medium"
                  >
                    {label}
                    <ArrowUpRight
                      className={`size-5 transition-transform ${
                        download
                          ? 'rotate-135 group-hover:translate-y-1'
                          : 'group-hover:translate-x-1 group-hover:-translate-y-1'
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
