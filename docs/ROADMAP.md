# Chromaze roadmap

This records repository evidence and the requested workflow phase. It does not assign new product milestones, dates, or implementation commitments. Product milestone 1.1 and Agentic Workflow Phase 1.1 are separate tracks.

## Recorded product baseline

| Existing milestone | Recorded scope | Evidence |
| --- | --- | --- |
| 1.1 | Continuous dragging and latest-direction buffering | [TESTING](TESTING.md), [README](../README.md) |
| 1.1.1 | Centralized 50 ms/tile movement | [TESTING](TESTING.md) |
| 1.2.2 | Six-ball selection, matching paint, and cosmetic effects | [VISUAL-KIT](VISUAL-KIT.md) |
| 2.0 | 20-level campaign, selection, and migrated local progression | [CAMPAIGN](CAMPAIGN.md) |
| 2.1 | Star ratings and retained personal records | [CAMPAIGN](CAMPAIGN.md), [TESTING](TESTING.md) |
| 2.2 | Offline level authoring, validation, analysis, and catalog boundary | [LEVEL-AUTHORING](LEVEL-AUTHORING.md), [TESTING](TESTING.md) |

These are source/documented implementations, not native-device acceptance claims. The SDK 58 upgrade and earlier paint/visual verification records remain in [TESTING](TESTING.md).

## Agentic Workflow Phase 1.1: Shared Project Knowledge

Deliverable: preserve existing guidance, extend root [AGENTS.md](../AGENTS.md), and add concise architecture, roadmap, design-guideline, and changelog references grounded in the repository. Acceptance: accurate contracts and links, clear preservation/verification rules, and intended future role boundaries. This phase uses the primary agent only and changes documentation only.

## Existing follow-up work and open decisions

- Run iOS/Android [device acceptance](DEVICE-QA.md) and campaign/cosmetic checks: real gestures, 60/120 Hz timing, paint, haptics, save recovery/relaunch, small screens, larger text, and reduced motion remain unverified on hardware.
- Playtest difficulty and review near-match pairs 10/12 and 12/15. Solver length and similarity scores do not establish human difficulty or justify changing published puzzles.
- README identifies native gesture/animation integration coverage and consideration of non-swipe input. Long-term audience and sound remain open in [PRODUCT](../PRODUCT.md); reassess documented dependency advisories before distribution.

These items have no newly assigned milestone or delivery date. Ads, purchases, accounts, multiplayer, leaderboards, runtime procedural generation, and advanced puzzle mechanics remain outside the documented prototype scope.

## Agentic Workflow Phase 1.2: Multi-Agent Configuration

Project Codex configuration defines QA, Game Design, and GitHub roles and limits the session to two concurrent subagents. The primary agent owns implementation and delegation. Fast, Standard, and Milestone modes guide when specialist work helps. See [AGENTS.md](../AGENTS.md).

## Agentic Workflow Phases 1.6 and 1.7

The existing TypeScript test and offline solver suites power the automated checks. The milestone skill uses native Codex Goals for authorized runs with measurable acceptance criteria, recorded evidence, and bounded repairs. See [AGENTS.md](../AGENTS.md) and [testing](TESTING.md).

## Intended future workflow

Use the configured roles within the scope and authorization of later tasks. CI and schedules are separate from the project role configuration.
