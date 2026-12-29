'use client'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { cx } from '@/lib/cx'
import { useMenuFocus } from '@/lib/useMenuFocus'
import { formatDateTime, STATUS } from './logic'
import { PartyAvatar } from './PartyAvatar'
import { RowActions } from './RowActions'
import type { Contract, ContractActions, ContractParty } from './types'

type Props = { contracts: Contract[] } & ContractActions

// Tighter columns on small desktops (1280px), Figma's widths from 1400px
const cell = 'px-4 @min-[1250px]:px-5'
const head = `${cell} text-left font-medium whitespace-nowrap`
const party = 'group/party flex h-[71px] w-full items-center gap-3 text-left outline-none focus-visible:shadow-focus'
const hint = 'shrink-0 opacity-0 transition-opacity group-hover/party:opacity-100 group-focus-visible/party:opacity-100 group-data-[state=open]/party:opacity-100'

const PartyName = ({ name }: { name: string }) => <span className="line-clamp-2 min-w-0 flex-1 break-words" title={name}>{name}</span>

/** Click for the two profiles of the same person */
function CandidateCell({ candidate, onOpenCandidate, onOpenApplicant }: { candidate: ContractParty } & Pick<ContractActions, 'onOpenCandidate' | 'onOpenApplicant'>) {
  const menuFocus = useMenuFocus()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={cx(party, cell)}>
        <PartyAvatar party={candidate} />
        <PartyName name={candidate.name} />
        <img src="/contracts-v3/chevron.svg" width={16} height={16} alt="" className={hint} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48 border border-gray-200 p-1.5 shadow-lg ring-0" {...menuFocus}>
        <DropdownMenuItem className="py-2.5 pl-2.5 text-gray-900" onSelect={() => onOpenCandidate?.(candidate.id)}>Candidate Profile</DropdownMenuItem>
        <DropdownMenuItem className="py-2.5 pl-2.5 text-gray-900" onSelect={() => onOpenApplicant?.(candidate.id)}>Applicant Profile</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function ContractTable({ contracts, onOpenCompany, onOpenCandidate, onOpenApplicant, ...rowActions }: Props) {
  return (
    <div className="@container shrink-0 overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full min-w-[1100px] table-fixed text-sm text-gray-600">
        <thead>
          <tr className="h-11 border-b border-gray-200 bg-gray-50 text-xs">
            <th className="w-20 pl-6 text-left font-medium">Number</th>
            <th className={head}>Company Name</th>
            <th className={cx(head, 'w-[220px] @min-[1250px]:w-[260px]')}>Candidate Name</th>
            <th className={cx(head, 'w-[200px] @min-[1250px]:w-[220px]')}>Contract Type</th>
            <th className={cx(head, 'w-[152px] @min-[1250px]:w-[180px]')}>Effective Date</th>
            <th className={cx(head, 'w-[164px] @min-[1250px]:w-[180px]')}>Status</th>
            <th className="w-[120px] text-center font-medium @min-[1250px]:w-[140px]">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {contracts.map((c) => (
            <tr key={c.id} className="h-[72px] transition-colors hover:bg-gray-50">
              <td className="truncate pl-6 font-medium text-gray-900" title={`${c.number}`}>{c.number}</td>
              <td className="p-0">
                <button type="button" className={cx(party, cell)} onClick={() => onOpenCompany?.(c.company.id)}>
                  <PartyAvatar party={c.company} />
                  <PartyName name={c.company.name} />
                  <img src="/contracts-v3/arrow-up-right.svg" width={16} height={16} alt="" className={hint} />
                </button>
              </td>
              <td className="p-0"><CandidateCell candidate={c.candidate} onOpenCandidate={onOpenCandidate} onOpenApplicant={onOpenApplicant} /></td>
              <td className={cell}><span className="line-clamp-2 break-words" title={c.type}>{c.type}</span></td>
              <td className={cx(cell, 'whitespace-nowrap')}>{formatDateTime(c.effectiveAt)}</td>
              <td className={cell}><span className={cx('inline-flex rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap', STATUS[c.status].badge)}>{STATUS[c.status].label}</span></td>
              <td className="relative px-3 @min-[1250px]:px-4"><RowActions contract={c} {...rowActions} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
