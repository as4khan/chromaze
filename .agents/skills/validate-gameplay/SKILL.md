---
name: validate-gameplay
description: Use when validating Chromaze movement, painting, progression, levels, or device behavior after a change.
---

# Validate Chromaze gameplay

1. Run `npm.cmd run check` for TypeScript, control-flow lint, and automated tests. Use [AGENTS.md](../../../AGENTS.md) to decide when to run `npm.cmd run verify:levels` and [testing notes](../../../docs/TESTING.md) to select focused coverage. When a mechanic is absent, record the coverage gap.
2. Select native cases from [device QA](../../../docs/DEVICE-QA.md) for affected surfaces. Capture platform, device, build, steps, expected outcome, and observed outcome when hardware is available. Mark touch latency, frame pacing, rendering, and haptics as pending where the appropriate device is unavailable.
3. Use QA for independent execution when authorized. Report each command and result, reproduction details for failures, and separate automated, native, and pending evidence.
