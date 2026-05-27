<!-- GSD:project-start source:PROJECT.md -->
## Project

**Site Maxime Maret Carrelage**

A one-page French marketing site (landing page) for **Maxime Maret Carrelage Sàrl**, an independent tiler (*carreleur*) based in Valais, Switzerland. It showcases his craftsmanship through an interactive before/after photo gallery and lets prospects request a quote (*devis*) via a contact form. It is a **pixel-perfect recreation** of an already-iterated, high-fidelity Claude Design prototype, rebuilt as a production Next.js static site.

**Core Value:** A visitor sees Maxime's work convincingly through the before/after gallery and can request a devis in under a minute. If everything else fails, the gallery must impress and the contact path must work.

### Constraints

- **Tech stack**: Next.js (App Router) with **static export** (`output: 'export'`), TypeScript — user decision.
- **Static export**: no server / no API routes at runtime → contact form must POST client-side to an external service (Web3Forms).
- **Styling**: port prototype `styles.css` to `app/globals.css` (design tokens + section rules); **no Tailwind** — avoids re-deriving values and fidelity drift.
- **Fonts**: `next/font` self-hosted — Instrument Serif, Geist, Geist Mono (Mono added; prototype omitted it).
- **Images**: `next/image` with `unoptimized: true` (required by static export); explicit dims to avoid CLS.
- **Presets locked**: Terre palette, Éditorial hero, Slider before/after; tweaks panel + unused variants dropped.
- **Language**: French only.
<!-- GSD:project-end -->

<!-- GSD:stack-start source:STACK.md -->
## Technology Stack

Technology stack not yet documented. Will populate after codebase mapping or first phase.
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->
## Project Skills

No project skills found. Add skills to any of: `.claude/skills/`, `.agents/skills/`, `.cursor/skills/`, `.github/skills/`, or `.codex/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->



<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
