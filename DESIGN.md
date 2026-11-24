---
name: EduCore
description: Calm, navy-blue operating surface for running primary/basic schools, secondary/high schools and colleges/universities.
colors:
  background: "oklch(0.985 0.004 262)"
  foreground: "oklch(0.21 0.035 264)"
  card: "oklch(1 0 0)"
  primary: "oklch(0.4 0.13 262)"
  primary-foreground: "oklch(0.985 0.005 262)"
  secondary: "oklch(0.95 0.012 262)"
  muted: "oklch(0.955 0.008 262)"
  muted-foreground: "oklch(0.49 0.025 264)"
  accent: "oklch(0.94 0.022 258)"
  accent-foreground: "oklch(0.3 0.09 262)"
  border: "oklch(0.905 0.012 262)"
  input: "oklch(0.63 0.025 262)"
  ring: "oklch(0.55 0.17 258)"
  destructive: "oklch(0.53 0.2 27)"
  success: "oklch(0.5 0.12 152)"
  warning: "oklch(0.78 0.15 75)"
  warning-foreground: "oklch(0.27 0.06 60)"
  info: "oklch(0.5 0.12 232)"
  sidebar: "oklch(0.975 0.006 262)"
  dark-background: "oklch(0.165 0.022 264)"
  dark-card: "oklch(0.205 0.026 264)"
  dark-foreground: "oklch(0.965 0.006 262)"
  dark-primary: "oklch(0.74 0.12 256)"
typography:
  page-title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  section-title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "normal"
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "normal"
  caption:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "normal"
  mono:
    fontFamily: "Geist Mono, ui-monospace, Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "normal"
rounded:
  sm: "4.8px"
  md: "6.4px"
  lg: "8px"
  xl: "11.2px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.lg}"
    padding: "0 10px"
    height: "32px"
  button-outline:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "0 10px"
    height: "32px"
  input:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "4px 10px"
    height: "32px"
  badge-success:
    textColor: "{colors.success}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
    height: "20px"
  badge-warning:
    backgroundColor: "{colors.warning}"
    textColor: "{colors.warning-foreground}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
    height: "20px"
  nav-item-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-foreground}"
    rounded: "{rounded.md}"
    height: "32px"
---

# Design System: EduCore

## Overview

**Creative North Star: "The Well-Kept Register"**

EduCore is the system of record for an institution: attendance, marks, fees, admissions. The visual world borrows from the best institutional paperwork: a clean ruled page, one confident ink colour, and nothing on the sheet that does not carry information. People use it under fluorescent office light on older monitors, in a classroom between lessons, and on a budget phone on slow data. The interface earns trust by being exact, quiet and the same everywhere.

The identity is carried by a single navy-blue ink and a faint navy tint in every neutral, not by illustration, gradients or decoration. Geist sets every word. Lucide is the only icon set. The same system serves a primary/basic school, a secondary/high school and a college/university without looking like any one of them.

**Key Characteristics:**

- One brand ink (navy-blue) for actions, selection and focus; everything else is tinted neutral.
- Status colour is semantic and always labelled: success, warning, info, destructive.
- Dense but breathable: compact 32px controls, 14px body text, tabular numerals.
- Light and dark themes are equal citizens; dark is a deep navy night, not neutral black.
- Direction-agnostic: every layout uses start/end, never left/right.

## Colors

Restrained strategy: tinted neutrals plus one accent. All values are OKLCH and live in `src/app/globals.css` under `:root` and `.dark`; the frontmatter lists the light values (plus the key dark surfaces). Every text pair meets WCAG 2.2 AA in both themes.

### Primary

- **Register Navy** (`primary`): primary buttons, the active navigation item, checked controls, links and the text caret. In dark mode it lifts to **Night Blue** (`dark-primary`) with navy text on top.
- **Focus Blue** (`ring`): focus rings only. It is brighter than the primary so keyboard focus is unmistakable on navy buttons.

### Secondary

- **Status colours**: `success` (paid, present, approved), `warning` (pending, late, due soon), `info` (notice, draft, in progress), `destructive` (overdue, absent, rejected, delete). Warning is a fill colour in light mode; its text sits in `warning-foreground`.

### Tertiary

- **Chart series** `chart-1`…`chart-5`: navy, teal, ochre, violet, coral. All hold 3:1 against cards in both themes. Charts use them in that order; status meaning never borrows them.

### Neutral

- **Page** (`background`): a cool off-white so white cards and tables lift without shadow.
- **Card / Popover** (`card`): pure white surfaces for records, forms and menus.
- **Ink** (`foreground`): deep navy-black for all body text.
- **Quiet ink** (`muted-foreground`): helper text, metadata, column headers; still 4.5:1.
- **Rule** (`border`): dividers and card edges. **Field edge** (`input`): darker, so form fields meet 3:1 non-text contrast.

### Named Rules

