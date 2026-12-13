---
version: alpha
name: GaryMariner.com
description: "The drawing set: a dark architectural drawing lit by one slow light, with a single red accent."
colors:
  primary: "#E8F8FF"
  secondary: "rgba(232, 248, 255, 0.78)"
  tertiary: "#EF3B33"
  neutral: "#04091A"
  surface: "#071026"
  on-surface: "#E8F8FF"
  text-quiet: "rgba(232, 248, 255, 0.58)"
  line: "rgba(232, 248, 255, 0.16)"
  line-strong: "rgba(232, 248, 255, 0.34)"
  action: "#D92B23"
  action-hover: "#B9221B"
  on-action: "#FFFFFF"
  periwinkle: "#C9D3FF"
  deep-blue: "#14325C"
  mid-blue: "#2A5FA0"
  glow: "#5AAED3"
  light-purple: "#7038D2"
  error: "#FECACA"
typography:
  name-display:
    fontFamily: Newsreader
    fontSize: 120px
    fontWeight: 500
    lineHeight: 0.9
    letterSpacing: -0.025em
  headline-display:
    fontFamily: Newsreader
    fontSize: 6.6rem
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.02em
  headline-hero:
    fontFamily: Newsreader
    fontSize: 4.6rem
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Newsreader
    fontSize: 3.9rem
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Newsreader
    fontSize: 2.1rem
    fontWeight: 400
    lineHeight: 1.1
  body-lg:
    fontFamily: IBM Plex Sans
    fontSize: 1.15rem
    fontWeight: 400
    lineHeight: 1.7
  body-md:
    fontFamily: IBM Plex Sans
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.65
  action:
    fontFamily: IBM Plex Sans
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1.5
  label-caps:
    fontFamily: IBM Plex Sans
    fontSize: 0.72rem
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0.22em
rounded:
  none: 0px
  action: 12px
  field: 16px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  grid: 32px
  gutter-min: 1.25rem
  gutter-max: 4.5rem
  section-min: 6rem
  section-max: 10rem
motion:
  action-hover:
    duration: 200ms
    timingFunction: ease
  state-change:
    duration: 500ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  content-enter:
    duration: 900ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  line-draw:
    duration: 1800ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  light-pass:
    duration: 28000ms
    timingFunction: cubic-bezier(0.45, 0, 0.55, 1)
components:
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
  sheet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.none}"
  action-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    typography: "{typography.action}"
    rounded: "{rounded.action}"
    padding: 16px 24px
    height: 60px
  action-primary-hover:
    backgroundColor: "{colors.action-hover}"
    textColor: "{colors.on-action}"
  route-primary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.tertiary}"
    typography: "{typography.headline-md}"
    rounded: "{rounded.none}"
  field:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    rounded: "{rounded.field}"
    padding: 12px
    height: 48px
  field-error:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.error}"
  card-label:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.periwinkle}"
    typography: "{typography.label-caps}"
---

# GaryMariner.com

## Overview

The site is an architect's drawing set, read in the dark. Pages are sheets, sections are drawn with thin lines, and one slow light passes behind a wall of vertical fins. The idea it carries: Gary L. Mariner II translates vision into working systems, for people.

It should feel calm, exact and human. A visitor should think "this is composed and alive", never "cool animations". It is not a startup page, a SaaS dashboard, an influencer page or an AI showcase.

**Scope:** this describes the homepage, `/social`, `/network` and `/contact` with its nav and footer. Older code that still carries the previous look is listed under "Legacy styles" at the end.

## Colors

The Northern Star palette: near-black navy, ice white, and one red. Blue and purple exist only as light, a cold glow rising out of the dark.

- **Ink (`neutral`, `surface`):** the ground. `surface` is for overlays and sheets that sit above the page.
- **Ice white (`primary`):** headlines and key text. `secondary` is for supporting copy and `text-quiet` for captions and indexes.
- **Signal red (`tertiary`):** where you are, what is active, and the one route that matters. Use it for thin lines, ticks, markers, arrows and the primary route.
- **Action red (`action`):** the fill behind white button text. It is darker than signal red so the text stays readable (4.9:1). On hover it darkens to `action-hover` (6.4:1). Don't lighten it to signal red on hover: white text drops to 3.9:1.
- **Northern Star light (`deep-blue`, `mid-blue`, `glow`):** low-opacity gradients that rise from below: behind the fins, at the foot of each sheet and under overlays. On the homepage each sheet's rising light is a little stronger than the last, so the page brightens as you scroll. `glow` is only the bright core of the fin light and of the light behind portraits.
- **Royal purple light (`light-purple`):** a low-opacity falloff low on the right.
- Never use the blues, `glow` or purple for text, borders or buttons.
- **Periwinkle:** small labels on `/social` and `/network` only.

Keep red rare. If two things on one screen compete in red, one of them is wrong.

## Typography

**Newsreader** makes statements. **IBM Plex Sans** annotates them. Both are self-hosted; don't add a third family. IBM Plex Sans is loaded up to weight 600, so don't ask for 700.

Sizes in the tokens are the desktop maximum. Scale them with these values:

| Token | CSS size |
|---|---|
| `name-display` | `clamp(76px, 8vw, 120px)`, then 80px below 960px and `clamp(54px, 16.2vw, 68px)` below 640px |
| `headline-display` | `clamp(2.6rem, 7vw, 6.6rem)` |
| `headline-hero` | `clamp(2.35rem, 4.6vw, 4.6rem)`, or `clamp(2.2rem, 10vw, 3.4rem)` below 900px |
| `headline-lg` | `clamp(2rem, 4.4vw, 3.9rem)` |
| `headline-md` | `clamp(1.5rem, 2.4vw, 2.1rem)` |
| `body-lg` | `clamp(1rem, 1.25vw, 1.15rem)` |

