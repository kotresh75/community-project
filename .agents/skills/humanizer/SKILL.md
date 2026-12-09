---
name: humanizer
description: >-
  Keez Humanizer (keez97/humanizer) style workflow focusing on document architecture,
  sentence cadence, and eliminating repetitive phrasing across whole sections when drafts
  feel overly uniform.
---

# Keez Humanizer Skill (`keez97/humanizer`)

Improve document-level flow, rhythm, and natural readability across multi-section reports and documentation.

## 1. Document Architecture & Section Flow
- **Vary paragraph roles:** Do not start every section with the same "topic sentence -> 3 bullets -> summary sentence" template.
- **Lead with the point:** State what the section establishes or proves in the first sentence, then support it with concrete evidence.
- **Merge redundant micro-sections:** If two adjacent subsections repeat the same fact, combine them or differentiate their scope clearly.

## 2. Cadence & Sentence Variety
- **Mix sentence lengths:** Pair concise declarative sentences (8–14 words) with medium explanatory sentences (18–26 words). Avoid walls of uniform 22-word sentences.
- **Vary sentence openings:** Check consecutive sentences and paragraphs for repeated starters (*"The system..."*, *"Additionally,..."*, *"This module..."*).
- **Use active voice by default:** Name the component or actor (*"FastAPI routes `/api/*` requests to SQLite"* instead of *"Requests are routed by the backend"*).

## 3. Whole-Document Pass
1. Scan headings and first lines of every paragraph for repetitive structure.
2. Break monotonous bullet lists into short prose where prose reads more naturally, and keep tables/bullets for genuinely comparative or test data.
3. Read each section aloud mentally: if two sentences sound templated, rewrite one to sound like a human engineer explaining their own work.
