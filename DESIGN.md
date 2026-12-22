---
version: "DESIGN.md Pro"
name: Warrior Club KSA — Light Editorial Athletic System
description: "A calm, light-first monochrome athletic editorial system inspired by Nike, OpenAI, and Ramp. Built on pure white paper (#ffffff), one warm-stone utility surface (#f6f5f3), deep ink black (#111111) typography and pill CTAs, and razor-thin 1px hairlines (#e6e4e0). The Warrior Club crest gold (#c69039) appears with strict surgical restraint (<=5% of UI: thin active underlines and subtle markers only), letting editorial photography and crisp typography carry the brand without visual clutter or repetitive marketing sections."

colors:
  canvas: "#ffffff"
  surface-soft: "#f6f5f3"
  surface-hover: "#eeece8"
  ink: "#111111"
  ink-muted: "#575551"
  ink-subtle: "#86837d"
  hairline: "#e6e4e0"
  hairline-strong: "#cfccc6"
  primary: "#111111"
  primary-hover: "#2b2b2b"
  on-primary: "#ffffff"
  brand-gold: "#c69039"
  brand-gold-soft: "rgba(198, 144, 57, 0.12)"
  whatsapp: "#157f3d"
  whatsapp-hover: "#126b33"
  error: "#c92a2a"
  overlay: "rgba(17, 17, 17, 0.56)"

typography:
  display-xl:
    fontFamily: "IBM Plex Sans Arabic, Inter, system-ui, sans-serif"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: -1.4px # Overridden to 0px on [dir="rtl"]
  heading-lg:
    fontFamily: "IBM Plex Sans Arabic, Inter, system-ui, sans-serif"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.22
    letterSpacing: -0.6px # Overridden to 0px on [dir="rtl"]
  heading-md:
    fontFamily: "IBM Plex Sans Arabic, Inter, system-ui, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.30
    letterSpacing: -0.2px
  body:
    fontFamily: "IBM Plex Sans Arabic, Inter, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0px
  body-sm:
    fontFamily: "IBM Plex Sans Arabic, Inter, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0px
  label:
    fontFamily: "IBM Plex Sans Arabic, Inter, system-ui, sans-serif"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.20
    letterSpacing: 0px

rounded:
  none: 0px
  sm: 8px
  md: 12px
  lg: 18px
  full: 9999px

spacing:
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 84px
  container: 1180px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    padding: 12px 24px
  button-secondary:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: 12px 22px
  button-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline-strong}"
    rounded: "{rounded.full}"
    padding: 11px 22px
  unified-hub:
    backgroundColor: "{colors.surface-soft}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.lg}"
    padding: 32px
  data-row:
    backgroundColor: "transparent"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.none}"
    padding: 16px 0px
---

## Overview

A calm, confident light-first athletic editorial system drawing directly from **Nike** (crisp white canvas, pure black pill CTAs, gallery photography), **OpenAI** (quiet editorial reading rhythm, monochrome chrome), and **Ramp** (compact unified interactive hubs that present dense schedules and pricing in a single glance instead of sprawling sections).

## Principles
- **White Canvas First**: `#ffffff` ground with `#f6f5f3` stone grouping panels and `1px` `#e6e4e0` rules. Zero drop shadows.
- **Restrained Logo Accent**: Warrior Gold (`#c69039`) is strictly reserved for small active markers and subtle accents (under 5% of viewport) — never large solid buttons or noisy borders.
- **Consolidated Information Architecture**: Group related details (Disciplines + Coaches, Age Groups + Timetable, 3-Day vs 6-Day Pricing Matrix) into unified tabbed/table hubs so zero information is lost while page height stays tight and scannable.
- **Arabic RTL Native**: Zero negative letter-spacing on Arabic text, `IBM Plex Sans Arabic`, CSS Logical Properties everywhere, `tabular-nums` for times and SAR prices.
