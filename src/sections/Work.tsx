import { ArrowUpRight } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useCallback, useState } from 'react'
import { GitHubIcon } from '../components/BrandIcons'
import { ProjectCard, cardSpan, type CardLayout } from '../components/ProjectCard'
import { ProjectDialog } from '../components/ProjectDialog'
import { Reveal } from '../components/Reveal'
import { projectFilters, projects, type Project, type ProjectFilter } from '../data/projects'
import { site } from '../data/site'

/** Composition of the unfiltered grid, in the same order as the project data. */
const editorialLayout: CardLayout[] = [
  'wide',
  'wide-reversed',
  'half',
  'half',
  'third',
  'third',
  'third',
]

function layoutFor(filter: ProjectFilter, index: number, count: number): CardLayout {
  if (filter === 'All') return editorialLayout[index] ?? 'half'
  return count === 1 ? 'wide' : 'half'
}

export function Work() {
  const [filter, setFilter] = useState<ProjectFilter>('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const closeDialog = useCallback(() => setSelected(null), [])

  const visible =
    filter === 'All' ? projects : projects.filter(({ categories }) => categories.includes(filter))

  return (
    <section id="work" aria-labelledby="work-title" className="section-y border-t border-line">
      <div className="shell">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-8 lg:mb-20">
          <h2 id="work-title" className="section-title">
            Selected work
          </h2>
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {projectFilters.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={filter === option}
                onClick={() => setFilter(option)}
                className="h-11 border border-line px-4 text-sm font-medium transition-colors hover:border-paper aria-pressed:border-paper aria-pressed:bg-paper aria-pressed:text-ink"
              >
                {option}
              </button>
            ))}
          </div>
          <p role="status" className="sr-only">
            {visible.length} {visible.length === 1 ? 'project' : 'projects'} shown
          </p>
        </Reveal>

        <ul className="grid gap-x-8 gap-y-20 md:grid-cols-2 lg:grid-cols-12 lg:gap-y-28">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, index) => {
              const layout = layoutFor(filter, index, visible.length)
              return (
                <m.li
                  key={project.id}
                  layout="position"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={`${layout === 'third' ? '' : 'md:col-span-2'} ${cardSpan(layout)}`}
                >
                  <ProjectCard project={project} layout={layout} onOpen={setSelected} />
                </m.li>
              )
            })}
          </AnimatePresence>
        </ul>

        <a
          href={site.repositories}
          className="group mt-20 flex min-h-20 items-center justify-between gap-4 border-y border-line text-xl font-medium transition-colors hover:text-ember lg:mt-28"
        >
          <span className="flex items-center gap-4">
            <GitHubIcon className="size-6" />
            View all GitHub repositories
          </span>
          <ArrowUpRight
            className="size-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            aria-hidden="true"
          />
        </a>
      </div>

      <ProjectDialog project={selected} onClose={closeDialog} />
    </section>
  )
}
