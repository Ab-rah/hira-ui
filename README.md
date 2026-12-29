# Hira — HR Chatbot UI

The web front end for **Hira**, an HR talent-search assistant. Ask questions in plain English (*"Find Python developers with 5+ years of experience"*) or run a structured skill/experience search, and get candidate matches back from the Hira RAG backend.

![Hira HR talent-search chat UI](docs/screenshot.png)

> Live demo: https://hira-ui-uyng.vercel.app

[Project guide and source map](./project.md)

## Features

- **Chat interface** — conversational queries with quick-prompt starters, loading and error states, auto-scrolling message history.
- **Structured search panel** — filter candidates by skill and minimum experience alongside the chat.
- **Server-side proxy routes** — Next.js API routes forward chat and search requests to the backend service, keeping the browser on one origin.

## Architecture

```mermaid
flowchart LR
    B[Browser] --> NX[Next.js app<br/>HiraChatbot component]
    NX --> PR[/api/chat · /api/employees/search<br/>proxy routes/]
    PR --> BE[Hira backend<br/>FastAPI RAG service :8000]
```

## Workflow and verification

```mermaid
flowchart TD
    A(["Enter a talent request"]) --> B["Choose the search mode"]
    B --> C{"Chat mode?"}
    C -->|Yes| D["Send a conversational query"]
    C -->|No| E["Submit structured filters"]
    style A fill:#164e63,color:#fff,stroke:#0891b2
    style C fill:#fef3c7,color:#78350f,stroke:#b45309
```

**Suggested check** — Inspect the two route handlers with a test backend. Confirm filters arrive as separate fields and that an expired session cannot leave an earlier candidate list visible as a new result.

## Tech stack

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS 3 · Lucide icons

## Getting started

The app lives in the `hira/` subdirectory. Start the Hira backend first (FastAPI on port 8000), then:

```bash
cd hira
npm install
npm run dev        # http://localhost:3000
```

The proxy routes currently target `http://localhost:8000`; update the backend URL in `hira/src/app/api/` (or move it to an environment variable) for other environments.

## Project structure

```
hira/src/app/          page + api/chat and api/employees/search proxy routes
hira/src/components/   HiraChatbot.tsx (chat + structured search UI)
test.py                small local helper script
```

## Status & limitations

- Companion repo: **Hira_BackendSchema** (FastAPI + FAISS + local LLM). The UI does nothing useful without it running.
- Known issue to fix: the chat component fetches `/chat` and `/employees/search` directly, while the proxy routes live under `/api/...` — align the fetch paths with the proxy routes.
- Older Next.js/React versions than the other front ends here; an upgrade pass is worthwhile before showcasing.
