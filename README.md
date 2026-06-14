# CapCut Web

Production-oriented Bun monorepo foundation for a future browser-based video
editor.

## Requirements

- Bun 1.3 or newer

## Setup

```bash
bun install
cp .env.example .env
bun run dev
```

The web application runs at `http://localhost:3000` and the API runs at
`http://localhost:3001`. Check the API with `GET /health`.

## Commands

```bash
bun run dev
bun run build
bun run typecheck
bun run lint
bun run format:check
```

Environment defaults are safe for local development. Copy `.env.example` to
`.env.local` when local overrides are needed.
