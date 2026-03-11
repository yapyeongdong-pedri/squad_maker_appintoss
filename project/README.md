# Football Squad Prototype

Mobile-first web app for football organizers who need to build quarter-based lineups quickly.

## Local Development

```bash
npm install
npm run dev
```

## Core Flow

- Upload an attendee screenshot and review the OCR output
- Add or edit attendee names manually
- Switch between Q1 to Q4
- Pick one of four formation presets
- Tap a position to set the starter and optional substitute
- Check automatic quarter totals per attendee
- Save the current board as a PNG image

## Quarter Rules

- The prototype uses exactly 4 quarters
- Each position allows 1 starter and up to 1 substitute per quarter
- Starter only = `1.0` quarter
- Starter plus substitute = `0.5` quarter each
- Quarter totals are summed across all 4 quarter boards

## OCR Editing Flow

- Image OCR is assistive only
- OCR results are always editable before they replace the attendee list
- Manual attendee entry remains available if OCR is inaccurate

## Prototype Limitations

- Data is stored in browser local storage only
- No login or cloud sync
- No collaboration or sharing link
- No auto-generated lineups
- Export saves the currently visible board, not a combined 4-quarter report
