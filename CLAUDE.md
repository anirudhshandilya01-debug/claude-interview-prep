# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start      # Start the Express server (node src/app.js)
npm test       # Run Jest test suite
```

To run a single test file: `npx jest path/to/file.test.js`

## Architecture

This is a minimal Express 5 REST API using CommonJS modules. All application logic lives in `src/app.js`, which exports the Express `app` instance (no server listen call) — this pattern keeps the app testable via Supertest without port conflicts.

**Data layer**: in-memory `USERS` array; not persisted across restarts.

**Known bug**: `GET /users/:id` compares `req.params.id` (string) to numeric `id` fields with `===`, so lookups always miss. Fix with `Number(req.params.id)`.

**Testing**: Jest + Supertest. Place test files alongside source files or in a `__tests__/` directory — Jest picks them up automatically. Import the exported `app` into tests and pass it to `supertest(app)`.

## Coding Style
- Use ES6 syntax.
- Always validate request bodies for POST/PUT endpoints.