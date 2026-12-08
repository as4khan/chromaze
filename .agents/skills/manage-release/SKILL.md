---
name: manage-release
description: Use when assessing Chromaze release readiness or preparing an approved milestone PR, merge, or tag.
---

# Manage a Chromaze release

1. Read [AGENTS.md](../../../AGENTS.md). Identify the milestone branch, intended base, and exact PR head. Check the changelog, local validation, and outstanding device acceptance. Verify GitHub MCP capabilities and inspect reviews, threads, and the [Validation workflow](../../../.github/workflows/validation.yml) PR run for that head. Use the GitHub and QA roles only when authorized.
2. If review is outstanding, return confirmed findings to the primary agent and revalidate after fixes. Review any existing CodeRabbit feedback and follow the shared budget before requesting another review. Recheck the updated PR head after approved publishing.
3. Report the readiness decision and remaining blockers. Follow the per-operation human approvals and merge method in AGENTS.md for publication, merge, or tag. If the connector cannot perform an operation, report that limit and preserve the local commits. Report final refs, PR links, and verification evidence for actions actually completed.
