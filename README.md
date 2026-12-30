# Work Desk

Work Desk is an npm-workspaces monorepo with a Vue frontend and an Express
backend. Both workspaces share the root `node_modules` directory and the
root-level package scripts.

## Setup

Install dependencies from the repository root:

```sh
npm install
```

## Development

Run the backend and frontend together:

```sh
npm run dev
```

Or start either workspace independently:

```sh
npm run dev:backend
npm run dev:frontend
```

## Common scripts

```sh
npm run build                 # Build backend and frontend
npm run build:backend
npm run build:frontend
npm run typecheck             # Type-check both workspaces
npm run lint                  # Lint backend sources
npm run generate-api          # Regenerate frontend API client
```
