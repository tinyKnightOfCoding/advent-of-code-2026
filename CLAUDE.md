This project uses Node (version pinned in `mise.toml`), npm, TypeScript 7 and Vitest. Don't use Bun.

- Run TypeScript files with `node <file>.ts` (native type stripping; use erasable syntax only — no enums/namespaces).
- Tests: `npx vitest run` (or `npm test` for watch mode). Import `describe`/`test`/`expect` from `vitest`.
- Type check: `npm run typecheck` (`tsc --noEmit`).
- Relative imports use the `.ts` extension, e.g. `import { x } from './part1.ts'`.
