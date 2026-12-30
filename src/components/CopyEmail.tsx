import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'
import { site } from '../data/site'

type CopyState = 'idle' | 'copied' | 'failed'

export function CopyEmail() {
  const [state, setState] = useState<CopyState>('idle')

  useEffect(() => {
    if (state !== 'copied') return
    const timer = window.setTimeout(() => setState('idle'), 2500)
    return () => window.clearTimeout(timer)
  }, [state])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setState('copied')
    } catch {
      setState('failed')
    }
  }

  const Icon = state === 'copied' ? Check : Copy
  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="flex h-13 items-center gap-3 border border-paper/50 px-6 font-medium transition-colors hover:bg-paper hover:text-ink"
      >
        <Icon className="size-4" aria-hidden="true" />
        {state === 'copied' ? 'Email copied' : 'Copy email'}
      </button>
      <p role="status" className={state === 'failed' ? 'basis-full' : 'sr-only'}>
        {state === 'copied' && 'Email address copied to the clipboard.'}
        {state === 'failed' && 'Your browser blocked copying. Select the address above to copy it.'}
      </p>
    </>
  )
}
