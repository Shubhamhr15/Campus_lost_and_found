# Campus Lost and Found Portal

A simple, responsive college project web application that helps students report, search, and recover lost or found items across campus. Built with plain HTML, CSS, and vanilla JavaScript, using `localStorage` for client-side persistence.

## Features

- **Report Lost or Found Items:** Submit item status (`Lost` or `Found`), name, campus location, date, contact details, and description.
- **Live Search & Status Filter:** Filter by `All Items`, `Lost Only`, or `Found Only`, and search across item names, locations, and descriptions.
- **Persistent Storage:** Saves submitted entries in the browser via `localStorage` (pre-seeded with sample entries on first visit).
- **Resolve / Delete Entries:** Remove cards once an item is returned to its owner.
- **Responsive Layout:** Two-column desktop grid that adapts to a single column on mobile screens.

## Project Structure

```text
campus-lost-and-found/
├── index.html   # Page structure and report/filter UI
├── style.css    # Layout, badges, cards, and responsive rules
├── script.js    # State management, localStorage, rendering, and search/filter logic
└── README.md    # Project documentation