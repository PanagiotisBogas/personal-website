---
name: Panagiotis Bogka
description: A one-page personal site written as an engineer's runbook, ruled and coded in three inks.
colors:
  paper: "#f6f7f5"
  sheet: "#ffffff"
  ink: "#16181b"
  graphite: "#3a3f46"
  mute: "#5a6068"
  rule: "#d7dad6"
  reliability: "#2a4bd7"
  automation: "#1d7a4e"
  security: "#c4313b"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, sans-serif"
    fontSize: "clamp(3.4rem, 9vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, sans-serif"
    fontSize: "clamp(2rem, 4.6vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, sans-serif"
    fontSize: "clamp(1.25rem, 2.2vw, 1.75rem)"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    letterSpacing: "0.01em"
  code:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.7em"
    fontWeight: 400
    letterSpacing: "0"
    fontFeature: "tnum"
rounded:
  none: "0px"
spacing:
  xs: "12px"
  sm: "16px"
  md: "24px"
  lg: "36px"
  page: "clamp(18px, 4.5vw, 64px)"
  section: "clamp(56px, 7vw, 96px)"
  gutter: "220px"
  strip: "56px"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "52px"
  button-solid-hover:
    backgroundColor: "{colors.reliability}"
    textColor: "{colors.paper}"
  button-line:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "52px"
  button-line-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  contents-toggle:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 14px"
    height: "40px"
  index-link:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "15px 0"
  policy-link:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    padding: "24px 12px 24px 0"
  policy-link-hover:
    textColor: "{colors.reliability}"
---

# Design System: Panagiotis Bogka

## Overview

**Creative North Star: "The Runbook"**

The site is the runbook a team would want for this engineer: an owner record, three procedures, a service history and an escalation policy, read top to bottom as one ruled document. Personality lives in document craft (hairline and full-ink rules, reference codes, three coded inks), never in decoration or a costume. It is light, cool and paper-like; dark, terminal or hacker looks are outside this system.

Density is that of a well-set reference document: generous section padding, tight ruled rows inside each section. Everything is a band or a row; nothing floats as a card. Colour is information, not atmosphere: each ink names a pillar of the work, and a reader who learns the code once can read it everywhere (index, gutter codes, tool ticks, stack list, history codes).

**Key Characteristics:**
- Cool paper ground with near-black ink and two weights of rule (hairline grey for rows, full ink for structure).
- Three pillar inks (reliability blue, automation green, security red) used to code content.
- Bricolage Grotesque display at tight tracking over Hanken Grotesk text; Martian Mono only for codes, dates and data.
- Square corners everywhere; borders, not fills or shadows, define controls.
- Reference codes (RB-01, EXP-2026) on every entry, in a fixed station order that ends at Escalate.
- No ornament, and one motion moment (rules drawing in on load).

## Colors

A cool, nearly achromatic paper-and-ink document with three saturated inks reserved for meaning.

### Primary
- **Reliability Blue** (`reliability`): codes the reliability pillar (RB-01, its tool ticks, the current SRE role in history, reliability tools in the stack list). It also serves as the system's transient interaction ink: focus ring, form `accent-color`, the solid button's hover fill and the escalation links' hover colour.

### Secondary
- **Automation Green** (`automation`): codes the automation pillar only (RB-02, its ticks, automation tools in the stack list).

### Tertiary
- **Security Red** (`security`): codes the security pillar (RB-03, the security-automation roles in history and the service-history bar).

### Neutral
- **Cool Paper** (`paper`): page ground, header strip (at 94% with blur), drawer, text on solid ink.
- **Sheet White** (`sheet`): raised-by-tone surfaces only: the outlined button, the Contents toggle, and table-row hover.
- **Document Ink** (`ink`): all primary text, full-weight structural rules, solid button fill, text selection fill.
- **Graphite** (`graphite`): the summary and section ledes, one step softer than ink.
- **Margin Grey** (`mute`): labels, scopes, dates, secondary lines and the footer.
- **Hairline** (`rule`): row dividers inside tables, records, lists and the index.

