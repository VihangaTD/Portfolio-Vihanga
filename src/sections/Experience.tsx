import { ExperienceEntry } from '../components/ExperienceEntry'
import { Reveal } from '../components/Reveal'
import { experience } from '../data/experience'

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section-y border-t border-line">
      <div className="shell">
        <Reveal>
          <h2 id="experience-title" className="section-title mb-12 lg:mb-20">
            Experience
          </h2>
        </Reveal>
        <ol>
          {experience.map((entry) => (
            <ExperienceEntry key={entry.company} entry={entry} />
          ))}
        </ol>
      </div>
    </section>
  )
}
