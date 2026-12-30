import { RefreshCw, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { SHEET, createJob, pack, search } from '../lib/guillotine'

const ATTEMPTS = 600
const FIRST_SEED = 7
const fills = ['#c72b3d', '#e4e2dc', '#b9b7b1', '#8c8b88']

/** Runs a small guillotine packer in the browser and animates parts to their new places. */
export function CuttingDemo() {
  const [seed, setSeed] = useState(FIRST_SEED)
  const [searched, setSearched] = useState(false)

  const parts = useMemo(() => createJob(seed), [seed])
  const first = useMemo(() => pack(parts), [parts])
  const layout = useMemo(
    () => (searched ? search(parts, ATTEMPTS, seed) : first),
    [searched, parts, first, seed],
  )

  const percent = (value: number) => `${(value * 100).toFixed(1)}%`
  const status = searched
    ? `Best of ${ATTEMPTS} orders: ${percent(layout.utilization)} of the sheet used, up from ${percent(first.utilization)}.`
    : `Parts placed in the order they arrived: ${percent(layout.utilization)} of the sheet used.`

  return (
    <div className="flex h-full flex-col border border-line bg-panel p-6 sm:p-8">
      <h4 className="font-display text-xl font-semibold">Fit the parts, waste less sheet</h4>
      <p className="mt-2 max-w-xl leading-relaxed text-mute">
        A small guillotine-cutting demo I wrote for this page, running live in your browser. It isn’t
        Spil Labs code, but it shows the kind of problem I work on.
      </p>

      <svg
        viewBox={`-6 -6 ${SHEET.width + 12} ${SHEET.height + 12}`}
        role="img"
        aria-label={`Cutting layout with ${layout.placements.length} of ${parts.length} parts placed`}
        className="mt-6 w-full"
      >
        <defs>
          <pattern id="offcut" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="60" height="60" fill="#0b0b0e" />
            <rect width="4" height="60" fill="#27272f" />
          </pattern>
        </defs>
        <rect width={SHEET.width} height={SHEET.height} fill="url(#offcut)" stroke="#a0a0aa" strokeWidth="5" />
        {layout.placements.map((part) => (
          <rect
            key={`${seed}-${part.id}`}
            className="part"
            x={part.x + 6}
            y={part.y + 6}
            width={part.width - 12}
            height={part.height - 12}
            fill={fills[part.id % fills.length]}
          />
        ))}
      </svg>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p aria-live="polite" className="max-w-xs text-sm leading-relaxed">
          {status}
        </p>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSearched(true)}
            disabled={searched}
            className="flex h-11 items-center gap-2 bg-crimson px-4 text-sm font-medium transition-colors hover:bg-paper hover:text-ink disabled:cursor-default disabled:bg-line disabled:text-mute"
          >
            <Search className="size-4" aria-hidden="true" />
            Search {ATTEMPTS} orders
          </button>
          <button
            type="button"
            onClick={() => {
              setSeed((current) => current + 1)
              setSearched(false)
            }}
            className="flex h-11 items-center gap-2 border border-line px-4 text-sm font-medium transition-colors hover:border-paper"
          >
            <RefreshCw className="size-4" aria-hidden="true" />
            New job
          </button>
        </div>
      </div>
    </div>
  )
}
