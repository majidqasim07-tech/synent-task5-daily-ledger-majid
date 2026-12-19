# Daybook — Task 5

A browser-based task register built with HTML, CSS and vanilla JavaScript.

## Assignment requirements
- Add tasks.
- Mark tasks complete and reopen them.
- Delete individual tasks.
- Persist tasks with localStorage so they remain after refresh.

## Additional details
- Filter the list by all, open and completed tasks.
- Clear completed tasks in one action.
- Task text is rendered with text nodes, not injected HTML.
- Responsive layout, keyboard-friendly controls and reduced-motion support.
- Storage parsing is guarded so invalid saved data does not break the page.

## Run locally
Open `index.html` in a modern browser. No build step or dependency installation is required.

## Files
- `index.html` — semantic structure
- `style.css` — layout and responsive styling
- `script.js` — task state, rendering and localStorage

Tasks are stored only in the current browser on the current device. Clearing browser site data removes them.

**Author:** Majid Qasim · Synent Technologies Web Development Internship