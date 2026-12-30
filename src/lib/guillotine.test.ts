// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { SHEET, createJob, pack, search, type Layout } from './guillotine'

const seeds = Array.from({ length: 40 }, (_, index) => index + 1)

function expectValid({ placements }: Layout) {
  for (const a of placements) {
    expect(a.x).toBeGreaterThanOrEqual(0)
    expect(a.y).toBeGreaterThanOrEqual(0)
    expect(a.x + a.width).toBeLessThanOrEqual(SHEET.width)
    expect(a.y + a.height).toBeLessThanOrEqual(SHEET.height)
    for (const b of placements) {
      if (a.id >= b.id) continue
      const apart =
        a.x + a.width <= b.x ||
        b.x + b.width <= a.x ||
        a.y + a.height <= b.y ||
        b.y + b.height <= a.y
      expect(apart, `parts ${a.id} and ${b.id} overlap`).toBe(true)
    }
  }
}

describe('guillotine packing', () => {
  it.each(seeds)('keeps parts inside the sheet without overlap (seed %i)', (seed) => {
    const parts = createJob(seed)
    expectValid(pack(parts))
    expectValid(search(parts, 50, seed))
  })

  it('never does worse than the original order', () => {
    for (const seed of seeds) {
      const parts = createJob(seed)
      expect(search(parts, 50, seed).utilization).toBeGreaterThanOrEqual(pack(parts).utilization)
    }
  })

  it('reports utilization from the placed area', () => {
    const { placements, utilization } = pack(createJob(3))
    const area = placements.reduce((sum, part) => sum + part.width * part.height, 0)
    expect(utilization).toBeCloseTo(area / (SHEET.width * SHEET.height))
  })

  it('gives the same job for the same seed', () => {
    expect(createJob(12)).toEqual(createJob(12))
  })
})
