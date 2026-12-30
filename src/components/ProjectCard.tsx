import { ArrowUpRight, Plus } from 'lucide-react'
import type { Project } from '../data/projects'
import { ProjectVisualFrame } from './ProjectVisualFrame'

export type CardLayout = 'wide' | 'wide-reversed' | 'half' | 'third'

const spans: Record<CardLayout, string> = {
  wide: 'lg:col-span-12',
  'wide-reversed': 'lg:col-span-12',
  half: 'lg:col-span-6',
  third: 'md:col-span-1 lg:col-span-4',
}

const imageSizes: Record<CardLayout, string> = {
  wide: '(min-width: 64rem) 60vw, 92vw',
  'wide-reversed': '(min-width: 64rem) 60vw, 92vw',
  half: '(min-width: 64rem) 46vw, 92vw',
  third: '(min-width: 64rem) 30vw, 92vw',
}

interface ProjectCardProps {
  project: Project
  layout: CardLayout
  onOpen: (project: Project) => void
}

export function cardSpan(layout: CardLayout) {
  return spans[layout]
}

export function ProjectCard({ project, layout, onOpen }: ProjectCardProps) {
  const wide = layout === 'wide' || layout === 'wide-reversed'
  // A wide card's text column is narrow, so long titles need a smaller size.
  const longTitle = project.title.length > 20
  const [visual] = project.visuals

  return (
    <article
      className={`group relative transition-transform duration-500 ease-out-expo hover:-translate-y-1 ${
        wide ? 'grid items-end gap-x-8 gap-y-6 lg:grid-cols-12' : 'flex h-full flex-col gap-6'
      }`}
    >
      <div className={wide ? `lg:col-span-8 ${layout === 'wide-reversed' ? 'lg:order-2' : ''}` : ''}>
        <ProjectVisualFrame visual={visual} sizes={imageSizes[layout]} zoom />
        {visual.note && <p className="mt-2.5 text-sm text-mute">{visual.note}</p>}
      </div>

      <div className={wide ? 'lg:col-span-4' : 'flex flex-1 flex-col'}>
        <p className="text-sm text-mute">
          {project.kind}, {project.year}
        </p>
        <h3
          className={`mt-2 leading-[1.04] font-semibold tracking-[-0.03em] ${
            wide && !longTitle
              ? 'text-[clamp(2.25rem,4.6vw,4.25rem)]'
              : 'text-[clamp(1.6rem,2.3vw,2.15rem)]'
          }`}
        >
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => onOpen(project)}
            className="text-left after:absolute after:inset-0 after:content-['']"
          >
            {project.title}
          </button>
        </h3>
        {project.status && (
          <p className="mt-3 inline-block border border-ember/50 px-2.5 py-1 text-sm text-ember">
            {project.status}
          </p>
        )}
        <p className={`mt-4 leading-relaxed text-paper/85 ${wide ? 'text-lg' : ''}`}>
          {project.summary}
        </p>
        <ul aria-label="Technologies" className="slash-list mt-4 text-sm text-mute">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className={`flex flex-wrap items-center gap-x-6 pt-4 ${wide ? '' : 'mt-auto'}`}>
          <span aria-hidden="true" className="flex h-11 items-center gap-2 font-medium">
            <Plus className="size-4 text-ember transition-transform duration-300 group-hover:rotate-90" />
            Project details
          </span>
          {project.links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              aria-label={`${project.title}: ${label}`}
              className="relative z-10 flex h-11 items-center gap-1.5 text-mute underline-offset-4 transition-colors hover:text-paper hover:underline"
            >
              {label.replace(' on GitHub', '')}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}
