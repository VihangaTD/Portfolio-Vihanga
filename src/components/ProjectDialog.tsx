import { X } from 'lucide-react'
import { useState } from 'react'
import type { Project } from '../data/projects'
import { GitHubIcon } from './BrandIcons'
import { Dialog } from './Dialog'
import { ProjectVisualFrame } from './ProjectVisualFrame'

interface ProjectDialogProps {
  project: Project | null
  onClose: () => void
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  // Keep the last project mounted so its content stays visible while the dialog closes.
  const [shown, setShown] = useState(project)
  if (project && project !== shown) setShown(project)

  return (
    <Dialog
      open={project !== null}
      onClose={onClose}
      labelledBy="project-dialog-title"
      className="m-auto max-h-[92dvh] w-[min(70rem,100vw-1.5rem)] max-w-none overflow-y-auto overscroll-contain border border-line bg-panel text-paper"
    >
      {shown && (
        <div key={shown.id}>
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-panel px-5 py-3 sm:px-10">
            <p className="text-sm text-mute">
              {shown.kind}, {shown.year}
            </p>
            <button
              type="button"
              aria-label="Close project details"
              onClick={onClose}
              className="grid size-11 shrink-0 place-items-center border border-line transition-colors hover:border-paper"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="px-5 py-8 sm:px-10 sm:py-12">
            <h2
              id="project-dialog-title"
              className="max-w-3xl text-[clamp(2rem,4.6vw,3.75rem)] leading-[1.02] font-semibold tracking-[-0.035em]"
            >
              {shown.title}
            </h2>
            {shown.status && (
              <p className="mt-4 inline-block border border-ember/50 px-2.5 py-1 text-sm text-ember">
                {shown.status}
              </p>
            )}

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {shown.visuals.map((visual, index) => (
                <figure key={visual.alt} className={index === 0 ? 'sm:col-span-2' : ''}>
                  <ProjectVisualFrame visual={visual} sizes="(min-width: 64rem) 62rem, 92vw" />
                  {visual.note && (
                    <figcaption className="mt-2.5 text-sm text-mute">{visual.note}</figcaption>
                  )}
                </figure>
              ))}
            </div>

            <div className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-[1.6fr_1fr]">
              <div>
                <h3 className="text-xl font-semibold">The problem</h3>
                <p className="mt-3 leading-relaxed text-paper/85">{shown.problem}</p>
                <h3 className="mt-9 text-xl font-semibold">What I built</h3>
                <ul className="mt-3 list-disc space-y-2.5 pl-5 leading-relaxed text-paper/85 marker:text-ember">
                  {shown.built.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-8">
                <div>
                  <h3 className="font-semibold">My role</h3>
                  <p className="mt-2 leading-relaxed text-mute">{shown.role}</p>
                </div>
                <div>
                  <h3 className="font-semibold">Stack</h3>
                  <ul className="slash-list mt-2 text-mute">
                    {shown.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold">Source</h3>
                  {shown.sourceNote && (
                    <p className="mt-2 leading-relaxed text-mute">{shown.sourceNote}</p>
                  )}
                  <ul className="mt-2">
                    {shown.links.map(({ label, href }) => (
                      <li key={href}>
                        <a
                          href={href}
                          className="inline-flex min-h-11 items-center gap-2.5 underline decoration-mute/60 underline-offset-4 hover:decoration-paper"
                        >
                          <GitHubIcon className="size-4" />
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Dialog>
  )
}
