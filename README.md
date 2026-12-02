# Highnous Dashboard (React)

A React rebuild of the original Bootstrap/jQuery "Highnous" dashboard, with the same
layout and sections but a cleaner architecture and a lot more working behaviour.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

Requires Node 18+.

## Stack

| Original                                   | Now                                             |
| ------------------------------------------ | ----------------------------------------------- |
| Bootstrap 4 + jQuery + Popper + Owl + WOW  | React 18 + Vite, plain CSS with design tokens   |
| c3 + d3 + Chart.js (three chart libraries) | Recharts                                        |
| Font Awesome (≈4 MB of font files)         | lucide-react (tree-shaken SVG icons)            |
| `display:none` toggling in main.js         | React state, React Router routes                |

## What's improved

**Structure**
- 8 tabs are real routes (`/`, `/sales`, `/offers`, …) so links, back button and reloads work.
- ~330 lines of repeated show/hide JS replaced by small components and one `useDismiss` hook.
- The 5 copy-pasted deal cards, 4 KPI cards and 6 contact rows are data-driven.
- Demo data is isolated in `src/data/mock.js`, ready to be swapped for an API.

**Features that were static before**
- Dark mode (follows system preference, remembered).
- English / Arabic with automatic RTL (the original language menu did nothing).
- Global search in the header filters tables, tasks, deals, tickets, offers (press `/` to focus).
- Tasks: add, complete, delete, filter, progress bar, saved in localStorage.
- Sales pipeline: stage totals are computed from deals; click a stage to filter; add/delete deals.
- Customers table: sortable columns, status filter, delete rows.
- Notifications: unread badge, mark as read, mark all read, clear.
- Contacts panel with search and Friends / Other / Active tabs.
- Billing: totals computed from invoices, "mark as paid".
- Tickets: sort by priority, change status inline.
- Previously empty tabs (Activities, To Do, Tickets, Signage, Billing) now have real screens.
- Navigation entries without a screen go to a "coming soon" page instead of `#`.

**UX, accessibility, performance**
- Dropdowns close on outside click and Escape, only one open at a time.
- Sidebar is a proper drawer with overlay, Escape to close and focus handling.
- Responsive: mobile header, full-width popovers, scrollable tabs, secondary nav moves into the drawer.
- Keyboard accessible, ARIA labels/expanded states, skip link, `prefers-reduced-motion` respected.
- KPI count-up takes 1.2 s (was 10 s); progress rings are SVG instead of clip/rotate hacks.
- No remote images; avatars are generated from initials.

**Bugs/typos fixed from the original**
- Duplicate `id="nbr"`, broken `font:` shorthand, Montserrat loaded at weight 200 only.
- jQuery UI loaded over `http://`, and CDN scripts for libraries that were only needed once.
- Typos: "Opertions", "Billing Summery", "wendsday", "New Invoic", "Total profite", etc.

## Project layout

```
src/
  components/
    layout/   Header, SubNav, Sidebar, PageTabs, ContactsPanel, Footer, navConfig
    ui/       Card, DataTable, StatCard, ProgressRing, Badge, Modal, Segmented, Avatar, …
    TaskList.jsx
  context/    SettingsContext (theme + language), DataContext (tasks, deals, invoices, search…)
  hooks/      useLocalStorage, useCountUp, useDismiss
  i18n/       translations.js  (add a language here + LANGUAGES in SettingsContext)
  data/       mock.js
  pages/      Dashboard, Sales, Offers, Activities, Todo, Tickets, Signage, Billing, ComingSoon
  styles/     index.css  (tokens for light/dark, logical properties for RTL)
```

## Next steps

- Replace `src/data/mock.js` and the `DataContext` actions with real API calls
  (TanStack Query is a good fit).
- Add authentication and move "Alex Morgan" in the header to a user context.
- Build out the "coming soon" sections.
