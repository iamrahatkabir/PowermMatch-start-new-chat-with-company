# Payroll v3

Internal payroll page (desktop only), built 28.12.2026 from the owner's Figma "Payroll v2.0" (node 3999:9270). One version.

## Files
- `payroll/PayrollPage.tsx`: the page. Props: `range`, `onRangeChange(range)`, `summary` (totals of the whole period), `rows`.
- `payroll/PayrollTable.tsx` (`rows`, `selected`, `onSelectedChange`), `payroll/PayrollFilters.tsx` (`value`, `onChange`, `companies`, `employees`, `sort`, `onSortChange`; menus get a search field when more than 7 options), `payroll/PeriodPicker.tsx` (two-month range calendar), `payroll/CandidateAvatar.tsx`.
- `payroll/types.ts`: data shapes. `payroll/logic.ts`: filter, sort, formats.
- `parts/PayrollPreview.tsx`: prototype only. Mock: `src/mock/payroll.ts`; images and icons from Figma: `public/payroll-v3/`.

## Behaviour
- **Filters** follow the owner's Figma "Filter" (Knowledge base, node 20757:29501): search field (candidate name), Company, Employee and Zenegy Profile buttons with checkbox menus (solid border; dashed only while that filter is applied, owner), Clear filter (only when something is filtered), Sort on the right, chips below (first 2, hover "+N" for the rest). Everything applies at once, there is no Search button. Employee = the Candidate dropdown in the payroll Figma (owner calls it Employee). Filtering unticks rows; filters don't change the totals.
- **Sort** (`payroll/SortMenu.tsx`), options from the live product: Employees, Working days, Working hours, Supplement, Salary to be paid + Ascending / Descending (the product says "Falling"; owner chose Descending). Nothing is selected by default (owner): the button says "Sort" and the direction is off until an option is chosen, then it starts on Ascending. Choosing the selected option again turns sorting off. The menu stays open so both can be chosen; the button shows the chosen option.
- New dates clear the filters. Sample data: 21 Apr - 20 May and 21 May - 20 Jun 2024.
- Not in the Figma frame, chosen here: Zenegy Profile options (Created / Not Created), empty states.
- Mentioned in Figma notes but not drawn in the frame, so not built: notes on a payroll row, "Resigned" indicator. Ticked rows have no action yet.
- The header and menu are the lab's own. Figma uses Inter Medium, which the lab doesn't have, so that text shows in Regular.
