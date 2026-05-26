---
description: 'Use when working on the Angular application UI, layout, feature components, GraphQL-backed screens, or app architecture in src/app. Covers signals, rxResource, service boundaries, and Medz Explorer design constraints.'
applyTo: 'src/app/**/*.{ts,html,css}'
---

# Application Guidelines

- Treat `src/app/app.ts` as the composition root. New application behavior should usually land in feature, layout, shared model, or shared service slices instead of bloating the root component.
- Prefer feature-local state with `signal()`, `computed()`, and `rxResource()` as shown by `src/app/features/medicine/medicine-search/medicine-search.ts`.
- If async data comes from Apollo or RxJS, bridge it into signals or resource state. Do not rely on plain fields updated from subscriptions.
- Keep GraphQL operations inside the owning service in `src/app/shared/service/api`. Components should consume typed service APIs, not inline GraphQL documents.
- Reuse shared domain types from `src/app/shared/model` before introducing component-local duplicates.
- For component edits, keep logic in the `.ts` file, markup in the `.html` file, and styling in the `.css` file.
- Use `ChangeDetectionStrategy.OnPush`, `inject()`, and Angular control flow (`@if`, `@for`, `@switch`) on touched components.
- When adding routes, keep them lazy-load friendly and avoid coupling layout components directly to data-fetching concerns.
- For visual work, follow [DESIGN.md](../../DESIGN.md): deep blue identity, tonal surfaces instead of divider lines, generous spacing, soft elevation, and accessible contrast.
- Preserve the existing stack of Angular Material primitives plus Tailwind utility classes instead of replacing one system with the other.
