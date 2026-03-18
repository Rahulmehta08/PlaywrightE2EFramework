# Playwright E2E Automation Framework

This repository is a starter framework for Playwright + TypeScript with both UI + API end-to-end coverage, schema validation, mocking, and AI-driven failure triage.

## ✅ Features

- **Modular fixtures** (API login, UI login, mocks)
- **Schema validation** for API responses (Zod)
- **Mocking** for unstable endpoints using Playwright routing
- **Reusable flows** (login via API and UI)
- **CI integration** with GitHub Actions
- **AI failure triage** script (OpenAI)

## ▶️ Quick start

```bash
cd C:\PlaywrightE2EFramework
npm ci
npx playwright install
npm test
```

## 🧪 Running subsets

- UI tests: `npm run test:ui`
- API tests: `npm run test:api`

## 🔧 AI triage (optional)

Set `OPENAI_API_KEY` and the CI run will call `tools/ai-triage.ts` on failure.

---

For more details, edit the files under `fixtures/`, `tests/`, and `schemas/`.
