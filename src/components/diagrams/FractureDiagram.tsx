import { Canvas, colors } from './primitives'

const SPACING = 26
const COLUMNS = 33
const ROWS = 21

/** Height of the crack line at a given column, or null past its tip. */
function crackAt(column: number): number | null {
  if (column > 19) return null
  return 10.5 + Math.sin(column * 0.55) * 0.9 + Math.sin(column * 1.7) * 0.35
}

/** Opens the lattice around the crack, widest at the free edge. */
function position(column: number, row: number): [number, number] {
  const opening = Math.max(0, 19 - column) * 1.5
  const crack = crackAt(Math.min(column, 19)) ?? 10.5
  const distance = row - crack
  const falloff = Math.exp(-Math.abs(distance) / 5)
  return [
    -16 + column * SPACING,
    -10 + row * SPACING + Math.sign(distance) * opening * falloff,
  ]
}

function buildLattice() {
  const intact: string[] = []
  const strained: string[] = []
  const points: { x: number; y: number; near: boolean }[] = []

  for (let row = 0; row < ROWS; row++) {
    for (let column = 0; column < COLUMNS; column++) {
      const [x, y] = position(column, row)
      const crack = crackAt(column)
      points.push({ x, y, near: crack !== null && Math.abs(row - crack) < 1.1 })

      for (const [dc, dr] of [[1, 0], [0, 1], [1, 1], [-1, 1]]) {
        const c = column + dc
        const r = row + dr
        if (c < 0 || c >= COLUMNS || r >= ROWS) continue
        const other = crackAt(c)
        const crosses =
          crack !== null && other !== null && (row - crack) * (r - other) < 0
        if (crosses) continue
        const [x2, y2] = position(c, r)
        const tip = Math.hypot(column - 20, row - 10.5)
        ;(tip < 3.6 ? strained : intact).push(
          `M${x.toFixed(1)} ${y.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`,
        )
      }
    }
  }
  return { intact: intact.join(''), strained: strained.join(''), points }
}

const lattice = buildLattice()

export function FractureDiagram() {
  return (
    <Canvas>
      <path d={lattice.intact} stroke={colors.mute} strokeOpacity="0.32" strokeWidth="1" />
      <path d={lattice.strained} stroke={colors.crimson} strokeWidth="2" />
      {lattice.points.map(({ x, y, near }) => (
        <circle
          key={`${x}-${y}`}
          cx={x.toFixed(1)}
          cy={y.toFixed(1)}
          r={near ? 4 : 2.4}
          fill={near ? colors.crimson : colors.paper}
          fillOpacity={near ? 1 : 0.75}
        />
      ))}
    </Canvas>
  )
}
