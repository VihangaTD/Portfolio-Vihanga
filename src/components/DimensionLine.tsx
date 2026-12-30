interface DimensionLineProps {
  /** Rendered width in CSS pixels, measured live. */
  length: number | undefined
  className?: string
}

/** A CAD-style dimension line. Decorative, but the number it shows is the real rendered size. */
export function DimensionLine({ length, className = '' }: DimensionLineProps) {
  return (
    <div aria-hidden="true" className={`flex items-center font-mono text-xs text-mute ${className}`}>
      <span className="h-3 w-px bg-mute/60" />
      <span className="draw-x h-px flex-1 origin-right bg-mute/40" />
      <span className="px-3 tabular-nums">{length ? `${length} px` : '\u00a0'}</span>
      <span className="draw-x h-px flex-1 origin-left bg-mute/40" />
      <span className="h-3 w-px bg-mute/60" />
    </div>
  )
}
