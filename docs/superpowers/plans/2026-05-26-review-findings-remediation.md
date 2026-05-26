# Review Findings Remediation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix the four concrete review findings by isolating each change on its own branch/worktree, then integrate the validated fixes back into the main working branch.

**Architecture:** Keep each finding independent at first: prerender/build handling, route wiring, filter wiring, and test realism each get their own worktree and branch. After each fix passes a focused validation, integrate the commits onto the main branch and rerun the combined build and test verification.

**Tech Stack:** Angular 21 standalone components, Angular Router, Apollo Angular, rxResource, Angular Material, Vitest via Angular CLI, git worktrees.

---

## Task 1: Repair prerender build behavior

**Files:**

- Modify: `src/app/app.ts`
- Modify: `src/app/app.html`
- Modify: `src/app/app.routes.ts`
- Modify: `src/app/app.routes.server.ts` or `src/app/app.config.server.ts` if needed by the chosen SSR-safe approach
- Test: `src/app/app.spec.ts`

- [ ] **Step 1: Write a failing test for SSR-safe shell composition**

  Add or update an app-level spec that proves the root shell can render without eagerly requiring GraphQL-backed content.

- [ ] **Step 2: Run the app spec to verify the new expectation fails**

  Run: `npm test -- --watch=false`
  Expected: the new app spec fails before the implementation change.

- [ ] **Step 3: Implement the minimal fix**

  Move the data-fetching search surface behind route-driven composition or another SSR-safe boundary so the root page can prerender without requesting `/graphql` during build.

- [ ] **Step 4: Run the narrow validation**

  Run: `npm test -- --watch=false`
  Expected: app-related tests pass.

- [ ] **Step 5: Run the production build**

  Run: `npm run build`
  Expected: build exits successfully without prerender `/graphql` failure.

## Task 2: Wire medicine details routing correctly

**Files:**

- Modify: `src/app/app.ts`
- Modify: `src/app/app.html`
- Modify: `src/app/app.routes.ts`
- Create or modify: route target under `src/app/features/medicine/`
- Test: `src/app/features/medicine/medicine-search/medicine-search.spec.ts`

- [ ] **Step 1: Write a failing navigation test**

  Add a behavior test that clicks or invokes the medicine details action and verifies the router has a matching route target instead of navigating into an empty config.

- [ ] **Step 2: Run the medicine-search spec to verify failure**

  Run: `npm test -- --watch=false`
  Expected: the navigation-focused test fails before route wiring is added.

- [ ] **Step 3: Implement the minimal route fix**

  Add a real route table and router outlet based composition, plus a minimal medicine details target that satisfies the existing navigation path.

- [ ] **Step 4: Run the narrow validation**

  Run: `npm test -- --watch=false`
  Expected: navigation tests pass.

## Task 3: Connect laboratory-holder filtering to request state

**Files:**

- Modify: `src/app/features/medicine/medicine-search/medicine-search.ts`
- Modify: `src/app/features/medicine/medicine-search/medicine-search.html`
- Test: `src/app/features/medicine/medicine-search/medicine-search.spec.ts`

- [ ] **Step 1: Write a failing filter behavior test**

  Add a test that selects a laboratory-holder option and verifies the outgoing search request includes the corresponding filter field.

- [ ] **Step 2: Run the medicine-search spec to verify failure**

  Run: `npm test -- --watch=false`
  Expected: the new filter test fails before signal and template wiring are added.

- [ ] **Step 3: Implement the minimal filter wiring**

  Introduce the missing signal state and template event handling so the selected laboratory holder participates in `MedicineSearchFilter` creation.

- [ ] **Step 4: Run the narrow validation**

  Run: `npm test -- --watch=false`
  Expected: the filter behavior test passes.

## Task 4: Make tests realistic enough to catch the regression paths

**Files:**

- Modify: `src/app/app.spec.ts`
- Modify: `src/app/features/medicine/medicine-search/medicine-search.spec.ts`
- Modify: `src/app/shared/service/api/medicine.spec.ts` if service contract coverage is needed

- [ ] **Step 1: Replace unrealistic GraphQL mock shapes with the actual connection contract**

  Update mocks to use `edges`, `pageInfo`, and `totalCount` so the tests exercise the same shape the component reads in production.

- [ ] **Step 2: Add regression coverage for the reviewed failure modes**

  Cover at least the route composition and the search connection shape so future regressions fail in tests.

- [ ] **Step 3: Run the narrow validation**

  Run: `npm test -- --watch=false`
  Expected: updated tests pass with realistic mocks.

## Integration Task: Cherry-pick the validated commits onto main

**Files:**

- Modify: current branch state via cherry-pick

- [ ] **Step 1: Review each branch diff and validation output**

- [ ] **Step 2: Cherry-pick the validated commits in a conflict-aware order**

- [ ] **Step 3: Run the full verification suite**

  Run: `npm test -- --watch=false && npm run build`
  Expected: tests and production build both succeed from the integrated branch.
