# Invoice v2

Internal invoice list (desktop only), built 28.12.2026 from the owner's Figma "Invoice V1" (node 20080:175573). One version. The header and menu are the lab's own (owner asked), not the ones in Figma.

## Files
- `invoice/InvoicePage.tsx`: the page. Props: `invoices`, `onExport`, `onNewInvoice`, `onView(id)`, `onMore(id)`.
- `invoice/InvoiceFilters.tsx` (`value`, `onChange`, `companies`, `sort`, `onSortChange`; wraps the shared `PmFilterBar` + `PmSortMenu`), `invoice/InvoiceTable.tsx`, `invoice/CompanyAvatar.tsx`.
- `invoice/types.ts`: data shapes. `invoice/logic.ts`: filter, sort, formats.
- `parts/InvoicePreview.tsx`: prototype only. Mock: `src/mock/invoices.ts`; logos and icons from Figma: `public/invoice-v2/`.

## Behaviour
- **Filters** work as in Payroll v3 (owner), not as in the invoice Figma: search field (company and candidate names), Company and Status checkbox menus, Clear filter, chips below, Sort on the right. Everything applies at once, there is no Search button. Filtering unticks rows.
- **Statuses** (owner): Sent, Paid, Delayed, Failed, in the filter and the table. They replace the Figma's Draft and Overdue.
- **Sort** (owner): Company Name, Effective Date, Amount + Ascending / Descending. Nothing chosen by default (newest first); tapping the checked option unchecks it. Clicking the Invoice No. header sorts by number (not in the menu).
- Not in the Figma frame, chosen here: empty states.
- No action yet: Export, New Invoice, the eye and the three dots (only callbacks), ticked rows.
- **Buttons are shadcn** (`@/components/ui/button`) in PowerMatch colors (owner), not `PmButton`; the search field is the shadcn input.
- **Icons** (owner): stroke icons only, never filled ones (the Figma's eye and three dots are filled).
- Dates (dd-mm-yyyy) and amounts (DKK 22,871.25) are written as in the Figma.
