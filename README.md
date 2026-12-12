# Tools for Democracy

<p align="center">
  <img src="assets/tfd_logo_no_bg.webp" alt="Tools for Democracy logo" width="160">
</p>

> **Empower, Engage, Act.** Digital tools that make civic participation easier, more collaborative, and more impactful.

Tools for Democracy is a front-end prototype of a platform for grassroots organizers, student groups, and community leaders. It combines a shared workspace, a resource center, a community directory, and messaging in a single-page app.

> **Prototype notice:** There is no backend or database. All data is sample data held in memory and **resets when the page reloads**. Sign-in and sign-up accept any made-up details, and nothing is sent or saved anywhere.

---

## Features

| Area | What it does |
| --- | --- |
| **Home** | Landing page with the mission, a call to action, and "What We Do / Why It Matters" sections. |
| **Sign up / Sign in** | Demo auth forms, plus a one-click "Sign in with SSO" button. |
| **Onboarding quiz** | After first login, a five-question experience quiz with a progress bar. It ends with suggested starter resources. |
| **Dashboard** | Personalized greeting, searchable recent files, and quick links to resources and the community. |
| **Workspace** | File cards and folders with views for My Workspace, Priority, Shared, Calendar, Starred, and Trash. You can create files and folders, star, save, trash, and restore files, and sort by date opened. |
| **Calendar** | Month grid with previous/next navigation. Click any day to add an event. |
| **Saved** | Everything you've saved from the workspace or Resource Center. |
| **Messages** | Conversation list with search, online and unread indicators, starring, an emoji button, and a composer. Enter sends, Shift+Enter adds a newline. |
| **Resource Center** | Searchable resource cards filtered by category (Events, Guides, Organizations), each with a Save button. |
| **Community** | Member directory with a "Send message" shortcut into Messages. |
| **AI Assistant** | A floating chat widget with **scripted** replies (no real AI or network calls). |

## Project structure

```
.
├── index.html            # Page shell: mount points (#app, #over, #pop, #note) and the footer
├── styles.css            # All styling (design tokens in :root, responsive breakpoints)
├── script.js             # All app logic: data, rendering, routing, and event handling
├── assets/
│   └── tfd_logo_no_bg.webp   # Site logo (used in the header and footer)
├── images/               # Optional file/resource thumbnails (see below)
└── leaf.svg              # Standalone leaf mark (not currently referenced by the app)
```

> **Heads up:** `index.html` loads the logo from `assets/` and `script.js` expects thumbnails in `images/`. If you keep these files flat in one folder, create those directories or update the paths so the images load.

### Images

Thumbnails are optional. If one is missing, the app swaps in a text placeholder instead of showing a broken image. The paths `script.js` and `styles.css` expect:

```
images/file-recruit.jpg
images/file-budget.jpg
images/file-leader.jpg
images/file-guide.jpg
images/file-group.jpg
images/resource-chart.jpg
images/resource-speaking.jpg
images/logo-mark.png      # assistant avatar, referenced from styles.css
```

## Getting started

There is no build step and no dependencies. It is plain HTML, CSS, and JavaScript.

**Option 1: open the file**

Double-click `index.html` in your browser.

**Option 2: run a local server** (recommended)

```bash
# Python 3
python3 -m http.server 8000

# or Node
npx serve .
```

Then visit <http://localhost:8000>.

The only external resource is the **Inter** font from Google Fonts. Offline, the app falls back to the system sans-serif font.

## How it works

The app is a small hash-routed single-page app with no framework.

- **Routing:** `location.hash` selects the page (`#home`, `#dashboard`, `#workspace`, `#saved`, `#messages`, `#resources`, `#community`, `#signin`, `#signup`). The `PAGES` map in `script.js` connects each route to a render function.
- **State:** One `state` object holds everything: signed-in status, search text, files, folders, events, chats, quiz answers, and so on.
- **Rendering:** `render()` rebuilds the page from `state` as HTML strings, restores input focus and caret position, and scrolls chat logs to the bottom.
- **Events:** A few delegated listeners (`click`, `input`, `change`, `keydown`, `submit`) handle the whole UI. Interactive elements declare their intent with `data-a` (action) and `data-i` (argument) attributes.
- **Safety:** User-entered text is passed through `escapeHtml()` before it goes into the DOM.

`script.js` is organized into numbered sections:

1. Sample data (files, folders, events, messages, resources, quiz questions)
2. Small helpers
3. Shared parts (header, sidebar, search box, file cards)
4. Pages
5. Pop-ups (quiz and AI assistant)
6. Page switching and sign-in
7. Event handling

## Customizing

Edit the sample data at the top of `script.js`:

- **Files and folders:** `state.files` and `state.folders` (use `makeFile(name, thumbnailKey, openedLabel, daysAgo, flags)`)
- **Calendar events:** `state.events` as `{ date: 'YYYY-MM-DD', title }` records. The calendar starts on April 2025 via `calendarYear` and `calendarMonth` (zero-based).
- **Messages and community members:** `state.people`
- **Resource Center cards:** the `RESOURCES` array
- **Quiz questions:** the `QUIZ_QUESTIONS` array
- **Colors:** the CSS variables in `:root` at the top of `styles.css`

```css
:root {
  --g: #4caf4f;     /* primary green */
  --dk: #276b2e;    /* dark green */
  --tint: #e8f5e9;  /* light green background */
  --deep: #12401c;  /* deep green */
}
```

## Responsive design

The layout adapts at two breakpoints: `1000px` and `560px`. It also respects device safe-area insets for mobile browsers with notches.

## Moving to a real backend

The prototype is built so it can be connected to real services later:

- Events are plain `{ date, title }` records that a calendar API could return in the same shape.
- All reads and writes go through the single `state` object, so replacing it with fetched data is a contained change.
- The scripted AI assistant (a few regex checks in the `ai` form handler) is a placeholder for a real chat endpoint.

## Accessibility notes

- Semantic landmarks (`header`, `nav`, `aside`, `main`, `footer`) and labelled form fields
- `aria-label`s on icon-only buttons and dialogs, and `aria-live` on toast notifications
- Images that fail to load degrade to readable text

## License

No license has been specified yet. Add a `LICENSE` file before sharing or accepting contributions.
