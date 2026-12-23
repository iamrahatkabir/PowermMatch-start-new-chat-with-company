// Replaces the whole input (tabs, text box, buttons) while the chat is blocked. No buttons here on purpose (owner):
// unblocking happens in the 3-dot menu at the top.
import { Ban } from 'lucide-react'

export function BlockedComposer() {
  return (
    <div role="status" className="flex flex-col items-center gap-1 rounded-2xl border border-gray-200 bg-gray-50 px-6 py-7 text-center">
      <p className="flex items-center gap-2 text-sm font-semibold text-gray-900"><Ban size={16} className="shrink-0 text-gray-500" />This chat is blocked</p>
      <p className="text-sm text-gray-600">You can’t send or receive messages here</p>
    </div>
  )
}

/** The same in the email and note Thread panels: one line instead of the reply box */
export function BlockedReply() {
  return <p className="rounded-2xl bg-gray-50 p-4 text-center text-sm text-gray-700">This chat is blocked</p>
}
