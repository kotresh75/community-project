# Impeccable Design & Anti-Pattern Rules

All frontend components and pages must pass these **Impeccable (`impeccable.style`)** quality gates alongside `web-design-ui-ux.md`:

## 1. Zero "AI Slop" Anti-Patterns
- **No Generic Purple/Violet Gradients:** Never use default purple-to-indigo SaaS gradients. Stick to the project's civic palette (`#0B2545` Deep Navy, `#059669` Civic Emerald, `#F8FAFC` Slate Canvas, `#FFFFFF` Elevated Surfaces).
- **No Card-in-Card Nesting:** Avoid nesting bordered cards inside bordered cards. Use whitespace, subtle background shifts, or hairline dividers (`#E2E8F0`) to separate sections.
- **No Grey Text on Tinted Backgrounds:** Never place neutral slate grey (`#64748B` / `#94A3B8`) over colored/tinted fills. Use high-contrast dark ink (`#0F172A`), deeper same-hue text, or translucent white on dark surfaces.
- **No Headline Word-Color Gimmicks or All-Caps Spam:** Keep headlines unified; reserve uppercase micro-labels strictly for genuine section kickers.

## 2. Craft, Rhythm & Hardening
- **Typography Discipline:** Use the project's paired font stack (`Space Grotesk` for headings, `Plus Jakarta Sans` for body) and maintain comfortable reading measure (`45–75ch`).
- **Distill Visual Noise:** Remove redundant icons, duplicate badges, and decorative clutter that competes with the primary user action.
- **Harden for Multilingual & Mobile (`375px`):** Every layout must handle longer regional translations (Kannada, Hindi, Tamil, Telugu, etc.) with wrapping/flexibility and zero horizontal overflow.
