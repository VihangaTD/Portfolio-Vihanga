import type { ReactNode } from 'react'
import { Picture } from '../components/Picture'
import { Reveal } from '../components/Reveal'
import { site } from '../data/site'

const facts = [
  { term: 'Name', detail: site.fullName },
  { term: 'Based in', detail: site.location },
  { term: 'Role', detail: 'Associate Software Engineer, SPIL Labs' },
  { term: 'Degree', detail: 'BSc Engineering (Honours), University of Moratuwa' },
]

const strengths = [
  {
    title: 'Full-stack development',
    detail: 'Spring Boot, React and Next.js applications, from database design to interface.',
  },
  {
    title: 'Backend and architecture',
    detail: 'REST APIs, modular monoliths and microservices with clear boundaries between parts.',
  },
  {
    title: 'Performance and problem solving',
    detail: 'Better algorithms, memory use and parallel processing, checked against measured results.',
  },
  {
    title: 'Testing and quality',
    detail: 'Unit, integration, contract and browser tests as part of building, not after it.',
  },
]

function Bright({ children }: { children: ReactNode }) {
  return <em className="text-paper">{children}</em>
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y border-t border-line">
      <div className="shell grid gap-x-8 gap-y-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-8">
          <h2 id="about-title" className="sr-only">
            About
          </h2>
          <p className="font-display text-[clamp(1.75rem,3.7vw,3.4rem)] leading-[1.16] font-medium tracking-[-0.025em] text-mute">
            I’m a software engineer who turns{' '}
            <Bright>complex requirements into reliable, maintainable software</Bright>. I work across{' '}
            <Bright>backend services, databases, web and desktop applications</Bright>, and I care
            about <Bright>sound architecture, performance and testing</Bright>.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-4 lg:row-span-2" delay={0.1}>
          <div className="mx-auto max-w-sm border border-line bg-panel lg:mr-0">
            <Picture
              name="portrait/about"
              widths={[400, 640]}
              width={640}
              height={800}
              sizes="(min-width: 64rem) 24rem, 90vw"
              alt="Black and white portrait of Vihanga Tharuka outdoors"
              className="aspect-[5/5] w-full object-cover object-[50%_18%]"
            />
            <dl className="divide-y divide-line text-sm">
              {facts.map(({ term, detail }) => (
                <div key={term} className="grid grid-cols-[5.5rem_1fr] gap-3 px-5 py-3.5">
                  <dt className="text-mute">{term}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7 lg:self-end">
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {strengths.map(({ title, detail }) => (
              <li key={title} className="border-t border-line pt-4">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-1.5 leading-relaxed text-mute">{detail}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
