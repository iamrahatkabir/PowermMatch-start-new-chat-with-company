// Chat / Email / SMS composer while the conversation isn't assigned to you:
// disabled box "Assign to yourself to join this conversation" + Assign to me. Notes don't need this.
import { PmButton } from '@/ds'

type Props = {
  onAssign: () => void
  /** Email: also shows the (disabled) subject line, so the box looks the same as after assigning */
  withSubject?: boolean
}

export function AssignToJoin({ onAssign, withSubject }: Props) {
  return (
    <div className="flex flex-col">
      {withSubject && (
        <input
          disabled
          placeholder="Subject"
          className="mx-4 mt-2 block w-[calc(100%-2rem)] cursor-not-allowed border-b border-gray-200 bg-transparent py-2.5 text-sm outline-none placeholder:text-gray-400"
        />
      )}
      <textarea
        disabled
        rows={withSubject ? 4 : 3}
        placeholder="Assign to yourself to join this conversation"
        className="block w-full cursor-not-allowed resize-none bg-transparent px-4 py-3 text-sm outline-none placeholder:text-gray-400"
      />
      <div className="flex px-3 pb-3">
        <PmButton size="sm" className="ml-auto" onClick={onAssign}>Assign to me</PmButton>
      </div>
    </div>
  )
}
