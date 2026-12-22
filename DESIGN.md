---
version: "DESIGN.md Pro"
name: Warrior Club KSA Design System
description: "A nocturnal combat-luxury design language crafted for Warrior Club (Saihat, Eastern Province, KSA). Anchored on warm obsidian surfaces (#070605 -> #110e0b -> #191511 -> #221d17), razor-thin 1px bronze-obsidian hairlines (#2b241c), crisp warm-bone typography (#f8f5f0), and Warrior Gold (#ebb262) extracted directly from the club crest as the single signal accent. Built natively for bilingual Arabic (RTL) and English (LTR) with zero drop shadows, anti-boxing hairline rhythm, tabular numbers for timetables and memberships, and full-bleed kinetic combat photography."

colors:
  primary: "#ebb262"
  primary-hover: "#edc98c"
  primary-deep: "#cba86e"
  on-primary: "#070605"
  canvas: "#070605"
  surface-1: "#110e0b"
  surface-2: "#191511"
  surface-3: "#221d17"
  hairline: "#2b241c"
  hairline-strong: "#423629"
  ink: "#f8f5f0"
  ink-muted: "#c8c0b4"
  ink-subtle: "#8c8275"
  ink-faint: "#5e564c"
  semantic-success: "#2ea043"
  semantic-error: "#e5484d"
  semantic-overlay: "rgba(7, 6, 5, 0.84)"

typography:
  display-xl:
    fontFamily: "IBM Plex Sans Arabic, Barlow Condensed, Inter, system-ui, sans-serif"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -1.4px # Overridden to 0px on [dir="rtl"]
  display-lg:
    fontFamily: "IBM Plex Sans Arabic, Barlow Condensed, Inter, system-ui, sans-serif"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.9px # Overridden to 0px on [dir="rtl"]
  heading-md:
    fontFamily: "IBM Plex Sans Arabic, Inter, system-ui, sans-serif"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.4px # Overridden to 0px on [dir="rtl"]
  heading-sm:
    fontFamily: "IBM Plex Sans Arabic, Inter, system-ui, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.32
    letterSpacing: 0px
  body-lg:
    fontFamily: "IBM Plex Sans Arabic, Inter, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.60
    letterSpacing: 0px
  body:
    fontFamily: "IBM Plex Sans Arabic, Inter, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.60
    letterSpacing: 0px
  body-sm:
    fontFamily: "IBM Plex Sans Arabic, Inter, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.50
    letterSpacing: 0px
  eyebrow:
    fontFamily: "IBM Plex Sans Arabic, Inter, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.30
    letterSpacing: 1.2px # Overridden to 0px on [dir="rtl"]
  button:
    fontFamily: "IBM Plex Sans Arabic, Inter, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.20
    letterSpacing: 0px
  tabular-metric:
    fontFamily: "IBM Plex Sans Arabic, JetBrains Mono, monospace"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.10
    letterSpacing: 0px

rounded:
  none: 0px
  xs: 2px
  sm: 4px
  md: 6px
  lg: 10px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  3xl: 64px
  section: 104px
  container: 1240px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 13px 24px
  button-secondary:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline-strong}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 13px 24px
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    borderColor: "{colors.hairline}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 10px 16px
  nav-bar:
    backgroundColor: "rgba(7, 6, 5, 0.90)"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    height: 76px
  discipline-panel:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.md}"
    padding: 28px
  pricing-card:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.md}"
    padding: 28px
  pricing-card-featured:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    borderColor: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: 28px
  schedule-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.none}"
    padding: 18px 0px
  faq-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.none}"
    padding: 22px 0px
  product-card:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.md}"
    padding: 20px
  input-field:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline-strong}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 12px 16px
  trial-modal:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline-strong}"
    rounded: "{rounded.lg}"
    padding: 36px
---

## Overview

Warrior Club KSA's web system is a disciplined, high-contrast **Nocturnal Combat Luxury** stage inspired by the precision of `Lamborghini`, `Linear`, and `Nike`. Every color token is harvested directly from the club crest: warm obsidian black (`{colors.canvas}`, `#070605`), three calibrated dark bronze-obsidian surface lifts (`{colors.surface-1}` through `{colors.surface-3}`), bone-white typography (`{colors.ink}`), and Warrior Gold (`{colors.primary}`, `#ebb262`) reserved strictly for primary conversion actions, active states, and key discipline markers.

**Key Characteristics:**
- Warm obsidian surface stepping (`#070605 -> #110e0b -> #191511 -> #221d17`) with `1px` bronze-tinted hairlines — zero muddy drop shadows.
- Crisp geometric `4px–6px` corners reflecting athletic discipline (no mushy bubbles, no pulsing pill badges above headlines, no gradient text clichés).
- Anti-boxing rhythm: timetables, coach credentials, and FAQs breathe on open canvas separated by `1px` horizontal rules instead of repetitive nested boxes.
- Native bilingual architecture: first-class Arabic (`RTL`, `IBM Plex Sans Arabic`, zero negative letter-spacing) paired with athletic English (`LTR`, `Barlow Condensed` display + `Inter` UI).
- Tabular numeric discipline (`tabular-nums`) across all class times, age ranges, and SAR membership pricing.

