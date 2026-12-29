# Employees

Internal employee list (Team → Employees, desktop only), built 29.12.2026 from the owner's screenshot of the live product. One version. Same look as Payroll v3, Invoice v2 and Contracts v3, with the shared header and menu.

## Files
- `employees/EmployeesPage.tsx`: the page. Props: `employees`, `onExport`, `onAddEmployee`, `onView(id)` (name clicked).
- `employees/EmployeeFilters.tsx` (wraps the shared `PmFilterBar` + `PmSortMenu`), `EmployeeTable.tsx`, `EmployeeAvatar.tsx`. The loader under the table is the shared `PmLoadMore`.
- `employees/types.ts`: data shapes. `employees/logic.ts`: filter, sort, formats, rows per load (25).
- `parts/EmployeesPreview.tsx`: prototype only. Mock: `src/mock/employees.ts` (776 active, 48 inactive).

## Behaviour
- **Opens on active employees**, as in the screenshot. The number in the title is how many match the filters.
- **Filters** apply at once, no Search button: search field (name, email, phone, address), Job Title, Status, Town. Clear filter shows everyone, inactive too. Filtering unticks rows and starts from the top.
- **Sort** (owner): Employee, Job Title, Added Date, Status + Ascending / Descending. Opens on Added Date, Descending (newest first).
- **No pagination** (owner): 25 more rows load when the list is scrolled to the end. The box in the table header ticks everyone who matches the filters, loaded or not.
- **Missing data** shows "-". A photo that cannot be loaded shows initials.
- No action yet: Export, Add Employee, the name (only callbacks), ticked rows.

## Different from the screenshot
- The Address field is part of the search field; Town is its own checkbox filter.
- Business is called Company and Telephone is called Phone, as on the other pages; "The employee" is Employee.

## Assumed, not confirmed by the owner
- The green dot means online. Statuses are Active and Inactive.
