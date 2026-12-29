# Companies

Internal company list (Team → Companies, desktop only), built 29.12.2026 from the owner's screenshot of the live product. One version. Same look as Employees, with the shared header and menu.

## Files
- `companies/CompaniesPage.tsx`: the page. Props: `companies`, `onExport`, `onAddCompany`, `onView(id)` (name clicked).
- `companies/CompanyFilters.tsx` (wraps the shared `PmFilterBar` + `PmSortMenu`), `CompanyTable.tsx`, `CompanyAvatar.tsx`. The loader under the table is the shared `PmLoadMore`.
- `companies/types.ts`: data shapes. `companies/logic.ts`: filter, sort, statuses, rows per load (25).
- `parts/CompaniesPreview.tsx`: prototype only. Mock: `src/mock/companies.ts` (231 companies).

## Behaviour
- **Filters** apply at once, no Search button: search field (name, email, phone, address), Industry, Seller, Status, Address (town), and the checkboxes Active Jobs, Has Employee, Unpaid Invoice. Clear filter resets all. Filtering unticks rows and starts from the top.
- **Sort** (owner): Company Name, Industry, Added Date, Status + Ascending / Descending. Opens on Added Date, Descending (newest first), as in Employees. Companies without an industry come last.
- **No pagination**: 25 more rows load when the list is scrolled to the end. The box in the table header ticks every company that matches the filters, loaded or not.
- **Missing data** shows "-". A logo that cannot be loaded shows initials.
- No action yet: Export, Add Company, the name (only callbacks), ticked rows.

## Different from the screenshot
- Same filter bar as the other lists instead of the large fields and the Search button. The number of matches is in the title, as in Employees.
- Business is called Company and Telephone number is called Phone, as on the other pages.

## Assumed, not confirmed by the owner
- Statuses Active and Inactive (the screenshot only shows Looking for).
- The Invoice column shows Paid / Unpaid (it is empty in the screenshot). Potential is a number.
- The green dot means online.
