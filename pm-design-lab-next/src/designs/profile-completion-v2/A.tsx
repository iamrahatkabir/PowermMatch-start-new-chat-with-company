'use client'
// Profile Completion — version A: phone + desktop side by side; "Profile created" is a full page on both.
import { SideBySide } from './parts/SideBySide'

export default function VariantA() {
  return <SideBySide createdScreen="page" />
}
