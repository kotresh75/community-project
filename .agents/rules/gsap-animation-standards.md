# GSAP Animation & Motion Engineering Rules

Follow these mandatory rules whenever writing or updating animations with GSAP (`gsap` + `@gsap/react`):

## 1. React Lifecycle & Cleanup (`@gsap/react`)
- **Always use `useGSAP()`:** Never run `gsap.to` / `gsap.from` / `gsap.timeline` inside raw `useEffect` or `useLayoutEffect`. Use `useGSAP(..., { scope: containerRef })` so React 18 Strict Mode cleanup is automatic.
- **Top-Level Plugin Registration:** Call `gsap.registerPlugin(useGSAP, ...)` once at module scope, never inside a component render function.
- **Event Handler Safety:** Wrap all GSAP calls triggered inside `onClick`, `onMouseEnter`, or callbacks with `contextSafe()`.

## 2. Performance & Compositor-Only Properties
- **Hardware-Accelerated Properties Only:** Animate only `x`, `y`, `scale`, `rotation`, `opacity`, `autoAlpha`, and SVG `strokeDashoffset`. Never animate layout-triggering properties (`width`, `height`, `top`, `left`, `margin`, `padding`).
- **Pointer Tracking:** Use `gsap.quickTo()` or `gsap.quickSetter()` for continuous high-frequency events (`mousemove`, `pointermove`).

## 3. Accessibility & Reduced Motion (WCAG 2.1 AA)
- **Respect `prefers-reduced-motion`:** Wrap looping, parallax, and `ScrollTrigger` animations in `gsap.matchMedia()` checking `(prefers-reduced-motion: reduce)` and `(prefers-reduced-motion: no-preference)`. When reduced motion is active, disable `scrub`/looping motion and reveal elements cleanly with `gsap.set()`.
- **Manual Pause Control:** Looping ambient or showcase animations must include an accessible Play/Pause `<button>` (`min-height: 44px`, `aria-pressed`) that pauses/resumes the timeline.
- **Semantic Controls & SVG a11y:** Decorative SVGs must have `aria-hidden="true"`. Interactive switching must be operable via keyboard-focusable `<button>` elements with `.focus-ring` (`:focus-visible`).

## 4. Alignment with Project Rules
- Combine with `.agents/rules/web-design-ui-ux.md` (8pt spacing grid, `#F8FAFC`/`#FFFFFF` light-surface parity, mobile-first `375px` zero horizontal overflow) and `.agents/rules/no-dummy-data.md` (zero fake/hardcoded metrics).