- Headlines are regular weight. Size and space give them authority, not boldness. Only the name on `/social` and `/network` uses 500.
- Keep headlines to about 18–22 characters a line, with `text-wrap: balance`. Keep intro copy under `34rem`.
- Uppercase labels are drawing annotations: sheet codes, indexes, captions. Use one only when it names something real, not above every heading.
- Use tabular numerals for indexes and sheet codes.

## Layout

- The homepage is six sheets: A-01 Arrival, A-02 Translation, A-03 Evidence, A-04 Section, A-05 The architect, A-06 Entry. Each has one job.
- Side gutter: `clamp(1.25rem, 4.5vw, 4.5rem)`. Sheet padding: `clamp(6rem, 14vh, 10rem)` top and bottom.
- Compose asymmetrically and align left. Divide with hairlines and columns, not boxes.
- A faint 32px blueprint grid sits behind the Translation, Evidence, Section and Entry sheets.
- The main breakpoint is 900px. Below it, horizontal diagrams turn vertical; don't shrink them. `/social` and `/network` change at 960px and 640px.
- On phones, keep tap targets at least 48px tall.

## Elevation & Depth

Depth comes from light, not stacked cards. Use the blue and purple gradients, hairlines in `line` and `line-strong`, and soft dark shadows under large type. Portraits fade into the dark at their edges, with blue light behind them.

Backdrop blur belongs to the fixed title block and overlays such as the `/network` drawer. Don't use glass panels for content.

## Shapes

Drawn things have square corners: sheets, the title block, rules and diagrams. Things you press or type into on `/social`, `/network` and `/contact` are softened: 12px for buttons, 16px for form fields. Circles are only for small markers, such as the diagram stations and the dots in the G·L·M monogram.

## Motion & Micro-interaction

Motion is a system quietly responding. The light moves first, then lines draw, then text arrives.

- **The light:** one 28-second pass behind the fins, easing back and forth. It is the only thing on the homepage that loops.
- **Lines** draw from their starting point in the direction the idea travels.
- **Text** fades in with a small rise. Stagger related items by about 150ms.
- **Scroll** stays natural. Pinned sheets may respond to scroll position, but never hijack or snap it.
- **Buttons** answer in about 200ms. Larger rows can take up to 600ms.
- **Phones:** the fin light holds still.
- **`/network`** must work the instant it opens, so it has no opening reveal.
- **Reduced motion:** show the finished state of every drawing, with the light still. Nothing may depend on animation to be readable.

Animate `transform` and `opacity` where possible. Use CSS before adding a library, and don't use WebGL for atmosphere.

## Voice & Content Strategy

- **Tone:** calm, precise, human. Observations, not pitches. Short sentences with room around them.
- **Capitalization:** sentence case for headlines and links.
- **Calls to action:** "Begin a conversation", "Explore alignment", "Enter the ecosystem", "Build intelligently". Never "Book now", "Get started today" or "Free consultation".
- **Avoid:** cutting-edge, disruptive, innovative solutions, leveraging AI, revolutionary, game-changing, next-generation, guru, expert, thought leader.
- **Proof:** Digital Harmony leads and Radco supports. Show the before and after. Never add a metric, title or achievement that isn't already sourced in `@lib/flagship-content.ts` or `@lib/content.ts`.
- **Name and title:** Gary's title is "Founder and lead systems architect, Mariner Nexus" and his public email is gary@marinernexus.com. Read both from `@lib/vcard.ts`, which also builds the contact card; don't restate them elsewhere.
- **Undugu Foundation** is an independent organization. Don't present it as a Mariner Nexus product.

## Components

- **Fin light:** `@components/flagship/FinLight.tsx`. The signature element. Use it once per page, at the opening: the full version on the homepage and the brief one on `/social`. `/network` uses still gradients instead.
- **Title block:** `@components/flagship/TitleBlock.tsx`. The homepage navigation. It names the current sheet, shows progress in red ticks and opens the sheet index.
- **Evidence diagram:** `@components/flagship/EvidenceSystem.tsx`. A line with stations. The selected station is red, with its detail below.
- **Routes:** full-width rows with a serif label, a short note and an arrow, divided by hairlines. The first is red. Use these on the homepage in place of buttons.
- **Primary action:** one filled red button per view, on `/social`, `/network` and `/contact`. Other choices are plain rows, outlined buttons or text links.
- **Fields:** visible labels above, at least 48px tall, with 16px text. Errors say what to fix.
- **Focus:** always a visible red outline with a 4px offset. Use 3px for new work.

Homepage styles live in `@components/flagship/flagship.module.css`.

## Do's and Don'ts

- Do let one element carry each screen and keep the rest quiet.
- Do make each line, number and label mean something. Number only real sequences.
- Do use real photographs of Gary and the work.
- Do keep text at WCAG AA contrast: 4.5:1 for normal text.
- Don't use card grids, logo walls, fake dashboards or glass panels.
- Don't picture AI as robots, brains, neural networks, circuits or code rain.
- Don't use particles, cursor trails, typewriter text, bouncing, spinning or pulsing buttons.
- Don't use gradient text, neon glows or stock photography.
- Don't add gold, amber or a second accent color. `glow` is light, never an accent: no pale-blue or cyan text, lines or buttons.

## Legacy styles

These are still in the code. Don't copy them into new work.

- Tokens in `@app/globals.css` and `tailwind.config.ts`: obsidian, ivory, sapphire `#5B7FFF` and cyan `#58C4DD`. Classes named "gold" actually render sapphire.
- The Inter fonts, color values and 8–40px corner radii in `@docs/source-of-truth/design-token-system.md`. Its principles on restraint still apply.
