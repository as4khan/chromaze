---
name: generate-levels
description: Use when drafting, tuning, or preparing new Chromaze campaign puzzles for publication.
---

# Generate Chromaze levels

1. Read [AGENTS.md](../../../AGENTS.md) and [level authoring](../../../docs/LEVEL-AUTHORING.md). Identify the intended mechanic, stage, difficulty, and next consecutive draft IDs. Use the game designer for a bounded design pass when authorized.
2. Draft original grids and use `npm.cmd run levels:author` with the documented arguments to solve and replay each candidate. Validate the whole draft batch with `npm.cmd run levels:validate -- --input <drafts.json>`. Investigate similarity warnings and state-limit results and report solver minima and playtesting gaps.
3. Present drafts and difficulty rationale for approval. For approved publication, follow the manifest and stable-ID contracts in the authoring guide and run [gameplay validation](../validate-gameplay/SKILL.md), including campaign verification.
