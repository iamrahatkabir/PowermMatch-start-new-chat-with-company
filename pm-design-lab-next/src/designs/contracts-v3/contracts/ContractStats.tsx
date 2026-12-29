import { countByStatus, STATUS } from './logic'
import type { Contract, ContractStatus } from './types'

const TILES: { status: ContractStatus; icon: string; tile: string }[] = [
  { status: 'signed', icon: 'note', tile: 'bg-success-50' },
  { status: 'not-signed', icon: 'clock', tile: 'bg-warning-50' },
  { status: 'missing-details', icon: 'edit-stat', tile: 'bg-error-50' },
  { status: 'withdrawn', icon: 'danger', tile: 'bg-[#f4f3ff]' },
]

export function ContractStats({ contracts }: { contracts: Contract[] }) {
  return (
    <dl className="flex gap-6 border-y border-gray-200 py-4">
      {TILES.map(({ status, icon, tile }, i) => (
        <div key={status} className={`flex min-w-0 flex-1 items-center gap-3 ${i ? 'border-l border-gray-200 pl-6' : ''}`}>
          <span className={`flex size-14 shrink-0 items-center justify-center rounded-xl ${tile}`}><img src={`/contracts-v3/${icon}.svg`} width={28} height={28} alt="" /></span>
          <div className="flex min-w-0 flex-col-reverse">
            <dt className="text-xs text-gray-800">{STATUS[status].label}</dt>
            <dd className="truncate text-2xl font-medium text-gray-900">{countByStatus(contracts, status).toLocaleString('en-US')}</dd>
          </div>
        </div>
      ))}
    </dl>
  )
}
