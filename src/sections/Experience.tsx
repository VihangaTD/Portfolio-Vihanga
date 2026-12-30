import { Benchmark } from '../components/Benchmark'
import { CuttingDemo } from '../components/CuttingDemo'
import { ExperienceEntry } from '../components/ExperienceEntry'
import { Reveal } from '../components/Reveal'
import { experience } from '../data/experience'

export function Experience() {
  const [spilLabs, cloudyWare] = experience
  return (
    <section id="experience" aria-labelledby="experience-title" className="section-y border-t border-line">
      <div className="shell">
        <Reveal>
          <h2 id="experience-title" className="section-title mb-12 lg:mb-20">
            Experience
          </h2>
        </Reveal>
        <ol>
          <ExperienceEntry entry={spilLabs}>
            <Reveal className="lg:col-span-4">
              <Benchmark />
            </Reveal>
            <Reveal className="lg:col-span-8" delay={0.08}>
              <CuttingDemo />
            </Reveal>
          </ExperienceEntry>
          <ExperienceEntry entry={cloudyWare} />
        </ol>
      </div>
    </section>
  )
}
