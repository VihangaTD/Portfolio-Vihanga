import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { App } from './App'
import { navigation, site } from './data/site'

describe('App', () => {
  it('points every navigation link at a section that exists', () => {
    const { container } = render(<App />)
    const nav = screen.getByRole('navigation', { name: 'Main' })
    for (const { id, label } of navigation) {
      expect(within(nav).getByRole('link', { name: label })).toHaveAttribute('href', `#${id}`)
      expect(container.querySelector(`section#${id}`)).toBeInTheDocument()
    }
  })

  it('opens the mobile menu and closes it when a link is chosen', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    const menu = screen.getByRole('dialog', { name: 'Menu' })
    await user.click(within(menu).getByRole('link', { name: 'Work' }))
    expect(screen.queryByRole('dialog', { name: 'Menu' })).not.toBeInTheDocument()
  })

  it('shows project details in a labelled dialog and closes it', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'EventOS' }))
    const dialog = screen.getByRole('dialog', { name: 'EventOS' })
    expect(within(dialog).getByText(/row-level security and role-based/i)).toBeInTheDocument()
    expect(within(dialog).getByText(/source is private/i)).toBeInTheDocument()
    await user.click(within(dialog).getByRole('button', { name: 'Close project details' }))
    expect(screen.queryByRole('dialog', { name: 'EventOS' })).not.toBeInTheDocument()
  })

  it('filters projects', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Desktop' }))
    expect(screen.getByText('1 project shown')).toBeInTheDocument()
    await waitFor(() =>
      expect(screen.queryByRole('button', { name: 'EventOS' })).not.toBeInTheDocument(),
    )
    expect(screen.getByRole('button', { name: 'CAD Shape Designer' })).toBeInTheDocument()
  })

  it('offers the CV as a download everywhere it is linked', () => {
    render(<App />)
    const links = screen.getAllByRole('link', { name: 'Download CV' })
    expect(links).toHaveLength(3)
    for (const link of links) {
      expect(link).toHaveAttribute('href', site.cv)
      expect(link).toHaveAttribute('download')
    }
  })

  it('copies the email address and has a mailto link', async () => {
    const user = userEvent.setup()
    render(<App />)
    expect(screen.getByRole('link', { name: 'Write an email' })).toHaveAttribute(
      'href',
      `mailto:${site.email}`,
    )
    await user.click(screen.getByRole('button', { name: 'Copy email' }))
    expect(await navigator.clipboard.readText()).toBe(site.email)
    expect(screen.getByText('Email address copied to the clipboard.')).toBeInTheDocument()
  })

  it('says so when the browser blocks copying', async () => {
    const user = userEvent.setup()
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValueOnce(new Error('denied'))
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Copy email' }))
    expect(screen.getByText(/browser blocked copying/i)).toBeInTheDocument()
  })

  it('improves the cutting layout when the search runs', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /Search 600 orders/ }))
    expect(screen.getByText(/Best of 600 orders/)).toBeInTheDocument()
  })
})
