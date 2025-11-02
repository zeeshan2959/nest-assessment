# Architecture Decision Record

- App framework: Next.js 14 with App Router for modern server/client rendering and server actions.
- Styling: Tailwind CSS for utility-first styling and quick iteration.
- Storage: Local JSON files placed in /data to simulate persistent storage without external DB.
- Data volume: Provided 10k contacts to test pagination and virtualization performance.
- Testing: Jest + React Testing Library for unit/component tests, Playwright for e2e.

Trade-offs:
- Using file storage is simple but not production-ready for concurrent writes.
- This scaffold focuses on functionality and patterns; in production replace with proper DB and API.
