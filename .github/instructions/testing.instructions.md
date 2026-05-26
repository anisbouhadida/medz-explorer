---
description: 'Use when writing or updating Angular unit tests, component specs, service specs, Vitest tests, or TestBed-based tests in this workspace. Covers standalone components, Apollo mocks, signals, rxResource, and DOM assertions.'
applyTo: 'src/**/*.spec.ts'
---

# Testing Guidelines

- This workspace runs unit tests through Angular CLI with Vitest globals. Keep specs compatible with `npm test` and the existing `TestBed` setup.
- Import standalone components directly in `TestBed.configureTestingModule({ imports: [...] })` instead of declaring NgModules.
- When a component uses Angular Material or animated primitives, add `NoopAnimationsModule` unless the test intentionally exercises animations.
- Prefer behavior tests over extra `should create` coverage. Verify rendered output, state transitions, and user-visible behavior.
- For async component setup, call `await fixture.whenStable()` after creating the fixture when signals, resources, router work, or async bindings are involved.
- Use `fixture.detectChanges()` deliberately when the test needs an explicit render pass. Do not rely on it as a substitute for waiting on async work.
- Mock injected services with realistic return shapes. For Apollo-backed code, return an object that matches the service contract, including `valueChanges` observables where applicable.
- When mocking a service method, preserve type compatibility with `ReturnType<Service['methodName']>` when practical so test doubles stay aligned with production APIs.
- Query the DOM through stable selectors or semantic structure. Reuse existing `data-testid` hooks when present instead of brittle text-only selectors.
- For service specs, verify the observable or Apollo call contract that matters to the caller rather than only asserting that the service instantiates.
- For signal or `rxResource()` driven components, assert the resulting UI state after input changes or mocked emissions instead of testing internal implementation details.
- Keep mocks small but honest: include only the fields the test needs, but avoid placeholder empty objects when the code under test may call into them.
