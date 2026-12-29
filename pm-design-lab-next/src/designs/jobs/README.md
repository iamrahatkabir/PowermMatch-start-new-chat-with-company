# Jobs

Internal job list (Jobs → Jobs, desktop only), built 29.12.2026 from the owner's screenshot of the live product. One version. Same look as Employees and Companies, with the shared header and menu.

## Files
- `jobs/JobsPage.tsx`: the page. Props: `jobs`, `places` (towns the Location filter can find; mock `src/mock/places.ts`, an address service in production), `onExport`, `onAddJob`, `onView(id)` (title clicked), `onEdit(id)`, `onStatusChange(id, status)`, `onOpenCompany(companyId)`.
- `jobs/JobFilters.tsx` (wraps the shared `PmFilterBar` + `PmSortMenu`), `JobTable.tsx`, `JobMenu.tsx` (three dots). The loader under the table is the shared `PmLoadMore`.
- Location and distance: shared `locationFilters` (`src/ds/`) and `src/lib/locations.ts`.
- `jobs/types.ts`: data shapes. `jobs/logic.ts`: filter, sort, statuses, candidate steps, wage groups, rows per load (25).
- `parts/JobsPreview.tsx`: prototype only. Mock: `src/mock/jobs.ts` (164 jobs).

## Behaviour
- **Filters** apply at once, no Search button: search field (title, company, town, address), Location, Distance, Hourly Wage, Company, Status. Clear filter resets all.
- **Location** lists the towns that have jobs; its search finds any town, also without jobs (then a distance shows jobs nearby). Text that is no known town, e.g. a street or postcode, can be chosen too and is looked for in the jobs' addresses.
- **Distance** is one choice around the chosen locations (check icon on the right, no checkboxes; the list closes after choosing): a switch inside the filter chooses **Kilometers** (1-25 km in the list) or **Minutes** (driving time, 5-60 min in steps of 5). Any other number can be typed (60, 7,5); typing the unit too (45 min, 60 km) switches by itself. Switching clears the chosen distance. The driving time in the prototype is a rough estimate; the product needs a map service. It can be chosen before or after the location; without a location it has no effect yet (no message about it, owner asked).
- **Hourly Wage**: a job matches a group when any part of its range is in it.
- **Sort**: Job Title, Company, Hourly Wage, Created Date, Status + Ascending / Descending. Opens on Created Date, Descending. Jobs without a wage come last.
- **Candidates**: five counts, one per step (owner): Application Received, Telephone Screening, Presentation, Job Interview, Employee. Hovering a number says which step.
- **No pagination**: 25 more rows load when the list is scrolled to the end.
- **Missing data** shows "-" (a wage of 0 in the live product too).
- The company opens the sample company profile. Set as Not Looking / Looking For works. No action yet: Export, Add Job, the job title, View Job, Edit Job (only callbacks).

## Different from the screenshot
- Same filter bar as the other lists instead of the large fields and the Search button. Hourly Wage is a list of groups instead of a number field.
- Breadcrumb and the number of matches in the title, as in Employees and Companies.
- Business is called Company, as on the other pages. Created shows the year.

## Assumed, not confirmed by the owner
- What is in the three dots menu, and the sort fields.
