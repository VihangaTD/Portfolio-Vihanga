// @vitest-environment node
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { benchmark } from './experience'
import { projectFilters, projects } from './projects'
import { site } from './site'

describe('content', () => {
  it('has unique project ids', () => {
    expect(new Set(projects.map(({ id }) => id)).size).toBe(projects.length)
  })

  it('links only to the owner’s GitHub, or explains why there is no source', () => {
    for (const project of projects) {
      if (project.links.length === 0) expect(project.sourceNote).toBeTruthy()
      for (const { href } of project.links) {
        expect(href).toMatch(/^https:\/\/github\.com\/VihangaTD\/[\w-]+$/)
      }
    }
  })

  it('does not link EventOS, which is private', () => {
    expect(projects.find(({ id }) => id === 'eventos')?.links).toEqual([])
  })

  it('has at least one project behind every filter', () => {
    for (const filter of projectFilters) {
      if (filter === 'All') continue
      expect(projects.some(({ categories }) => categories.includes(filter))).toBe(true)
    }
  })

  it('has every referenced screenshot in all sizes and formats', () => {
    const files = readdirSync('src/assets/projects')
    for (const visual of projects.flatMap(({ visuals }) => visuals)) {
      if (visual.type !== 'image') continue
      for (const suffix of ['720.avif', '720.webp', '1440.avif', '1440.webp']) {
        expect(files).toContain(`${visual.name}-${suffix}`)
      }
    }
  })

  it('ships the CV as a real PDF at the linked path', () => {
    const path = `public${site.cv}`
    expect(existsSync(path)).toBe(true)
    expect(readFileSync(path).subarray(0, 5).toString()).toBe('%PDF-')
  })

  it('states a reduction that matches the benchmark numbers', () => {
    const reduction = 1 - benchmark.afterSeconds / benchmark.beforeSeconds
    expect(Math.round(reduction * 100)).toBe(45)
  })
})
