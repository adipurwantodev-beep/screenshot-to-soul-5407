# Biogas Educational App

Build the requested beginner-friendly, mobile-first learning app at `/`, using the supplied brief as the source of truth.

## Experience
- Replace the starter screen with a branded home dashboard and five-section navigation: Home, Learn, Calculate, Explore, and Safety.
- Add all 12 learning chapters, searchable lesson content, a 50+ question quiz library, a searchable 50+ term glossary, progress tracking, bookmarks, and a dedicated always-accessible safety center.
- Provide interactive digestion stages and system/component explainers with local diagrams, plus production and mixed-feedstock calculators with educational assumptions, comparisons, history, and reset/delete actions.
- Persist user progress, quiz history, bookmarks, calculations, scenarios, and preferences in versioned local storage with safe defaults.
- Apply the requested forest-green/sage palette and local illustrations, with responsive layouts and meaningful per-page metadata.

## Offline and validation
- Add installable standalone-app metadata and guarded generated service-worker support so the published app can reopen without network access; keep preview/dev contexts free of service-worker registration.
- Validate the core lesson, quiz, search, save/delete, calculator, and responsive navigation flows, then check the latest build diagnostics and project tests.

## Technical approach
- Keep the app frontend-only with bundled educational content; use no backend or external runtime APIs.
- Use TanStack file routes for distinct content pages where appropriate and a shared app shell for section navigation. Keep all browser storage and service-worker interactions in client-side effects or event handlers.
