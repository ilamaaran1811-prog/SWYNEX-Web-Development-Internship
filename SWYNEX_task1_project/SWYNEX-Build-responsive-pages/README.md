# ServiceSpace - SWYNEX Task 1: Build responsive pages

## Project purpose
A fictional, front-end-only service discovery website built for the SWYNEX Web Development Internship Task 1. It presents accessible service pages using the supplied synthetic practice dataset. It does not connect to a real business, account, payment service, or booking system.

## Pages
- `index.html` - landing page with a live summary of the supplied dataset.
- `services.html` - searchable and filterable service catalogue, with sorting.
- `service.html?id=SERVICE-0001` - service detail template populated from the selected record.

## Technology
- HTML5 for page structure and semantic landmarks.
- CSS3 for layout, responsive breakpoints, focus states and reduced-motion support.
- Vanilla JavaScript modules for CSV parsing, validation, rendering, searching and filtering.
- Node.js built-in modules for the repeatable validation script. No npm packages are required.

## Input files
The original supplied files are kept in `data/`:
- `practice-data.csv` - 24 service records; primary website input.
- `data-dictionary.csv` - supplied field names and meanings/units.
- `mock-input.json` - supplied mock input retained as a reference input.

The supplied validation template is retained at `validation/validation-template.csv`. Completed results are in `validation/validation-results.csv`.

## Original-to-output workflow
1. Keep the supplied `practice-data.csv` unchanged in `data/` as the source input.
2. The browser fetches that CSV and `js/data.js` parses its header row and records.
3. The code preserves `service_id` as text and converts `duration_min` and `price` to numbers for display and validation.
4. The validation layer checks required text fields, positive duration, non-negative price and 24-hour `HH:MM` time format.
5. Valid records populate the landing page summary, catalogue cards and service detail pages. Invalid records are excluded rather than silently changed.
6. The original input is not overwritten; the rendered pages are the output.

## Setup and run
Use a local web server because browsers commonly block `fetch()` from a page opened directly with a `file://` URL.

### Option A: Python
1. Open this project folder in VS Code.
2. Open the VS Code terminal in the `SWYNEX-Build-responsive-pages` folder.
3. Run `python -m http.server 8000`.
4. Open `http://localhost:8000` in your browser.

### Option B: Node.js
Run `npx serve .` from the project folder if you already use that tool. No dependency is needed for the website itself.

## Validation
With Node.js installed, run this from the project folder:

```bash
node scripts/run-validation.mjs
```

The script checks a normal input, an empty input and a record that violates the positive-duration constraint. The observed results are recorded in `validation/validation-log.txt` and `validation/validation-results.csv`.

## Accessibility and responsive decisions
- Semantic `header`, `nav`, `main`, `section`, `article` and `footer` elements are used.
- A skip link, visible form labels, keyboard-operable native controls, descriptive link text and live status messages support assistive technology and keyboard use.
- The layout adapts at tablet and mobile widths; reduced-motion preferences are respected.
- No external stock images or unlicensed content are used. The decorative artwork is CSS/HTML only.

## Assumptions
- The project is a simulated service website, not a real client engagement.
- The supplied `name` values (`Sample A`, `Sample B`, `Sample C`) are displayed as given. They are not treated as real-world service categories.
- `duration_min` is measured in minutes, as stated in the supplied dictionary.
- The dictionary calls the field `price` but does not specify a currency. Therefore, the UI displays the numeric value without adding a currency symbol.
- `available_slot` is treated as a 24-hour `HH:MM` time string, consistent with supplied examples such as `09:00`, `11:00` and `15:30`.
- A service duration must be greater than zero; price must be zero or greater. These are documented validation rules introduced for this implementation because the brief asks for a constraint-violation test.
- No booking form, payment flow, account login or real-time availability is implemented because Task 1 asks for accessible service pages from the supplied data.

## Limitations
- The website is a static demonstration. It does not reserve a slot or send data to a server.
- The dataset contains fictional sample names and no service descriptions, images, locations or currency metadata; these details are not invented.
- Data is loaded from the local CSV. A local web server is required to run the pages as intended.
- Automated validation covers the data parser and documented constraints. Browser layout should also be checked manually at desktop and mobile widths; add screenshots to `validation/evidence/` before final submission.

## Evidence
The `validation/evidence/` folder includes desktop screenshots of the landing page, service catalogue and service detail page, plus mobile screenshots of the landing page and a search-results state for `service-0023` at a 400 × 689 viewport. The search screenshot documents the matching result; service-group filtering, sorting and the no-results state should only be claimed as manually checked if they have also been tested in the browser.

The repeatable data-validation cases and their expected/observed results are recorded in `validation/validation-results.csv` and `validation/validation-log.txt`.
