# features

One folder per business domain (for example `institutions`, `students`, `attendance`, `fees`). **A domain folder is created only when its roadmap phase starts** (D-005).

Layout of a domain:

```
features/<domain>/
├─ components/     domain UI
├─ server/         queries.ts, actions.ts — start with `import "server-only"`
├─ schemas.ts      input/output validation
├─ types.ts
└─ index.ts        public surface; other features import only from here
```

Rules:

- Every server query and action is scoped to the current institution (D-003) and checks permissions before mutating.
- Server Actions validate input, then check tenant and permission, then mutate.
- Do not reach into another feature's internals; use its `index.ts`.
