# Project Guidelines

## Product Context

- This workspace is the Medz Explorer Angular application: medicine discovery UI plus API-facing documentation surfaces. Start with [README.md](../README.md) for product intent.
- Use [DESIGN.md](../DESIGN.md) for visual direction instead of inventing a new style language.

## Build And Test

- Install with `npm install`.
- Run the app with `npm start`.
- Build with `npm run build`.
- Run tests with `npm test`.
- The dev server proxies `/graphql` through `proxy.conf.json` to the backend on `http://localhost:8080`.

## Angular Conventions

- The app is Angular 21 with standalone components and SSR support. Keep changes compatible with the existing browser and server entry points.
- Prefer signals, `computed()`, and `rxResource()` for UI state. Avoid plain subscription-driven component fields for async data.
- Use `inject()` instead of constructor injection.
- Put host bindings in the `host` object, not `@HostBinding` or `@HostListener`.
- Use `ChangeDetectionStrategy.OnPush` for components you touch unless there is a concrete reason not to.

## Application Structure

- Keep page and layout composition in `src/app`, with reusable API types in `src/app/shared/model` and API access in `src/app/shared/service/api`.
- Follow the existing component split: logic in `.ts`, template in `.html`, styles in `.css`.
- Keep GraphQL documents and related types close to the owning service, following `src/app/shared/service/api/medicine.ts`.
- Favor small focused components and keep view models derived from signals instead of pushing formatting logic into templates.

## When Editing UI

- Preserve the current stack: Angular Material for primitives, Tailwind utilities for layout and spacing, and the Medz Ivory design language from [DESIGN.md](../DESIGN.md).
- Maintain accessibility: semantic structure, keyboard support, visible focus, and WCAG AA contrast.
