'use client'
// Lets a design put its own buttons in the lab toolbar (the global navigation bar).
// DesignPage provides the slot; a design renders <ToolbarActions>…</ToolbarActions> anywhere in its tree.
import { createContext, useContext, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

export const ToolbarSlotContext = createContext<HTMLElement | null>(null)

export function ToolbarActions({ children }: { children: ReactNode }) {
  const slot = useContext(ToolbarSlotContext)
  return slot ? createPortal(children, slot) : null
}

/** Button style that matches the toolbar */
export const TOOLBAR_BUTTON = 'whitespace-nowrap rounded-lg px-3 py-1.5 font-semibold text-gray-300 hover:bg-gray-800 hover:text-white'
