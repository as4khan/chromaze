# Chromaze changelog

## 2026-12-08 - Agentic Workflow Phases 1.8 and 1.9

- Added GitHub Actions validation for milestone pushes and pull requests to `main`, with lockfile-based caching and cancellation of superseded runs. Integrated PR run inspection into the GitHub role and release skill.
- Exercised the local milestone workflow with an approved Restart confirmation. Cancel keeps the current run, and confirming uses the existing reset. A fresh maze restarts immediately.

## 2026-12-08 - Agentic Workflow Phases 1.6 and 1.7

- Added reusable TypeScript control-flow lint and combined validation commands using the existing toolchain. Added a deterministic solver tie-break test and documented the coverage needed for future switch and door mechanics.
- Enabled native Codex Goals for milestone execution and updated the QA agent and project skills to use measurable acceptance evidence, approval checkpoints, and a three-round automatic repair limit.

## 2026-12-08 - Agentic Workflow Phases 1.4 and 1.5

- Added CodeRabbit preflight, approval, a two-attempt milestone budget, and local verification of review findings to the QA workflow. Verified Free plan quota and inactive usage-based billing for Chromaze. The workflow uses included reviews and falls back to local QA and automated tests when quota is exhausted.
- Added five project skills for milestone implementation, bug fixes, level design, gameplay validation, and release management.

## 2026-12-08 - Agentic Workflow Phase 1.3: GitHub Integration

- Documented milestone branches, descriptive commits, explicit approval for Git and GitHub writes, and regular pull request merge commits.
- Updated the GitHub role to inspect review feedback and CI for the current PR head and return fixes to the primary agent for implementation and validation.
- Kept working-tree operations in local Git and remote operations in GitHub MCP. Publishing requires a connector that can transfer local commits with their original SHAs.

## 2026-12-07 - Agentic Workflow Phase 1.2: Multi-Agent Configuration

- Defined project QA, Game Design, and GitHub agents with their reasoning settings and role boundaries.
- Capped concurrent subagents at two and documented primary-only delegation plus Fast, Standard, and Milestone development modes.

## 2026-12-07 - Agentic Workflow Phase 1.1: Shared Project Knowledge

- Extended root AGENTS.md while preserving existing codebase-memory and code-comment standards.
- Added architecture, roadmap, and design-guideline summaries linked to existing product, design, campaign, authoring, testing, and device-QA records.
- Documented milestone scope, preservation contracts, verification expectations, approval boundaries, and intended future agent/review roles. This phase uses only the primary agent; it does not activate automation or integrations.
- Documentation only: no application source, dependencies, campaign data, or save formats changed; no Git write operations performed.

## Earlier implementation records

Existing history remains in [TESTING.md](TESTING.md), [CAMPAIGN.md](CAMPAIGN.md), and [VISUAL-KIT.md](VISUAL-KIT.md). The latest recorded verification is Milestone 2.2 on October 25, 2026: 128 tests, typechecking, and campaign validation passed, with two near-match warnings. Those are historical results, not checks rerun for this documentation phase. Native/device verification remains pending as documented there.