## Colors

### Brand & Accent
- **Warrior Gold** (`{colors.primary}` — `#ebb262`): Primary CTAs ("احجز 3 أيام مجاناً" / "Claim 3-Day Trial"), active filter underlines, key section index rules.
- **Bright Gold** (`{colors.primary-hover}` — `#edc98c`): Hover state on primary buttons and focused highlights.
- **Brushed Gold** (`{colors.primary-deep}` — `#cba86e`): Subtle decorative markers, metadata tags, secondary gold strokes.
- **Obsidian on Gold** (`{colors.on-primary}` — `#070605`): Crisp high-contrast label ink on gold buttons.

### Surface
- **Obsidian Canvas** (`{colors.canvas}` — `#070605`): Global page background.
- **Arena Slate** (`{colors.surface-1}` — `#110e0b`): Standard cards, pricing tiers, form panels, product tiles, footer band.
- **Elevated Obsidian** (`{colors.surface-2}` — `#191511`): Featured membership tier, input backgrounds, hovered interactive rows, secondary buttons.
- **Active Surface** (`{colors.surface-3}` — `#221d17`): Active toggle tabs, pressed states, product hover stages.

### Hairlines & Text
- **Hairline** (`{colors.hairline}` — `#2b241c`): 1px structural dividers, schedule rules, FAQ dividers, default card strokes.
- **Strong Hairline** (`{colors.hairline-strong}` — `#423629`): Input borders, secondary button borders, modal frames.
- **Bone Ink** (`{colors.ink}` — `#f8f5f0`): Headlines, primary copy, prices, active labels.
- **Stone Muted** (`{colors.ink-muted}` — `#c8c0b4`): Body descriptions, coach bios, FAQ answers.
- **Bronze Subtle** (`{colors.ink-subtle}` — `#8c8275`): Secondary metadata, table column captions, timestamps.

## Typography

### Font Family
- **Arabic (RTL)**: `IBM Plex Sans Arabic` (weights 400, 500, 600, 700) — engineered clarity for both monumental display headlines and dense class schedules.
- **English (LTR)**: `Barlow Condensed` (600, 700) for kinetic athletic display headlines; `Inter` (400, 500, 600, 700) for UI and reading copy.
- **Numeric / Technical**: `font-variant-numeric: tabular-nums` enforced across all prices (`SAR` / `ر.س`), schedules (`3:00 – 3:45`), and phone numbers (`dir="ltr"`).

### Principles
- Arabic text ALWAYS keeps `letter-spacing: 0` to protect cursive glyph joining; visual tension comes from scale contrast (`64px` display vs `16px` body) and tight line-height (`1.12–1.25`).
- Eyebrows in Arabic use a leading `2px` gold inline-start bar + `12px` weight `600` rather than uppercase transforms.

## Layout

### Spacing System
- Strict `8px` base scale (`4px` micro steps), `1240px` max container width, `680px` reading measure for FAQ and narrative copy, `88px–104px` vertical spacing between sections.

### Responsive Strategy
- **Desktop (`>= 1024px`)**: Full horizontal navigation bar, 2-to-4 column grids, split hero composition.
- **Tablet (`768px–1023px`)**: 2-column grids, compact schedule table.
- **Mobile (`< 768px`)**: Single-column stacking, slide-down navigation drawer, touch targets `>= 44px`, horizontal-safe schedule cards.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat on `{colors.canvas}` (`#070605`) | Page ground, FAQ rows, schedule tables |
| 1 | `{colors.surface-1}` + `1px {colors.hairline}` | Pricing cards, coach profiles, product cards, footer |
| 2 | `{colors.surface-2}` + `1px {colors.hairline-strong}` | Inputs, featured tier, active filters |
| 3 | `{colors.semantic-overlay}` backdrop blur + `{colors.surface-1}` | 3-Day Free Trial modal, Media lightbox |

## Shapes

- Sharp, disciplined athletic geometry: `4px` on buttons & inputs, `6px` on cards & media tiles, `10px` max on the trial modal, `0px` on full-bleed bands and hairline-ruled tables.

## Do's and Don'ts

### Do
- Keep Warrior Gold (`#ebb262`) scarce so primary CTAs ("احجز 3 أيام مجاناً" / "اطلب عبر واتساب") command immediate attention.
- Use CSS Logical Properties (`padding-inline`, `margin-inline`, `border-inline-start`, `inset-inline-end`) everywhere so Arabic RTL and English LTR mirror seamlessly.
- Show real club times, age brackets, coach names, and SAR prices with `tabular-nums`.

### Don't
- Don't add neon purple, glowing borders, gradient headline text, or pulsing pill badges above titles.
- Don't apply negative `letter-spacing` to Arabic text.
- Don't wrap FAQ rows or schedule entries in heavy bordered card boxes; separate them with `1px` hairlines.
- Don't display the club logo inside a white rectangle on dark backgrounds — always render the transparent-cutout crest.
