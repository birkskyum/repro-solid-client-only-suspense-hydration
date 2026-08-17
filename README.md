# Top-level fragment hydration mismatch reproduction

Minimal reproduction for a hydration mismatch when a client-only component and a suspending route are siblings in an app-level fragment.

## Reproduce

```sh
pnpm install
pnpm dev
```

Open <http://localhost:4175> and check the browser console.

Expected: the client-only component mounts and the route displays `loaded` after one second.

Actual: hydration reports an error similar to the following and clears the app:

```text
Error: Hydration Mismatch. Unable to find DOM nodes for hydration key: ...
<p></p>
```

## Controls

Either of these changes prevents the mismatch:

- Wrap the two children in `src/app.tsx` in a real DOM element such as `<div>` instead of the top-level fragment.
- Make the route synchronous by replacing the resource read in `src/routes/index.tsx` with static JSX.

The reproduction uses only SolidStart's built-in `clientOnly` helper and a plain Solid `createResource`; it does not use TanStack Query.

Pinned versions:

- `@solidjs/start@2.0.0`
- `@solidjs/router@1.0.0`
- `solid-js@1.9.15`
- `vite@8.2.1`
