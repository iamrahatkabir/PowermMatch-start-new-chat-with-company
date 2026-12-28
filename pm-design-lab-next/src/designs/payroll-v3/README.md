# Payroll v3

Internal payroll page (desktop only), built 28.12.2026 from the owner's Figma "Payroll v2.0" (node 3999:9270). One version.

## Files
- `payroll/PayrollPage.tsx`: the page. Props: `range`, `onRangeChange(range)`, `summary` (totals of the whole period), `rows`.
- `payroll/PayrollTable.tsx` (`rows`, `selected`, `onSelectedChange`), `payroll/FilterSelect.tsx` (labelled dropdown, search field when more than 5 options), `payroll/PeriodPicker.tsx` (two-month range calendar), `payroll/CandidateAvatar.tsx`.
- `payroll/types.ts`: data shapes. `payroll/logic.ts`: filter, sort, formats.
- `parts/PayrollPreview.tsx`: prototype only. Mock: `src/mock/payroll.ts`; images and icons from Figma: `public/payroll-v3/`.

## Behaviour
- The dropdowns only change the table after **Search**. Choosing the selected option again clears it. Filters don't change the totals.
- New dates clear the filters. Sample data: 21 Apr - 20 May and 21 May - 20 Jun 2024.
- Not in the Figma frame, chosen here: Zenegy Profile options (Created / Not Created), the sort menu, empty states.
- Mentioned in Figma notes but not drawn in the frame, so not built: notes on a payroll row, "Resigned" indicator. Ticked rows have no action yet.
- The header and menu are the lab's own. Figma uses Inter Medium, which the lab doesn't have, so that text shows in Regular.
