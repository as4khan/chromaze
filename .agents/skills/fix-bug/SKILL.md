---
name: fix-bug
description: Use when diagnosing and fixing a reported Chromaze defect or regression.
---

# Fix a Chromaze bug

1. Read [AGENTS.md](../../../AGENTS.md). Reproduce the symptom and identify the failing contract with a minimal level, input sequence, or saved state. For native-only issues, capture platform and device evidence and distinguish it from a mocked reproduction.
2. Trace the shared cause and affected callers. Add a focused regression check for non-trivial fixes, demonstrate the failure where possible, and apply the smallest approved correction. Use QA for independent reproduction or verification only when authorized.
3. Rerun the reproduction and affected checks. Use [validate-gameplay](../validate-gameplay/SKILL.md) when the bug affects gameplay. Validate CodeRabbit findings locally if review is approved under the milestone budget. Report the cause, evidence, and unresolved reproduction limits.
