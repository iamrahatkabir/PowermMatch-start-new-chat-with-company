// Gallery categories, in the order they show on the home page.
// A design picks one with `category` in its meta.ts; designs without it go in the first one.
export const CATEGORIES = ['PowerMatch Platform', 'PowerMatch External Recruiters Website'] as const

export type Category = (typeof CATEGORIES)[number]

export const DEFAULT_CATEGORY: Category = CATEGORIES[0]
