---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["src/App.jsx"]
---

# Home page (index.html → src/App.jsx)

Scope: the whole one-page personal site. Mode: Persuade. Audience: recruiters and employers arriving from LinkedIn/CV, often on a phone, staying under a minute. Action: get in touch (LinkedIn first, GitHub second). Proof: real Pfizer roles and dates and LinkedIn skills; no invented metrics. Constraints: clean but with personality and aesthetics; not template-like, not dark/hacker; must be fully mobile friendly (user's explicit requirement). History: replaces a built Gravity Rain Garden version; the user chose The Runbook from round one after seeing a re-roll.

## Direction contract

THESIS: The runbook a team would want for this engineer: owner record, procedures, service history, escalation, read top to bottom as one document. Refuses the hero-plus-card-row portfolio and the terminal costume; personality lives in document craft (ruling, reference codes, inks, review stamp), not decoration.

OWN-WORLD: cool paper white #f6f7f5 ground, ink #16181b, hairline rules #d7dad6 and full-ink rules for structure. Three inks, used only to code the pillars: reliability blue #2a4bd7, automation green #1d7a4e, security red #c4313b. Geist for text and display, Geist Mono only for reference codes, dates and data. Square-cornered controls; solid ink primary button, outlined secondary. A red "Reviewed" stamp is the one ornament.

STORY: The visitor reads name, role and what Panagiotis does in the owner record, scans three procedures (reliability, automation, security) with the real tools, reads the service history, and reaches Escalate with LinkedIn and GitHub.

FIRST VIEWPORT: Desktop: running header strip (document id, contents). Left two-thirds: name at display scale, role + one-line summary under it, owner-record table (owner, on-call at, location, stack), Escalate (LinkedIn) primary + GitHub secondary. Right third: procedure index RB-01..RB-05 with ink codes and a four-segment service-history bar. Phone: header strip with Contents disclosure, name, role, summary, buttons visible in the first screen; record table and index follow.

FORM: The Runbook, grounded candidate 4 of the first round; seed:38067dec5fb0c7d0. Raises carried: colour as meaning (one ink per pillar, nowhere else), ruled reference codes on every entry, strict row banding (every section one ruled row, no floating cards), fixed station order ending at Escalate. Signature interaction: a live "you are here" procedure index (scroll-spy) that marks the current section with its ink, sticky on desktop and as a compact bar on phones. Motion grammar: one moment, the document rules draw in on load from already-visible content; reduced motion shows them static.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
