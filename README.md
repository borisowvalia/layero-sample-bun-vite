# layero-sample-bun-vite

A minimal **Vite + React + TypeScript** SPA whose only distinguishing feature is
its package manager: **[Bun](https://bun.sh)**. A committed `bun.lockb` makes
Layero's detector pick `bun`, so the build runs:

```
bun install --frozen-lockfile   # through the verdaccio mirror (.npmrc pinned)
bun run build                    # → dist/
```

It exists to exercise Layero's **static** bun build path end-to-end
(builder `v101`): bun package-manager detection, the verdaccio registry pin for
bun (`bun` ignores `npm_config_registry`), and `dist/` upload + serve.

Sibling: [`layero-sample-bun-elysia`](../../sample-runtimes/layero-sample-bun-elysia)
covers the **runtime** bun path (Elysia → `node_web` on runtime-builder `v14`).

## Local dev

```
bun install
bun run dev      # http://localhost:5173
bun run build    # → dist/
```
<!-- queue-drain-test 22:19:02 -->
<!-- burst2 22:20:25 -->
