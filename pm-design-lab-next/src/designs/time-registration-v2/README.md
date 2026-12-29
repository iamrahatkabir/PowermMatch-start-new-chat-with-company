# Time Registration v2

Internal weekly time registration page (desktop only), built 29.12.2026 from the owner's screenshot of the live product. One version.

## Files
- `time/TimePage.tsx`: the page. Props: `range` (`{ from, to }`, `yyyy-MM-dd`), `onRangeChange(range)`, `summary` (totals of the whole period), `rows` (hours already added up for the period), `onAddHours()`, `onView(employeeId)`.
- `time/TimeFilters.tsx` (`value`, `onChange`, `companies`, `employees`, `range`, `onRangeChange`; wraps the shared `PmFilterBar`), `time/RangePicker.tsx` (Date Filter), `time/TimeTable.tsx`, `time/EmployeeAvatar.tsx`.
- `time/types.ts`: data shapes. `time/logic.ts`: filter, periods, formats.
- `parts/TimePreview.tsx`: prototype only. Mock: `src/mock/time.ts`.

## Behaviour
- **Filters** are the same as Payroll v3 (owner): Company, Employee (both with search) and Status buttons, dashed border while applied, Clear filter, chips below. Everything applies at once. Filters stay when the dates change and don't change the totals.
- **Status** options (owner): Approved, Rejected, Not Signed, Not Submitted. In the sample data, employees without hours are Not Submitted.
- **Buttons and menus are shadcn** (`@/components/ui`) in PowerMatch colors (owner), not `PmButton`.
- **Date Filter**: two-month calendar with Cancel / Apply. Any start and end day (owner): first click = start, second = end, a third starts over; it never picks whole weeks by itself. The arrows move by the length of the period (a week moves a week).
- **Longer than a week**: each weekday column adds up all those days in the period (hover the header to see it); driving is added up, mood and status are the latest. Chosen here.
- Opens on 28 Dec 2026 - 03 Jan 2027, empty as in the screenshot. 7 - 27 Dec has hours; all other dates are empty.
- Chosen here, not in the screenshot: how filled cells look (7:30, 42 km, mood faces), the empty state.
- "View" replaces "Wise" on the row button (looks like a wrong translation of Danish "Vis").
- Not built: what View and Add Hours open, paging for all 653 employees, the live product's call bar and chat button.
