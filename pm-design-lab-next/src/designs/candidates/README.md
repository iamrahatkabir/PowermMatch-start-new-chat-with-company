# Candidates inside Jobs

Internal candidate list (Jobs → Candidates, desktop only), built 29.12.2026 from the owner's screenshot of the live product. One version. Same look as Jobs and Employees, with the shared header and menu.

## Files
- `candidates/CandidatesPage.tsx`: the page. Props: `candidates`, `places` (towns the Location filter can find; mock `src/mock/places.ts`, an address service in production), `onExport`, `onAddCandidate`, `onView(id)` (name clicked).
- `candidates/CandidateFilters.tsx` (wraps the shared `PmFilterBar`, `locationFilters` and `PmSortMenu`), `CandidateTable.tsx`, `CandidateAvatar.tsx`. The loader under the table is the shared `PmLoadMore`.
- `candidates/types.ts`: data shapes. `candidates/logic.ts`: filter, sort, statuses, rows per load (25). Location and distance logic is shared: `src/lib/locations.ts`.
- `parts/CandidatesPreview.tsx`: prototype only. Mock: `src/mock/candidates.ts` (312 candidates).

## Behaviour
- **Filters** apply at once, no Search button: search field (name, email, phone), Location and Distance (as in Jobs: kilometers or minutes, anything can be typed), Job Title, Status, Rating, and the checkboxes Driving License, Has Own Car, Not Opened. Clear filter resets all. Filtering unticks rows and starts from the top.
- **Sort**: Candidate, Rating, Job Title, Added Date, Status + Ascending / Descending. Opens on Added Date, Descending. Missing values come last.
- **Gray rows** are candidates nobody has opened yet.
- **No pagination**: 25 more rows load when the list is scrolled to the end. The box in the table header ticks every candidate that matches the filters, loaded or not.
- **Missing data** shows "-"; a missing name shows "No Name"; a photo that cannot be loaded shows initials.
- The name opens the sample candidate profile. No action yet: Export, Add Candidate, ticked rows.

## Different from the screenshot
- Same filter bar as the other lists instead of the large fields and the Search button. The number of matches is in the title.
- Address is called Location (as in Jobs) and Telephone is called Phone. Statuses have the colours of the candidate steps in Jobs.

## Assumed, not confirmed by the owner
- That gray rows mean not opened, and that the green dot means online.
- The statuses Presentation and Job Interview (the screenshot only shows Screening and Employee).
