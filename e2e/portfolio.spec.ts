import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const widths = [360, 768, 1024, 1440]

async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.8
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' })
      await new Promise((resolve) => setTimeout(resolve, 40))
    }
  })
}

for (const width of widths) {
  test(`${width}px: no overflow, broken images or console errors`, async ({ page }) => {
    const errors: string[] = []
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
    page.on('pageerror', (error) => errors.push(error.message))

    await page.setViewportSize({ width, height: 850 })
    await page.goto('/')
    await scrollThrough(page)

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(overflow).toBeLessThanOrEqual(0)

    const images = page.locator('main img')
    for (let index = 0; index < (await images.count()); index++) {
      await expect
        .poll(() => images.nth(index).evaluate((img: HTMLImageElement) => img.naturalWidth))
        .toBeGreaterThan(0)
    }
    expect(errors).toEqual([])
  })
}

for (const [width, height] of [[1366, 680], [1440, 900], [1920, 1080], [844, 390], [360, 780]]) {
  test(`hero word fills its measure and clears the role line at ${width}x${height}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.setViewportSize({ width, height })
    await page.goto('/')
    await page.waitForFunction(() => document.fonts.check('20px "League Gothic"'))
    const hero = await page.evaluate(() => {
      const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect()
      const letters = [...document.querySelectorAll('.poster-letter')].map((el) => el.getBoundingClientRect())
      return {
        measure: box('.poster').right,
        right: Math.max(...letters.map((letter) => letter.right)),
        wordBottom: box('.poster-word').bottom,
        roleTop: box('#hero-title + p').top,
      }
    })
    expect(Math.abs(hero.right - hero.measure)).toBeLessThan(hero.measure * 0.03)
    if (width > 800) expect(hero.roleTop).toBeGreaterThan(hero.wordBottom)
  })
}

test('no project title overflows its column under any filter', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 850 })
  await page.goto('/')
  for (const filter of ['Web', 'Desktop', 'Backend', 'Research', 'All']) {
    await page.getByRole('button', { name: filter, exact: true }).click()
    await expect(page.getByRole('button', { name: filter, exact: true })).toHaveAttribute('aria-pressed', 'true')
    const clipped = await page
      .locator('#work h3')
      .evaluateAll((titles) => titles.filter((el) => el.scrollWidth > el.clientWidth + 1).map((el) => el.textContent))
    expect(clipped).toEqual([])
  }
})

test('has no detectable WCAG A or AA violations, including dialogs', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const scan = () =>
    new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
  expect((await scan()).violations).toEqual([])

  await page.getByRole('button', { name: 'VVRUE', exact: true }).click()
  await expect(page.getByRole('dialog', { name: 'VVRUE' })).toBeVisible()
  expect((await scan()).violations).toEqual([])
})

test('project dialog works from the keyboard and returns focus', async ({ page }) => {
  await page.goto('/')
  const trigger = page.getByRole('button', { name: 'VVRUE', exact: true })
  await trigger.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'VVRUE' })
  await expect(dialog).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test('mobile menu opens, navigates and closes', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Open menu' }).click()
  const menu = page.getByRole('dialog', { name: 'Menu' })
  await expect(menu).toBeVisible()
  await menu.getByRole('link', { name: 'Skills' }).click()
  await expect(menu).toBeHidden()
  await expect(page.getByRole('heading', { name: 'Technical expertise' })).toBeInViewport()
})

test('marks the current section in the navigation', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Main' })
  await nav.getByRole('link', { name: 'Work' }).click()
  await expect(nav.getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'location')
})

test('shows all content in place when motion is reduced', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  const hidden = await page
    .locator('[data-reveal]')
    .evaluateAll((elements) => elements.filter((el) => getComputedStyle(el).opacity !== '1').length)
  expect(hidden).toBe(0)
})

test('the CV downloads', async ({ page }) => {
  await page.goto('/')
  const download = page.waitForEvent('download')
  await page.locator('#top').getByRole('link', { name: 'Download CV' }).click()
  expect((await download).suggestedFilename()).toBe('Vihanga-Tharuka-CV.pdf')
})
