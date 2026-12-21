// Gallery categories, in the order they show on the home page.
// A design picks one with `category` in its meta.ts; designs without it go in the first one.
export const CATEGORIES = ['PowerMatch Platform', 'PowerMatch External Recruiters Website'] as const

export type Category = (typeof CATEGORIES)[number]

export const DEFAULT_CATEGORY: Category = CATEGORIES[0]

// When each category was first created (dd.mm.yyyy), shown next to its name in the gallery. Add one for every new category.
export const CATEGORY_CREATED: Partial<Record<Category, string>> = {
  'PowerMatch Platform': '03.11.2026',
  'PowerMatch External Recruiters Website': '11.12.2026',
}
