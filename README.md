# Next.js Contacts & Tasks — Demo

This is a scaffolded project produced by ChatGPT as a starting point for the technical assessment.
It includes:
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS layout
- A 10,000+ contacts dataset (data/contacts.json)
- API routes that read/write JSON files under /data
- Virtualized contact list (react-window), search, sort, pagination
- Task manager with optimistic UI and rollback on failure (simulated)
- ESLint, Prettier, Jest and Playwright configs (examples)

## Run locally
1. Install dependencies: `npm install`
2. Run dev server: `npm run dev`
3. Open http://localhost:3000

## Notes & trade-offs
- Storage: uses local JSON files (no external DB) for simplicity.
- Simulated failures: client-side code handles optimistic updates and rollbacks.
- Tests: example configurations included; you should expand unit/e2e tests as needed.
- Accessibility: basic semantic HTML and keyboard-focusable controls used; more audit recommended.

See ADR.md and LOG.md for more details.

## New: Tests & E2E

- Unit tests: `npm run test` (Jest + React Testing Library). Example tests added for ContactList and TaskManager.
- Playwright e2e: `npx playwright test` (examples in /e2e covering search/sort/pagination and tasks).
