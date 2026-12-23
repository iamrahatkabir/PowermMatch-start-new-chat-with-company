import type { DesignMeta } from '@/lab/types'

const meta: DesignMeta = {
  title: 'Profile Completion Final',
  created: '23.12.2026',
  question: 'Profile creation, phone and desktop side by side (Mobile View V2 + Web View V2)',
  variants: {
    A: 'Reward page',
    B: 'Reward pop-up',
  },
  // A is kept but not shown (owner chose B); remove this line to bring it back
  hidden: ['A'],
}

export default meta
