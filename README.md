# #117 Conference Page (Intermediate)

A single-file conference website: countdown, day-wise schedule tabs, searchable
speaker cards, validated registration form, and FAQ accordion.

## Features
- Live countdown timer to a demo event date (45 days from first load)
- Schedule with Day 1 / Day 2 tabs
- Speaker search with empty state
- Registration form with full validation; saved registration can be cancelled
- FAQ accordion

## Run
Open `index.html` in any browser (works from `file://`, fully offline).

## Tech
Vanilla HTML/CSS/JS in one file, inline SVG logo, `localStorage` only.
No CDN, no external assets, no network calls.

## Honest limits
- **Sample data:** the conference, speakers, schedule and prices are invented
  demo content, labelled as sample in the UI.
- Registration is stored only in this browser's localStorage; no ticket is
  issued and nothing is sent to any server.

Built by MITHAIGHAR TOUFIQ
