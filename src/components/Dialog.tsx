import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react'

interface DialogProps {
  open: boolean
  onClose: () => void
  labelledBy?: string
  label?: string
  className?: string
  children: ReactNode
}

/**
 * Native modal dialog. The browser supplies the focus trap, Escape handling,
 * inert background and focus return to the control that opened it.
 */
export function Dialog({ open, onClose, labelledBy, label, className = '', children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  const closeOnBackdrop = (event: MouseEvent) => {
    if (event.target === ref.current) onClose()
  }

  return (
    // Escape is the keyboard equivalent of the backdrop click.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      aria-label={label}
      onClose={onClose}
      onClick={closeOnBackdrop}
      className={`sheet ${className}`}
    >
      {children}
    </dialog>
  )
}
