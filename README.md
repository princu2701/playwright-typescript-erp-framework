# Playwright TypeScript ERP Test Framework

![Playwright Tests](https://github.com/princu2701/playwright-typescript-erp-framework/actions/workflows/playwright.yml/badge.svg)

A production-style **Playwright + TypeScript** test framework — the same patterns I use for production ERP testing (login, invoice/order flows, assertions, settings), rebuilt against public demo apps so anyone can clone and run it.

## Why this exists

Most portfolio test repos are a folder of recorded scripts. This one is structured the way a real QA team works:

- **Page Object Model** — locators and actions live in `src/pages/`, specs read like business flows
- **Custom fixtures + auth storage-state** — login happens once in `tests/auth.setup.ts`, the session is saved and reused by every UI spec; login specs opt out with an empty storageState
- **Hybrid UI + API** — UI specs and API specs in one repo, one CI pipeline, separate Playwright projects
- **Money-math assertions** — checkout verifies `subtotal + tax = total` and exact item sums, not just "page loaded"
- **Failure evidence by default** — trace on first retry, screenshot + video retained on failure, HTML report uploaded as a CI artifact
- **Type-safe** — strict TypeScript, `npm run typecheck` gates CI before tests run

## Test coverage

| Area | Specs | Highlights |
|---|---|---|
| Login | `tests/ui/login.spec.ts` | valid, locked-out, invalid, empty-field validation |
| Inventory | `tests/ui/inventory.spec.ts` | cart badge add/remove, price sorting asc/desc verified against data |
| Checkout | `tests/ui/checkout.spec.ts` | end-to-end purchase, totals consistency, form validation |
| API | `tests/api/posts.api.spec.ts` | status codes, response shape/type assertions, POST 201, 404 handling |
| Accessibility | `tests/ui/accessibility.spec.ts` | axe-core scans on login + inventory, critical-violation gate, full results attached to report |
| Visual | `tests/ui/visual.spec.ts` | full-page screenshot baselines for login + inventory, animations disabled, 2% pixel tolerance |

Targets are public sandboxes (SauceDemo UI, JSONPlaceholder API) — no credentials or proprietary data. Point `BASE_URL` / `API_BASE_URL` at your own app via `.env` (see `.env.example`).

## Run it

```bash
npm ci
npx playwright install --with-deps chromium
npm test            # UI + API
npm run test:ui     # UI only
npm run test:api    # API only
npm run report      # open HTML report
npm run typecheck   # strict TS check
```

## Structure

```
src/
  pages/       LoginPage, InventoryPage, CartPage, CheckoutPage
  fixtures/    test-fixtures.ts — page objects + authenticated session
  data/        users and checkout data
  utils/       env config (single source for URLs/credentials)
tests/
  ui/          login, inventory, checkout specs
  api/         API contract-style specs
.github/workflows/playwright.yml   CI: typecheck → test → report artifact
```

## CI

Every push/PR runs typecheck + full suite on GitHub Actions with browser caching, 2 retries, and the HTML report + traces uploaded as artifacts.

## Roadmap

- [x] Auth storage-state reuse (login once, reuse session across specs)
- [x] Visual regression snapshots
- [x] Accessibility checks (axe-core)
- [ ] API mocking with `page.route` for negative-path UI tests
- [ ] Allure reporting + GitHub Pages report publishing
- [ ] Sharding across CI jobs

## Author

**Prince Raj** — QA Automation Engineer @ NextBill. Playwright TypeScript in production (login, invoice creation, assertions, company settings), Selenium Java, REST Assured, JMeter.
[GitHub](https://github.com/princu2701) · [LinkedIn](https://www.linkedin.com/in/prince-raj-a1493b228) · [Portfolio](https://princu2701.github.io/)

MIT licensed.
