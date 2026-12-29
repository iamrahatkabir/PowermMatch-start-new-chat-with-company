'use client'
import { createContext, useContext } from 'react'

// Opens the page of a navigation bar item (key from pmNav.ts). The app around the pages provides it;
// without a provider the menu does nothing on its own.
export type OpenPage = (key: string) => void

export const PmNavContext = createContext<OpenPage>(() => {})
export const useOpenPage = (): OpenPage => useContext(PmNavContext)
