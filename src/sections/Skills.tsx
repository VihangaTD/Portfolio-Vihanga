import { AppWindow, Code2, Database, Ruler, Server, type LucideIcon } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { skills, type SkillGroup } from '../data/skills'

/** Staggered layout on a 12-column grid. One group is filled to anchor the composition. */
const presentation: Record<SkillGroup['id'], { icon: LucideIcon; className: string }> = {
  languages: { icon: Code2, className: 'bg-paper text-ink lg:col-span-7' },
  backend: { icon: Server, className: 'border border-line lg:col-span-5' },
  data: { icon: Database, className: 'border border-line lg:col-span-5' },
  frontend: { icon: AppWindow, className: 'border border-line lg:col-span-7' },
  engineering: { icon: Ruler, className: 'border border-line bg-panel lg:col-span-12' },
}
const order: SkillGroup['id'][] = ['languages', 'backend', 'data', 'frontend', 'engineering']

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section-y border-t border-line">
      <div className="shell">
        <Reveal>
          <h2 id="skills-title" className="section-title mb-12 text-right lg:mb-20">
            Technical expertise
          </h2>
        </Reveal>
        <div className="grid gap-4 lg:grid-cols-12">
          {order.map((id, index) => {
            const group = skills.find((candidate) => candidate.id === id)!
            const { icon: Icon, className } = presentation[id]
            const filled = id === 'languages'
            return (
              <Reveal key={id} delay={(index % 2) * 0.08} className={`p-6 sm:p-9 ${className}`}>
                <h3 className="flex items-center justify-between gap-4 text-lg font-semibold">
                  {group.title}
                  <Icon className="size-5 opacity-70" strokeWidth={1.75} aria-hidden="true" />
                </h3>
                <ul
                  className={`slash-list mt-10 font-mono ${
                    filled
                      ? 'text-[clamp(1.25rem,2.3vw,2.1rem)] font-medium tracking-tight'
                      : 'text-base text-paper/90 lg:text-lg'
                  }`}
                >
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
