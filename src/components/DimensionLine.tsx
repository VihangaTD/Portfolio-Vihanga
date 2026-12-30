/** A decorative CAD-style dimension line that spans its container. */
export function DimensionLine({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center ${className}`}>
      <span className="h-3 w-px bg-mute/60" />
      <span className="draw-x h-px flex-1 bg-mute/40" />
      <span className="h-3 w-px bg-mute/60" />
    </div>
  )
}