### Named Rules
**The Ink Is Meaning Rule.** Blue, green and red each stand for one pillar of the work and appear only where they code that pillar. Neutral entries (education, community, RB-04, RB-05) stay in document ink. Never use an ink for decoration, a background wash or a section tint.

**The Transient Blue Rule.** The only non-coding use of colour is reliability blue as the interaction state (hover, focus). It never appears at rest on a non-reliability element.

## Typography

**Display Font:** Bricolage Grotesque (with Hanken Grotesk, sans-serif)
**Body Font:** Hanken Grotesk (with system-ui, sans-serif)
**Label/Mono Font:** Martian Mono (with ui-monospace, monospace)

All three are self-hosted variable fonts (weights 200 to 800), split into latin and latin-ext subsets with `font-display: swap`.

**Character:** A slightly quirky, heavy grotesque for headings gives the document a voice; a plain, warm grotesque carries the reading; a wide mono marks anything that is an identifier or a date, the way a printed manual sets its part numbers.

### Hierarchy
- **Display** (700, clamp(3.4rem, 9vw, 6rem), 0.92): the name and the Escalate heading only. On phones the name scales to clamp(3rem, 16vw, 4.4rem).
- **Headline** (700, clamp(2rem, 4.6vw, 3.5rem), 1.02, balanced wrap): procedure and section titles.
- **Title** (500 to 600, clamp(1.25rem, 2.2vw, 1.75rem), 1.2 to 1.3): the role line and the escalation links.
- **Lede** (400, 19px, 17px on phones, max 60ch, graphite): one paragraph under each section heading; the hero summary is the same voice at 18px, max 54ch.
- **Body** (400, 17px, 16px on phones, 1.6): records and running text. Row items such as tools (600, 18px) and history entries (500, 19px) are body weight-steps, not new roles.
- **Label** (400, 14px, 0.01em, mute, sentence case): table headers, record keys, scopes, levels.
- **Code** (Martian Mono, 0.7em of context, tabular figures): reference codes, revision, dates. Gutter codes set larger (24px, 500).

### Named Rules
**The Mono Means Data Rule.** Martian Mono is for identifiers, dates and the revision number. Never set a sentence, a heading or a button in it.

**The Sentence-Case Label Rule.** Labels are small, grey and sentence case. Nothing on the page uses uppercase tracking.

## Layout

A single column of full-width ruled bands, each inset by the page pad (clamp(18px, 4.5vw, 64px)) so rules run edge to edge of the content, not the viewport.

- **Header strip:** sticky, 56px (52px on phones), full-ink bottom rule. Document id and revision at left, the procedure index at right.
- **Owner record (first band):** two columns, content plus a 380px index column separated by a hairline. Name, role, summary, the two actions, then a key/value record table (150px key column).
- **Procedure bands:** a 220px sticky gutter (code and scope) beside the body (heading, lede, ruled table up to 820px). Section padding clamp(56px, 7vw, 96px); each band closes with a full-ink rule.
- **Service history:** three-column rows (code 100px, dates 190px, entry).
- **Escalate:** the last band, no closing rule; a two-level policy list (level 100px, link).
- **Rhythm:** 12px between controls, 16px between grid columns, 24px gutters, 36px from lede to table.

**Breakpoints.** At 1100px the strip's inline index becomes a "Contents" toggle with a drawer and a live current-section code, the owner record stacks, and the gutter narrows to 140px. At 680px the gutter disappears and its code moves inline before the heading, tables and record rows collapse to single-column rows, and both action buttons go full width.

## Elevation & Depth

Flat. Depth is conveyed by rules and by the paper/sheet tonal step, not by shadows. Two soft shadows exist, each tied to a state.

### Shadow Vocabulary
- **Lift glow** (`box-shadow: 0 10px 22px -12px rgba(42, 75, 215, 0.7)`): solid button on hover only, with a 1px rise.
- **Drawer edge** (`box-shadow: 0 18px 30px -24px rgba(22, 24, 27, 0.5)`): the phone Contents drawer, to separate it from the page beneath.

