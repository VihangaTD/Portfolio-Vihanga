import { Award, FileBadge, GraduationCap } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { credentials } from '../data/education'

const icons = { degree: GraduationCap, certificate: FileBadge, award: Award }

export function Education() {
  return (
    <section aria-labelledby="education-title" className="section-y border-t border-line">
      <div className="shell grid gap-x-8 gap-y-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h2
            id="education-title"
            className="text-[clamp(2.25rem,4.2vw,3.9rem)] leading-none font-semibold tracking-[-0.035em]"
          >
            Education and recognition
          </h2>
        </Reveal>
        <Reveal className="lg:col-span-7" delay={0.08}>
          <ul>
            {credentials.map(({ kind, title, issuer, date, detail }) => {
              const Icon = icons[kind]
              return (
                <li
                  key={title}
                  className="grid grid-cols-[2rem_1fr] gap-x-4 border-t border-line py-7 sm:grid-cols-[2rem_1fr_auto]"
                >
                  <Icon className="mt-0.5 size-6 text-ember" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <h3 className="text-xl font-semibold">{title}</h3>
                    <p className="mt-1 text-mute">{issuer}</p>
                    {detail && <p className="mt-3 max-w-lg leading-relaxed text-paper/80">{detail}</p>}
                  </div>
                  <p className="mt-2 text-mute max-sm:col-start-2 sm:mt-0.5">{date}</p>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
