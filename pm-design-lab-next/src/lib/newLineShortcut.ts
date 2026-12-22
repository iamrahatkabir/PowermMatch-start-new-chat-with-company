import type { KeyboardEvent } from 'react'

/**
 * Cmd+Enter / Ctrl+Enter adds a new line at the cursor (browsers do nothing with it by default).
 * Call first in a textarea's onKeyDown; returns true when it handled the key.
 */
export function newLineShortcut(e: KeyboardEvent<HTMLTextAreaElement>): boolean {
  if (e.key !== 'Enter' || !(e.metaKey || e.ctrlKey)) return false
  e.preventDefault()
  const el = e.currentTarget
  // execCommand keeps undo working and fires onChange; fallback for browsers without it
  if (!document.execCommand('insertText', false, '\n')) {
    el.setRangeText('\n', el.selectionStart, el.selectionEnd, 'end')
    el.dispatchEvent(new Event('input', { bubbles: true }))
  }
  return true
}
