# Personal Expense Tracker

A responsive browser-based tracker built with HTML5, CSS3 and vanilla JavaScript. Add categorized income and expenses, filter or delete transactions, and view automatically calculated totals in INR.

## Run locally
Clone the repository, then run `python -m http.server 8000` in its directory and open http://localhost:8000. Alternatively use a local static web server.

## Manual test checklist
1. Add income of 1000 and expense of 250; balance should be 750.
2. Filter expenses; only the expense appears while totals remain unchanged.
3. Refresh; transactions should persist when browser storage is enabled.
4. Delete the expense; balance should return to 1000.
5. Try zero or negative amounts; the form should reject them.
6. Resize the browser to a narrow mobile viewport.

## Implementation
HTML forms and semantic sections, CSS Grid and Flexbox, media queries, JavaScript event listeners, array filtering and reduction, DOM updates and JSON/localStorage. Amounts are stored as integer paise to avoid common decimal rounding issues.

## Limitations
Local browser storage only; no accounts, cloud sync or bank integration. Do not use for sensitive financial records. AI-assisted educational implementation; review and test before presenting as personal work.

Reference: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
