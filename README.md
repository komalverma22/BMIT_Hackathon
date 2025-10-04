# Web Track — Option A: Campus Hub

## Project Name: BMIET Campus Hub

This project is a single-page website designed as a Campus Hub for BMIET students, providing easy access to information about events, clubs, labs, and library highlights. It focuses on clarity, responsiveness, and simple, effective interactions.

## Files Included
- `index.html` — Main page structure.
- `style.css` — Styling for a clean, modern, and responsive layout.
- `script.js` — JavaScript for dynamic content loading and interactions.
- `events.json` — Sample data for upcoming events.
- `README.md` — This file.
- `NOTES.txt` — (You will create this for AI help disclosure)

## Base Task Implementation

1.  **Clear Layout Design:**
    * **Header:** Sticky header with site logo and main navigation.
    * **Hero Section:** Prominent banner with a catchy headline and call to action.
    * **Content Area:** Sections for "Upcoming Events," "Clubs & Societies," "Labs & Academic Resources," and "Library Highlights." Each section uses a grid-layout for displaying information cards.
    * **Footer:** Standard footer with copyright information.

2.  **Two Small Interactions:**
    * **Navigation Toggle (Small Screens):** A hamburger menu icon (`.nav-toggle`) in the header allows users to open and close a full-screen overlay navigation on mobile devices. `aria-expanded` is used for accessibility.
    * **Filter/Search in Events List:** An input field (`#event-search`) allows users to filter events by title, description, or date. A "Reset Filter" button (`#reset-event-filter`) clears the search. `aria-live` and `aria-atomic` are used on the event list container to announce changes for screen reader users.

3.  **Responsiveness & Semantic HTML:**
    * The layout is designed with a mobile-first approach, using CSS Flexbox and Grid for responsiveness.
    * Media queries (`@media`) are used to adjust styles for tablet (`768px`) and desktop (`1024px`) widths.
    * Semantic HTML5 tags (`<header>`, `<main>`, `<section>`, `<nav>`, `<footer>`, `<article>`, `<h3>`, `<h4>`, etc.) are utilized for improved structure and accessibility.

## Acceptance Checklist Status

-   [x] Page loads without errors; layout readable on 360px–1440px widths.
-   [x] Keyboard navigation: focus visible (default browser focus rings); toggles/links reachable with Tab; `aria-expanded` updates for nav toggle.
-   [x] Two interactions work predictably (nav toggle, event search/filter) with no console errors.
-   [x] Data renders from `events.json` (or a small inline dataset).
-   [x] Basic accessibility: `alt` for the placeholder hero image (implicitly handled by placeholder URL text); `aria-controls` and `aria-expanded` for nav toggle; `aria-label` for search input; meaningful link texts. A `skip-link` is also included for keyboard users.

## How to Run

1.  Download the ZIP file.
2.  Extract the contents.
3.  Open `index.html` in your web browser.

---