# DESIGN.md — Haulway Express Truck Centers

## Visual World
Heavy-duty service manual and interstate wayfinding aesthetic for 24/7 commercial Class 8 truck repair and parking along I-40 and I-55 near Memphis.

## Core Tokens
- **Ground:** `#F2F4F0` (`--ground`), `#FFFFFF` (`--surface`), `#E6EAE3` (`--surface-recessed`)
- **Ink:** `#14191D` (`--ink`), `#39444C` (`--ink-secondary`), `#4F5D66` (`--ink-muted`)
- **Locked Accent (Highway Guide Green):** `#0B5B3E` (`--accent`), `#084730` (`--accent-hover`), `#E4EFE9` (`--accent-tint`), `#8EBAA7` (`--accent-border`)
- **Semantic States:** Caution/Demo Amber `#7D4702` on `#FBF2E0`; Error `#942018` on `#FCEBE9`
- **Rules & Radii:** `#C5CCC4` hairline, `#1C2429` structural rule; `0px` sharp industrial corners across cards, buttons, inputs, badges, and frames
- **Typography (Self-Hosted WOFF2):**
  - Display: `"Barlow Condensed"` (400/700)
  - Body: `"Barlow"` (400/700), `1rem / 1.56`
  - Technical / Data (`tabular-nums`): `"JetBrains Mono"` (400/700) — reserved strictly for service codes (`SYS-*`), highway exits, coordinates, phones, and specs
- **Icons:** Official Phosphor `regular` SVGs inlined from `assets/icons/` (uniform stroke/fill, `currentColor`)
- **Imagery Provenance:** `assets/images/provenance.json` (4 bespoke WebP photographs via `image-generator`)
