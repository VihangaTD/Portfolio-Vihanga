import { m, useReducedMotion } from 'motion/react'
import { benchmark } from '../data/experience'

const rows = [
  { label: 'Before', seconds: benchmark.beforeSeconds, bar: 'bg-mute/50' },
  { label: 'After', seconds: benchmark.afterSeconds, bar: 'bg-crimson' },
]

export function Benchmark() {
  const reduced = useReducedMotion()
  return (
    <figure className="flex h-full flex-col justify-between gap-10 border border-line bg-panel p-6 sm:p-8">
      <figcaption>
        <p className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-none font-semibold tracking-[-0.035em]">
          {benchmark.reduction}
        </p>
        <p className="mt-3 max-w-xs leading-relaxed text-mute">
          less solve time on one documented benchmark job, with layout quality preserved, through
          better memory allocation and parallel processing. Other jobs will differ.
        </p>
      </figcaption>
      <ul className="space-y-5">
        {rows.map(({ label, seconds, bar }) => (
          <li key={label}>
            <div className="flex justify-between text-sm">
              <span className="text-mute">{label}</span>
              <span className="font-mono tabular-nums">{seconds} s</span>
            </div>
            <div aria-hidden="true" className="mt-2 h-2.5">
              <m.div
                className={`h-full origin-left rounded-r-sm ${bar}`}
                style={{ width: `${(seconds / benchmark.beforeSeconds) * 100}%` }}
                initial={reduced ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </li>
        ))}
      </ul>
    </figure>
  )
}
