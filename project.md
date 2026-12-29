# hira-ui · Project guide

The web front end for **Hira**, an HR talent-search assistant. Ask questions in plain English (*"Find Python developers with 5+ years of experience"*) or run a structured skill/experience search, and get candidate matches back from the Hira RAG backend.

[Open the README](./README.md)

## How the pieces fit together

The chat component owns the interaction state. Next.js route handlers forward chat and employee searches to the service. If both modes fail, inspect the upstream address first. If only one fails, compare that handler’s payload with the backend contract.

## Workflow and verification

Enter a talent request. Choose the search mode.

| Decision | Yes | No |
| --- | --- | --- |
| Chat mode? | Send a conversational query | Submit structured filters |

### Suggested check

Inspect the two route handlers with a test backend. Confirm filters arrive as separate fields and that an expired session cannot leave an earlier candidate list visible as a new result.

## Package scripts

Use the package directory shown for each script.

- [hira/package.json](./hira/package.json) — `dev`, `build`, `start`, `lint`

## Route declarations

Paths are local to the declaring module. Check router prefixes and deployment base paths before calling an endpoint.

| Source | Route |
| --- | --- |
| [hira/src/app/api/chat/route.ts](./hira/src/app/api/chat/route.ts) | `/api/chat` |
| [hira/src/app/api/employees/search/route.ts](./hira/src/app/api/employees/search/route.ts) | `/api/employees/search` |
| [hira/src/app/page.tsx](./hira/src/app/page.tsx) | `/` |

## Source map

| Directory | Files |
| --- | --- |
| `hira` | [README.md](./hira/README.md) · [next.config.js](./hira/next.config.js) · [package.json](./hira/package.json) · [postcss.config.js](./hira/postcss.config.js) · [tailwind.config.js](./hira/tailwind.config.js) |
| `hira/src/app/api/chat` | [route.ts](./hira/src/app/api/chat/route.ts) |
| `hira/src/app/api/employees/search` | [route.ts](./hira/src/app/api/employees/search/route.ts) |
| `hira/src/app` | [layout.tsx](./hira/src/app/layout.tsx) · [page.tsx](./hira/src/app/page.tsx) |
| `hira/src/components` | [HiraChatbot.tsx](./hira/src/components/HiraChatbot.tsx) |
| `.` | [test.py](./test.py) |

## Python classes and functions

Selected top-level definitions, in declaration order.

| Module | Definitions |
| --- | --- |
| [test.py](./test.py) | `NewFunc` |
