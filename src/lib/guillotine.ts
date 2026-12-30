/**
 * A small guillotine packing heuristic for the demo in the Experience section.
 * Written for this site; it shares nothing with any employer's software.
 */
export interface Part {
  id: number
  width: number
  height: number
}

export interface Placement extends Part {
  x: number
  y: number
}

export interface Layout {
  placements: Placement[]
  utilization: number
}

interface FreeRect {
  x: number
  y: number
  width: number
  height: number
}

export const SHEET = { width: 3000, height: 1500 } as const

/** Mulberry32: deterministic, so the same seed always gives the same job. */
export function createRandom(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function createJob(seed: number): Part[] {
  const random = createRandom(seed)
  const side = (min: number, max: number) => Math.round((min + random() * (max - min)) / 50) * 50
  const parts: Part[] = []
  let area = 0
  while (area < SHEET.width * SHEET.height) {
    const part = { id: parts.length, width: side(300, 1000), height: side(250, 700) }
    parts.push(part)
    area += part.width * part.height
  }
  return parts
}

/** Places parts in the given order. Every split is a full edge-to-edge cut of its rectangle. */
export function pack(parts: Part[]): Layout {
  const free: FreeRect[] = [{ x: 0, y: 0, ...SHEET }]
  const placements: Placement[] = []
  let used = 0

  for (const part of parts) {
    let best: { index: number; width: number; height: number; score: number } | undefined
    free.forEach((rect, index) => {
      for (const [width, height] of [
        [part.width, part.height],
        [part.height, part.width],
      ]) {
        if (width > rect.width || height > rect.height) continue
        const score = Math.min(rect.width - width, rect.height - height)
        if (!best || score < best.score) best = { index, width, height, score }
      }
    })
    if (!best) continue

    const { width, height } = best
    const [rect] = free.splice(best.index, 1)
    placements.push({ id: part.id, x: rect.x, y: rect.y, width, height })
    used += width * height

    const right = rect.width - width
    const below = rect.height - height
    const cutAcross = right < below
    free.push(
      { x: rect.x + width, y: rect.y, width: right, height: cutAcross ? height : rect.height },
      { x: rect.x, y: rect.y + height, width: cutAcross ? rect.width : width, height: below },
    )
  }

  return { placements, utilization: used / (SHEET.width * SHEET.height) }
}

/** Tries many random orders and keeps the fullest sheet. Never worse than the original order. */
export function search(parts: Part[], attempts: number, seed: number): Layout {
  const random = createRandom(seed)
  let best = pack(parts)
  for (let attempt = 0; attempt < attempts; attempt++) {
    const order = [...parts]
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1))
      ;[order[i], order[j]] = [order[j], order[i]]
    }
    const layout = pack(order)
    if (layout.utilization > best.utilization) best = layout
  }
  return best
}
