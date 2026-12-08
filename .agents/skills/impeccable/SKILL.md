---
name: impeccable
description: >-
  High-craft frontend design skill based on Impeccable (impeccable.style by Paul Bakaus). Eliminates generic "AI slop" (purple-blue gradients, card-in-card nesting, grey-on-color text, monotonous icon-tile grids, default Inter monoculture) and enforces intentional typography, perceptual color discipline, spatial rhythm, and pre-ship critique/audit/polish/harden workflows.
---

# Impeccable Frontend Craft Skill

This skill adapts the **Impeccable** (`impeccable.style`) design system and anti-pattern engine to eliminate generic AI UI defaults and deliver intentional, production-grade interfaces.

---

## 1. Anti-Pattern Detector (Never Ship "AI Slop")

Before finalizing any screen, component, or animation, reject these common failure modes:

1. **Typography Monoculture & Clichés:**
   - Do not fall back to generic `Inter` / `Arial` / `system-ui` when project display/body fonts (`Space Grotesk` + `Plus Jakarta Sans`) are configured.
   - Do not color one random word in a headline just to look "designed."
   - Do not overuse `uppercase` + wide letter-spacing on every label or badge.
2. **Color & Surface Crutches:**
   - Never use generic purple-to-blue or violet-to-indigo gradients over white backgrounds.
   - Never place neutral grey text on colored or tinted backgrounds (use translucent white `rgba(255,255,255,0.85)` or a deeper hue of the same tint).
   - Avoid **card-in-card nesting** (cards wrapped inside cards with redundant borders/shadows). Use spacing, hairline dividers, or subtle surface contrast instead.
3. **Layout & Motion Monotony:**
   - Avoid sterile 3-column feature grids where every card has the exact same rounded-square icon tile, bold title, and 2-line blurb.
   - Avoid repetitive staggered scroll-up fade clichés. Use purposeful focal points, polarized density (clean negative space vs. structured data density), and functional motion.

---

## 2. The Impeccable Refinement Workflow

Use these targeted lenses when creating or reviewing UI:

1. **`shape` (Architecture First):** Define user intent, primary action, and visual focal point before styling.
2. **`distill` (Remove Clutter):** Strip redundant badges, duplicate labels, and unnecessary wrapper boxes.
3. **`typeset` (Typographic Rhythm):** Establish clear contrast between display headings, body copy (`45–75ch` measure), and metadata using weight and scale rather than extra borders.
4. **`colorize` (Cohesive Palette):** Anchor the UI in neutral light surfaces (`#F8FAFC`, `#FFFFFF`) with deliberate semantic accents (`#0B2545` Navy, `#059669` Emerald, `#D97706` Amber, `#2563EB` Cobalt) and WCAG AA contrast (`>= 4.5:1`).
5. **`audit` & `critique` (Severity Check):** Inspect for cramped spacing, skipped heading levels, missing focus rings, and non-responsive widths (`375px` mobile check).
6. **`harden` & `polish` (Edge-Case Readiness):** Verify long translated strings (10 Indian regional languages), empty/loading/error states, and zero horizontal overflow before building.
