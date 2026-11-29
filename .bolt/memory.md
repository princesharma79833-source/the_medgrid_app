# Project memory

## Product intent & audience

- Vite + React web app displaying doctor/medical practitioner records in a card-based layout.
- Records are synthetic (mock data); app is intentionally transparent about that.
- Goal: make doctor profiles feel interactive, engaging, and explorable rather than plain data blocks.

## Brand personality & voice

- Warm, approachable, human — "loving" and inviting tone per user direction.
- Honest and transparent about synthetic/demo data; no pretense of real records.

## Visual design & UX direction

- Doctor cards redesigned with:
  - Colorful gradient identity header per card.
  - Specialty tags and registry tags as visual chips/badges.
  - Verification details made clearer and more prominent.
  - Hover motion/affordances to signal clickability.
  - "View details" interaction opens a polished profile detail panel (modal or side panel).
- Layout uses card grid; each card functions as a mini-profile, not a flat data row.
- Prefer rich visual hierarchy (color, spacing, tags) over dense text.
- Interactions should reward exploration: hover states, click-to-expand, smooth transitions.

## Decisions, constraints & rationale

- Framework: Vite + React.
- Card redesign chosen over plain block layout to increase engagement and clickability.
- Detail panel pattern chosen to keep cards compact while allowing deeper exploration on demand.
- A JSX brace mismatch bug was introduced during the redesign and fixed; verify JSX syntax carefully when editing card/section components.
- App builds successfully after fixes.

## Open questions & assumptions

- Exact data fields per doctor record not fully confirmed (specialty, registry, verification status inferred from redesign).
- Detail panel implementation (modal vs. side drawer) not specified; assumed modal/panel.
- No backend or real data source assumed; records are static/mock.
- Accessibility requirements (ARIA, keyboard nav for detail panel) not yet discussed.