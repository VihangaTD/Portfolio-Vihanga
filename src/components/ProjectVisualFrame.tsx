import type { ComponentType } from 'react'
import type { DiagramId, ProjectVisual } from '../data/projects'
import { EventOsDiagram } from './diagrams/EventOsDiagram'
import { FractureDiagram } from './diagrams/FractureDiagram'
import { MicroservicesDiagram } from './diagrams/MicroservicesDiagram'
import { Picture } from './Picture'

const diagrams: Record<DiagramId, ComponentType> = {
  eventos: EventOsDiagram,
  microservices: MicroservicesDiagram,
  fracture: FractureDiagram,
}

interface ProjectVisualFrameProps {
  visual: ProjectVisual
  sizes: string
  /** Scales the visual slightly when an ancestor with the `group` class is hovered or focused. */
  zoom?: boolean
}

export function ProjectVisualFrame({ visual, sizes, zoom = false }: ProjectVisualFrameProps) {
  const motion = zoom
    ? 'transition-transform duration-700 ease-out-expo group-hover:scale-[1.035] group-focus-within:scale-[1.035]'
    : ''
  const Diagram = visual.type === 'diagram' ? diagrams[visual.id] : null

  return (
    <div className="aspect-[8/5] overflow-hidden border border-line bg-panel">
      {Diagram && (
        <div role="img" aria-label={visual.alt} className={`size-full ${motion}`}>
          <Diagram />
        </div>
      )}
      {visual.type === 'image' && (
        <Picture
          name={`projects/${visual.name}`}
          widths={[720, 1440]}
          width={1440}
          height={900}
          alt={visual.alt}
          sizes={sizes}
          className={`size-full object-cover object-top ${motion}`}
        />
      )}
    </div>
  )
}
