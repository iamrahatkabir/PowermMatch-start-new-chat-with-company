import { Bell, ChevronDown } from 'lucide-react'
import { PmAvatar } from './PmAvatar'

// Top header: notifications and the user. The logo is in the navigation bar, so it only shows here on
// small screens, where the navigation bar is hidden.
export function PmAppHeader() {
  return (
    <header className="flex h-16 shrink-0 items-center border-b border-gray-200 bg-white px-6">
      <img src="/brand/logo-mark.svg" alt="powermatch" className="h-5 w-auto lg:hidden" />
      <div className="ml-auto flex items-center gap-5">
        <button type="button" className="text-gray-600 hover:text-gray-900" title="Notifications"><Bell size={20} /></button>
        <button type="button" className="flex items-center gap-2.5 text-sm text-gray-900">
          <PmAvatar name="Las Sabir" src="https://randomuser.me/api/portraits/men/75.jpg" size={32} />
          <span className="hidden sm:inline">Las Sabir</span>
          <ChevronDown size={16} className="text-gray-500" />
        </button>
      </div>
    </header>
  )
}
