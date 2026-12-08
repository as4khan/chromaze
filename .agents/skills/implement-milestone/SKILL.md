---
name: implement-milestone
description: Use when starting, implementing, or continuing a named Chromaze development milestone.
---

# Implement a Chromaze milestone

1. Read [AGENTS.md](../../../AGENTS.md) and its project references. Record scope, measurable acceptance criteria with named evidence, exclusions, and approval checkpoints. Confirm branch and base using local Git and GitHub MCP when the milestone includes repository operations.
2. For an authorized native Goal, start `/goal <objective and milestone record>` in Codex. Include the verification and stop conditions from AGENTS.md. Carry the milestone record and counts through `/goal resume`. If Goal mode is unavailable, report that and use the same bounded loop in the current session.
3. Deliver reviewable steps. When delegation is authorized, use the game designer for puzzles, QA for independent validation, and GitHub for approved repository operations. The primary agent owns changes and integration.
4. Run [validate-gameplay](../validate-gameplay/SKILL.md) for gameplay changes. Review the diff and evidence, use authorized CodeRabbit review within the shared budget, and verify feedback before repairs. Record each round and rerun the affected checks on the resulting diff.
5. Update the changelog. Use [manage-release](../manage-release/SKILL.md) when publication or merge is requested. Hand off acceptance evidence, blockers, and pending approvals.