### Named Rules
**The Ruled Not Raised Rule.** Structure comes from 1px rules: full ink for section and table heads, hairline for rows. Surfaces are flat at rest; a shadow appears only in response to state or for an overlay.

## Shapes

Square-cornered throughout (0px). Controls are defined by a 1px ink border. Small solid squares (9px) mark tool rows in the pillar ink; the service-history bar is a 10px-tall strip of flat segments with 2px gaps. The favicon repeats the system: a paper tile with an ink border and three ink bars.

## Components

### Buttons
Tactile and plain: blocks of ink, not pills.
- **Shape:** square (0px), 1px ink border, 52px tall, 24px side padding, Hanken 500 16px, optional 18px brand icon with 10px gap.
- **Solid (primary):** ink fill, paper text. Hover fills reliability blue with the lift glow and a 1px rise.
- **Line (secondary):** sheet fill, ink text. Hover inverts to ink fill, paper text.
- **Focus:** 2px reliability-blue outline at 3px offset (global).
- Transitions use the system ease (`cubic-bezier(0.16, 1, 0.3, 1)`), 0.25s for colour, 0.35s for lift.

### Procedure Index (signature)
The table of contents is a live "you are here" index. Each entry is a mono code in its pillar ink plus a label (with a detail line in the owner-record column). Scroll-spy marks the current section with `aria-current` and a 2px underline in that entry's ink. It appears in three places: the header strip (desktop), the owner-record column, and the phone drawer.

### Ruled Tables and Lists
Tool tables, the owner record, the service-history log and the policy list share one grammar: a full-ink top rule, hairline row dividers, 12 to 18px row padding, grey labels. Table rows tint to sheet on hover.

### Work Records
Each pillar procedure opens with "Work at Pfizer": a sentence-case label over a full-ink rule, then hairline-ruled records. On desktop each record is two columns (0.85fr / 1.15fr, 24px gap): a 19px semibold claim on the left that states the work in plain words ("A global Kubernetes platform on AWS"), and a 16px graphite explanation on the right. On phones the columns stack. Claims say what was done without employer-internal figures, system counts or security tool names; any figure stays inline in the claim, never pulled out as a big number. Only real, sourced work goes here, and the tool table follows below with its own header.

### Navigation
The sticky header strip: mono document id at left; index links at right at 14px with an ink-coded code. Below 1100px it shows the current section code plus a "Contents" toggle (40px, 1px ink border, sheet fill, chevron) that opens a full-width paper drawer of ruled index rows.

### Escalation Links
Large display-face links (600, title size) in a ruled list: brand icon, label with a grey sub-line, trailing arrow. Hover turns the row reliability blue and slides the arrow 6px right.

### Motion
One moment: on load, the owner record's closing rule and the history-bar segments draw in from the left (scaleX, 1.1 to 1.4s, staggered 0.15s), the record and index head rules fade in. Under `prefers-reduced-motion` everything is static and smooth scrolling is off.

## Do's and Don'ts

### Do:
- **Do** build every new section as a full-width ruled band with a reference code in the gutter and a full-ink closing rule.
- **Do** code content with the pillar ink that names it, and leave everything else in document ink.
- **Do** set codes, dates and revisions in Martian Mono with tabular figures, and everything readable in Hanken Grotesk.
- **Do** keep controls square with a 1px ink border; primary is solid ink, secondary is outlined on sheet.
- **Do** keep motion to rules drawing in and state transitions on the system ease, with a static reduced-motion path.

### Don't:
- **Don't** introduce cards, rounded corners or floating panels; use ruled rows.
- **Don't** use the pillar inks as backgrounds, tints, gradients or decoration.
- **Don't** add ornaments such as stamps, badges or seals; the rules, codes and inks carry the personality.
- **Don't** set uppercase tracked labels above headings; labels are grey, small and sentence case.
- **Don't** return to a dark or terminal-styled look; this system is paper and ink.
