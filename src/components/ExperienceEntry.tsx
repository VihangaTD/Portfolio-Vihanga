import type { ReactNode } from 'react'
import type { Experience } from '../data/experience'
import { Reveal } from './Reveal'

interface ExperienceEntryProps {
  entry: Experience
  children?: ReactNode
}

export function ExperienceEntry({ entry, children }: ExperienceEntryProps) {
  return (
    <li className="grid gap-x-8 gap-y-8 border-t border-line py-12 last:pb-0 lg:grid-cols-12 lg:py-16">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <h3 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] leading-none font-semibold tracking-[-0.03em]">
            {entry.company}
          </h3>
          <ol className="mt-6 space-y-4">
            {entry.roles.map(({ title, dates }) => (
              <li key={title}>
                <p className="font-medium">{title}</p>
                <p className="mt-0.5 text-sm text-mute">{dates}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="lg:col-span-8">
        <Reveal>
          <p className="max-w-3xl text-xl leading-relaxed text-pretty lg:text-2xl lg:leading-snug">
            {entry.summary}
          </p>
          <dl className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {entry.outcomes.map(({ area, detail }) => (
              <div key={area}>
                <dt className="font-medium text-ember">{area}</dt>
                <dd className="mt-1.5 leading-relaxed text-paper/80">{detail}</dd>
              </div>
            ))}
          </dl>
          <ul aria-label={`Technologies used at ${entry.company}`} className="slash-list mt-10 text-sm text-mute">
            {entry.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      </div>
      {children}
    </li>
  )
}
