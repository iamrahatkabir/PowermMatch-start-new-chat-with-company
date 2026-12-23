import type { ComponentType } from 'react'
import type { Category } from './categories'

/** A design's meta.ts: gallery title, the question it explores, and a label per version letter. */
export type DesignMeta = {
  title: string
  question: string
  variants: Record<string, string>
  /** Version letters kept in the code but not shown: no toolbar button, and ?v=<letter> opens the default version. */
  hidden?: string[]
  /** Version that opens from the gallery (and without ?v=). Missing = the first one. */
  defaultVersion?: string
  /** Gallery position: lower comes first. Designs without it follow, A–Z by slug. */
  order?: number
  /** Gallery category (src/lab/categories.ts). Missing = the first category. */
  category?: Category
  /** Date the design was created (dd.mm.yyyy), shown next to its name in the gallery. Dated designs go on top of their section, newest first. */
  created?: string
  /** false = no version toolbar on the design page (single-version designs like Settings). */
  toolbar?: boolean
}

/** One entry of the generated registry (scripts/registry.mjs). */
export type DesignEntry = {
  slug: string
  meta: DesignMeta
  keys: string[]
  variants: Record<string, ComponentType>
}

/** A design as the lab uses it: meta fields + version letters + their components. */
export type Design = DesignMeta & {
  slug: string
  keys: string[]
  components: Record<string, ComponentType>
}
