import { useRef } from 'react'

/**
 * Spread on a DropdownMenuContent: after closing with the mouse (item or click outside) the button does not get focus
 * back, so no focus ring stays on it. After closing with the keyboard it does, so keyboard users keep their place.
 */
export function useMenuFocus() {
  const keyboard = useRef(false)
  return {
    onKeyDownCapture: () => { keyboard.current = true },
    onPointerDownCapture: () => { keyboard.current = false },
    onPointerDownOutside: () => { keyboard.current = false },
    onCloseAutoFocus: (e: Event) => {
      if (!keyboard.current) e.preventDefault()
      keyboard.current = false
    },
  }
}