**The One Ink Rule.** Navy-blue is the only brand colour. No second accent, no gradients, no coloured section backgrounds.

**The Label-Always Rule.** Colour never carries meaning alone. A status badge always has a word; an overdue row has the word "Overdue", not just red.

## Typography

**Display Font:** Geist (with system fallbacks)
**Body Font:** Geist (with system fallbacks)
**Label/Mono Font:** Geist Mono, for IDs, codes and references only

Geist is loaded for Latin scripts. The font stack falls back to the platform's system UI face, so Arabic, Hebrew and other scripts render in a matching sans-serif in right-to-left locales.

### Hierarchy

- **Page title** (600, 1.5rem, 1.25): one per screen.
- **Section title** (600, 1.125rem, 1.35): card and panel headings.
- **Body** (400, 0.875rem, 1.45): the default for tables, forms and text. Prose blocks cap at 70ch.
- **Label** (500, 0.875rem): form labels, buttons, navigation.
- **Caption** (500, 0.75rem): metadata, helper text, badges.

### Named Rules

**The Aligned Figures Rule.** Tables, `<time>` and any element marked `data-numeric` use tabular numerals so marks, fees and dates line up in columns.

**The No Costume Rule.** Geist Mono is for codes and identifiers (admission numbers, receipt references), never for decoration.

## Layout

4px base grid (Tailwind spacing): 4 / 8 / 16 / 24 / 32. Groups are tight (8px), sections are separated generously (24–32px), and there is more space above a heading than below it.

- Breakpoints follow Tailwind: `sm` 640, `md` 768, `lg` 1024, `xl` 1280. Below `md` (768px) the sidebar becomes an off-canvas sheet (`useIsMobile`).
- Layouts must work from 360px (budget phones) to 1366px office monitors without horizontal page scroll; wide tables scroll inside their own container.
- Only logical properties: `ps`/`pe`, `ms`/`me`, `start`/`end`, `text-start`. The shadcn components are installed in RTL mode (`components.json` → `"rtl": true`).

## Elevation & Depth

Depth comes from surface contrast (white card on off-white page) and 1px rules first. Shadows are soft, offset and reserved for floating layers: popovers, menus, dialogs and sheets. Cards in the page flow stay flat or use the lightest shadow. In dark mode, raised layers get lighter (`card` → `popover`) rather than darker shadows.

### Named Rules

**The Flat Page Rule.** If it does not float above other content, it does not cast a shadow.

## Shapes

Gently rounded and consistent: 8px (`--radius: 0.5rem`) for buttons, inputs and cards; 6.4px for nested items such as menu rows; full pills only for badges and avatars. Nothing sharper or rounder is introduced per-screen.

## Components

### Buttons

Compact 32px default height (28px small, 36px large). Primary is solid navy with near-white text; outline buttons sit on the card colour with a 1px rule; ghost buttons are for toolbars. Verb-first labels ("Record payment", "Save attendance"). Destructive actions use the destructive variant and a named confirmation.

### Chips

Badges are 20px pills. Status variants: `success`, `warning`, `info`, `destructive`, plus `secondary` and `outline` for neutral tags. Each pairs a tinted fill with same-hue text and always contains a word.

### Cards / Containers

White card, 1px rule, 8px radius, no shadow in flow. Never nest cards; use rules or spacing inside a card instead.

### Inputs / Fields

32px fields with a 1px field-edge border (3:1), visible label above, placeholder only for format hints. Focus shows a 3px Focus Blue ring. Invalid fields switch border and ring to destructive and show a message that names the fix.

### Navigation

shadcn Sidebar: tinted-neutral rail, navy active item on an accent fill, Lucide icons at 16px. Collapses to icons on desktop and to a sheet below 768px. The component's `side` prop is physical, so the app shell must pass `side="right"` when the document direction is RTL.

## Do's and Don'ts

### Do:

- **Do** use the semantic tokens (`bg-primary`, `text-muted-foreground`, `bg-success/10`) and never raw Tailwind palette colours such as `bg-blue-600` or `text-zinc-500`.
- **Do** keep tier-specific vocabulary out of shared components: labels such as class/form/grade, faculty/department or term/semester come from institution configuration, so one component serves primary/basic schools, secondary/high schools and colleges/universities.
- **Do** test every new screen in light, dark, RTL and at 360px width.
- **Do** keep payload light: Lucide icons tree-shaken per import, no decorative images, no extra font families.

### Don't:

- **Don't** make it look childish or like a generic school website: no crayon colours, mascots, cartoon empty states or playful display fonts.
- **Don't** use gradient text, glass or blur effects, or coloured side-stripe borders on cards and alerts.
- **Don't** use `left`/`right`, `pl`/`pr`, `ml`/`mr` or `text-left`/`text-right` in layout code.
- **Don't** rely on colour alone for status, and don't reuse chart colours to mean status.
- **Don't** invent institutions, people, results or metrics in UI copy or demo content; synthetic data must be labelled.
