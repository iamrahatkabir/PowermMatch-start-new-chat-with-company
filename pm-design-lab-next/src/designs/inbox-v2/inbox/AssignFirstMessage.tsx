// Shown instead of the reply box in the email Thread panel while the chat isn't assigned to you.
// Only one line of text on purpose (owner): assigning happens in the main input field.
export function AssignFirstMessage() {
  return <p className="rounded-2xl bg-gray-50 p-4 text-center text-sm text-gray-700">Assign this chat to yourself to reply</p>
}
