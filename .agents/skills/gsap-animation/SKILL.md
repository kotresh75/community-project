---
name: gsap-animation
description: >-
  Production-grade GSAP (GreenSock Animation Platform) + React animation engineering skill using @gsap/react (useGSAP), scoped timelines, contextSafe event handlers, ScrollTrigger, GPU-accelerated SVG motion, and prefers-reduced-motion accessibility via gsap.matchMedia(). Use whenever building or upgrading GSAP-powered UI, SVG, or scroll animations.
---

# GSAP + React Animation Engineering Skill

This skill codifies the official **GreenSock (GSAP)** and `@gsap/react` standards for building smooth, leak-free, accessible 60+ FPS animations in React + Vite applications.

---

## 1. Installation & One-Time Plugin Registration

Install both `gsap` and `@gsap/react`:
```bash
npm install gsap @gsap/react
```

Register plugins **once** at module top-level (never inside component render bodies):
```jsx
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);
```

---

## 2. Core React Integration (`useGSAP` + Scoped Containers)

Never use raw `useEffect` / `useLayoutEffect` for GSAP animations in React. Always use `useGSAP()` with a container `ref` scope so React 18 Strict Mode cleanup and selector scoping work automatically:

```jsx
import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function ExampleScene() {
  const container = useRef(null);

  useGSAP(() => {
    gsap.from('.anim-card', {
      opacity: 0,
      y: 24,
      duration: 0.5,
      stagger: 0.08,
      ease: 'power3.out'
    });
  }, { scope: container });

  return (
    <section ref={container}>
      <div className="anim-card">Card 1</div>
      <div className="anim-card">Card 2</div>
    </section>
  );
}
```

### State-Driven Updates
Pass state variables in `{ dependencies: [activeId], scope: container }` when animations must react to state changes:
```jsx
useGSAP(() => {
  gsap.to('.indicator', { x: activeIndex * 120, duration: 0.35, ease: 'power2.out' });
}, { dependencies: [activeIndex], scope: container });
```

### Event-Driven Animations (`contextSafe`)
Always wrap GSAP calls inside `onClick`, `onMouseEnter`, or other event handlers with `contextSafe()` so they are automatically tracked and reverted on unmount:
```jsx
const { contextSafe } = useGSAP({ scope: container });

const handlePulse = contextSafe(() => {
  gsap.fromTo('.node-ring', { scale: 0.9 }, { scale: 1.15, duration: 0.3, yoyo: true, repeat: 1 });
});
```

---

## 3. Performance Rules (60+ FPS)

1. **Compositor-Only Properties:** Animate `x`, `y`, `scale`, `rotation`, `opacity`, `autoAlpha`, and SVG `strokeDashoffset`. Avoid animating `width`, `height`, `top`, `left`, `margin`, or `padding` (which trigger layout reflows).
2. **High-Frequency Inputs (`quickTo`):** For `mousemove` or pointer-tracking effects, use `gsap.quickTo()` instead of creating new tweens per event tick.
3. **Timeline Reuse:** Build `gsap.timeline()` inside `useGSAP()` and store its reference in `useRef` if controlled externally (e.g., Play/Pause buttons).

---

## 4. Accessibility (`prefers-reduced-motion` + Screen Readers)

Always wrap non-trivial motion and `ScrollTrigger` timelines in `gsap.matchMedia()`:

```jsx
useGSAP(() => {
  const mm = gsap.matchMedia();

  mm.add(
    {
      reduceMotion: '(prefers-reduced-motion: reduce)',
      allowMotion: '(prefers-reduced-motion: no-preference)'
    },
    (context) => {
      const { reduceMotion } = context.conditions;

      if (reduceMotion) {
        gsap.set('.anim-target', { opacity: 1, x: 0, y: 0, clearProps: 'transform' });
        return;
      }

      gsap.timeline({ repeat: -1 })
        .to('.energy-orb', { x: 120, duration: 1.6, ease: 'none' });
    }
  );
}, { scope: container });
```

### SVG & Interactive Accessibility
- Decorative SVGs must carry `aria-hidden="true"` and `focusable="false"`.
- Functional SVGs must have `role="img"` and a descriptive `aria-label` (or `<title>`).
- Never rely solely on clicking SVG `<g>` elements—pair them with semantic `<button>` controls and visible `:focus-visible` outlines.
- Provide a user-facing **Pause / Play** control for looping animations (`timeline.pause()` / `timeline.resume()`).
