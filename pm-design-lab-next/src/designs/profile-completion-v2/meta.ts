import type { DesignMeta } from '@/lab/types'

const meta: DesignMeta = {
  title: 'Profile Completion Final',
  created: '23.12.2026',
  question: 'Profile creation, phone and desktop side by side (Mobile View V2 + Web View V2)',
  variants: {
    A: 'Reward page',
    B: 'Reward pop-up',
  },
  // A is final (owner's choice). B is kept but not shown; remove this line to bring it back
  hidden: ['B'],
}

export default meta
