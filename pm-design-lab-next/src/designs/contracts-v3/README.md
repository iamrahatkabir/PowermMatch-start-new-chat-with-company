# Contracts v3

Internal contract list (desktop only), built 29.12.2026 from the owner's Figma "Contracts" (node 9339:25675). One version. The header and menu are the lab's own, as in Invoice v2.

## Files
- `contracts/ContractsPage.tsx`: the page. Props: `contracts`, `recruiters`, `defaultRecruiterId`, `onAddContract` and the row callbacks (`ContractActions` in `types.ts`).
- `contracts/RecruiterFilter.tsx`, `ContractStats.tsx`, `ContractFilters.tsx` (wraps the shared `PmFilterBar` + `PmSortMenu`), `ContractTable.tsx`, `RowActions.tsx`, `PartyAvatar.tsx`.
- `contracts/types.ts`: data shapes. `contracts/logic.ts`: filter, sort, counts, formats.
- `parts/ContractsPreview.tsx`: prototype only. Mock: `src/mock/contracts-v3.ts`; icons and photos from Figma: `public/contracts-v3/` (company logos come from `public/invoice-v2/`).

## Behaviour
- **Recruiter photos:** show that recruiter's contracts (totals too); clicking the chosen one again shows everyone's. More than 5 become "+N".
- **Needs Attention** = Not Signed + Missing Details (Figma note). Its badge counts them, so it says 12, not the Figma's 4.
- **Withdrawn** contracts are hidden until Show Withdrawn is on. The Status filter only has Missing Details, Not Signed and Signed (owner).
- **Account Type** (owner): Account Created, No Account Yet. A contract counts as No Account Yet when its company or candidate has a red ring (`accountType()` in `logic.ts`).
- **Sort** (owner): Creation Date, Effective Date, Status (order: Missing Details, Not Signed, Signed, then Withdrawn) + Ascending / Descending. Nothing chosen by default.
- **Red ring** around a photo = no PIN created yet.
- **Company:** hover shows an arrow, click opens the company. **Candidate:** hover shows an arrow, click offers Candidate Profile / Applicant Profile.
- **Row button** by status: bell = remind to sign, yellow pencil = fill in missing details, send = send the signed contract to the candidate (green once sent). The three dots turn into Copy Link, View, Edit, Delete.
- Only sending changes the sample data; the other row actions and Add Contract are callbacks.

## Different from the Figma
- Filters are the shared bar from Payroll v3 / Invoice v2: apply at once, no Search button. Search also finds contact persons.
- Stroke dots instead of filled, Title Case labels.
