'use client'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { cx } from '@/lib/cx'
import { JobMenu } from './JobMenu'
import { formatCreated, formatWage, STAGES, STATUS_PILL } from './logic'
import type { JobActions, JobRow } from './types'

type Props = {
  /** The rows loaded so far */
  jobs: JobRow[]
} & JobActions

// Tighter columns when the table is narrow (small desktop, or the menu pinned open)
const cell = 'px-2 @min-[1100px]:px-3 @min-[1250px]:px-4'
const head = cx(cell, 'text-left font-medium whitespace-nowrap')
const pill = 'inline-flex justify-center rounded-full border text-xs font-medium whitespace-nowrap'

/** How many candidates are in each step; hovering a number says which step it is */
function CandidateCounts({ candidates }: Pick<JobRow, 'candidates'>) {
  return (
    <div className="flex items-center gap-1">
      {STAGES.map(({ key, label, badge }) => (
        <Tooltip key={key}>
          <TooltipTrigger asChild>
            <span role="img" aria-label={`${label}: ${candidates[key]}`} className={cx(pill, 'min-w-7 px-1.5 py-0.5 tabular-nums', badge)}>{candidates[key] > 999 ? '999+' : candidates[key]}</span>
          </TooltipTrigger>
          <TooltipContent>{label}: {candidates[key].toLocaleString('en-US')}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}

function NameLink({ name, onClick }: { name: string; onClick: () => void }) {
  return (
    <Button variant="link" className="h-auto max-w-full min-w-0 justify-start gap-0 p-0 text-left font-medium whitespace-normal text-gray-900" title={name} onClick={onClick}>
      <span className="line-clamp-2 min-w-0 [overflow-wrap:anywhere]">{name}</span>
    </Button>
  )
}

export function JobTable({ jobs, ...actions }: Props) {
  return (
    <TooltipProvider>
      <div className="@container shrink-0 overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full min-w-[970px] table-fixed text-sm text-gray-600">
          <thead>
            <tr className="h-11 border-b border-gray-200 bg-gray-50 text-xs">
              <th className="pr-3 pl-6 text-left font-medium">Job Title</th>
              <th className={cx(head, 'w-[92px] @min-[1100px]:w-[124px] @min-[1250px]:w-[168px]')}>Location</th>
              <th className={cx(head, 'w-[132px] @min-[1100px]:w-[184px] @min-[1250px]:w-[232px]')}>Company</th>
              <th className={cx(head, 'w-[92px] @min-[1100px]:w-[104px] @min-[1250px]:w-[128px]')}>Hourly Wage</th>
              <th className={cx(head, 'w-[196px] @min-[1100px]:w-[204px] @min-[1250px]:w-[216px]')}>Candidates</th>
              <th className={cx(head, 'w-[102px] @min-[1100px]:w-[110px] @min-[1250px]:w-[128px]')}>Created</th>
              <th className={cx(head, 'w-[102px] @min-[1100px]:w-[112px] @min-[1250px]:w-[128px]')}>Status</th>
              <th className="w-14 pr-2 text-center font-medium @min-[1250px]:w-16">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {jobs.map((j) => (
              <tr key={j.id} className="h-[72px] transition-colors hover:bg-gray-50">
                <td className="pr-3 pl-6"><NameLink name={j.title} onClick={() => actions.onView?.(j.id)} /></td>
                <td className={cx(cell, 'truncate')} title={j.town}>{j.town || '-'}</td>
                <td className={cell}><NameLink name={j.company.name} onClick={() => actions.onOpenCompany?.(j.company.id)} /></td>
                <td className={cx(cell, 'whitespace-nowrap tabular-nums')}>{formatWage(j.wage)}</td>
                <td className={cell}><CandidateCounts candidates={j.candidates} /></td>
                <td className={cx(cell, 'whitespace-nowrap')}>{formatCreated(j.createdAt)}</td>
                <td className={cell}><span className={cx(pill, 'px-2 py-0.5', STATUS_PILL[j.status].badge)}>{STATUS_PILL[j.status].label}</span></td>
                <td className="pr-2 text-center"><JobMenu job={j} {...actions} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </TooltipProvider>
  )
}
