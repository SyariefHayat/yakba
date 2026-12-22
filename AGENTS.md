<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Repository Guidelines

This guide covers contributor workflow. Binding cross-system principles are in `CONSTITUTION.md`.

## 1. Sources of Truth

| Document                    | Use                                                     |
| --------------------------- | ------------------------------------------------------- |
| `CONSTITUTION.md`           | Cross-system principles (`CON-*`).                      |
| `ARCHITECTURE.MD`           | System structure, boundaries, integrations, deployment. |
| `specs/modules/<module>/`   | Requirements, acceptance criteria, and design.          |
| `specs/adr/`                | Accepted decisions and proposed/open decisions.         |
| `specs/traceability/rtm.md` | Requirement and acceptance-criteria traceability.       |

Read the Constitution, architecture, and affected module docs for each task; consult relevant cross-system specs as needed. OpenAPI is planned but not present.

## 2. Scope and Decisions

- Keep changes within the requested task and affected module.
- Do not assume undocumented behavior or treat proposed decisions as final.
- For conflicting requirements, record the conflict and ask before making a dependent design choice.
- Do not introduce frameworks, providers, or architecture patterns without an ADR.

## 3. Work Process

1. Identify affected `REQ-*`, `AC-*`, and `CON-*` IDs.
2. Update requirements before dependent design or implementation.
3. Update the RTM when IDs, criteria, or module paths change.
4. Preserve separate Payload and Drizzle schema ownership; use the owning migration tool when code exists.
5. Check links and document consistency, and report the checks performed.

## 4. Application and UI Guidance

The planned app uses Next.js App Router and Payload CMS in a modular monolith. Domain code belongs under `src/modules/<module>/`; shared components under `src/components/`; shared UI primitives under `src/components/ui/` (planned shadcn/ui). Keep domain rules in their owning module and enforce server-side authorization. Application source is not present; do not claim runtime commands are implemented.

## 5. Testing

No test framework, package manifest, or application test commands are configured. When implementation is added, link behavior tests to relevant requirement and acceptance-criteria IDs. Run available relevant checks and report results accurately.

## 6. Git and Change Hygiene

Avoid unrelated edits. Commit conventions cannot be confirmed from available history. If asked to commit, use a short imperative summary. Do not commit or push unless explicitly asked.

## 7. Security

Never add secrets, credentials, tokens, private keys, or real lead data. Keep environment-specific values out of public files. Follow `CONSTITUTION.md` for privacy, retention, server-side authorization, and secret handling.

## 8. Completion Report

Summarize changes and affected files, state validation performed and results, and call out unresolved decisions or limitations. Include relevant `REQ-*`, `AC-*`, and `CON-*` IDs when applicable.
