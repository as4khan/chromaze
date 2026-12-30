# Chromaze development roadmap

**Proposed for approval.** The immediate goal is to give Chromaze players a verified 25-level campaign while preserving existing saves, the 20 published puzzles, and the Restart confirmation. The maintainer needs a recoverable copy of the local work before integration and evidence from the exact candidate before deciding whether to ship it.

### Starting point and decisions

- The audit pinned the local branch at `53f2a47` and `main` at `939a78b`. It found 23 modified tracked paths and 40 untracked paths. The corresponding T3 checkpoint matched the working tree at audit time. TypeScript and 149 tests passed, ordinary validation covered all 25 levels, and strict validation flagged the two existing near matches. Re-inventory before backup so later edits are included.
- Proposed backup location is a user-approved private directory outside the checkout. Proposed integration is a separate local worktree based on the then-current verified `main`. The current checkout is the recovery source. Treat backup location, local Git writes, publication, and merge as separate approval decisions.
- Milestone 3.0 includes the Connections pack, the four audit fixes, documentation reconciliation, and device acceptance. Future milestones below are proposals. Choose the next mechanic and launch level count after playtesting. Confirm device availability and the distribution channel before scheduling a release.
- Accounts, cloud saves, monetization, multiplayer, and a commitment to a 100-level launch are outside this roadmap. The existing [roadmap on main](https://github.com/as4khan/chromaze/blob/main/docs/ROADMAP.md) records earlier commitments. Keep historical testing results dated.

### Acceptance criteria

- AC-01 A private, independently restorable backup covers every audited path and any subsequent unpublished changes.
- AC-02 The integrated candidate retains all Milestone 3.0 work and main's workflow, tests, and Restart behavior.
- AC-03 Committed activation clears the closed bar before the earliest buffered crossing, with reduced motion respected.
- AC-04 The authoring validator rejects published stage order that the app would refuse.
- AC-05 A report cannot overwrite its own input via an alias, and explicit refresh of a separate report still works.
- AC-06 The integrated candidate passes automated and two-platform device checks with realistic saved data and dated evidence.
- AC-07 A proposed gameplay pack demonstrates one mechanic with verified puzzles and playtested teaching progression.
- AC-08 Proposed UI improvements give players a usable non-swipe input route and legible mechanism state.
- AC-09 Proposed performance work shows measurable results against a reproducible native baseline.
- AC-10 An approved release candidate has traceable checks, install and upgrade evidence, and a controlled rollout decision.

## T01 Create and verify an independent backup

- Depends on: none
- Covers: AC-01
- Verify: Restore into a scratch directory at the recorded base and compare the restored inventory and per-file hashes, including binary sprites, against the source manifest. Verify deletions and stage state if present. Resolve any mismatch before integration.

Record the branch, full base SHA, staged and unstaged status, all untracked paths, and original path names. Capture a binary-safe Git diff for tracked changes and byte copies of every untracked file, along with the manifest. Exclude the roadmap itself from the Milestone 3.0 payload and account for it explicitly in the inventory. Preserve the original checkout and T3 checkpoint.

## T02 Integrate Connections and preserve Restart confirmation

- Depends on: T01
- Covers: AC-02
- Verify: Review the integrated diff against both pinned inputs. Run the Restart tests for cancel, confirm, zero moves, active slides, and stale callbacks, plus Connections and campaign navigation tests. Verify the original 20 stage definitions and storage keys are unchanged.

Start the isolated candidate from verified `main` and apply the inventoried Milestone 3.0 changes. Reconcile `GameScreen.tsx`, `README.md`, `docs/TESTING.md`, and `tests/engine.test.ts`. Keep main's Restart tests, CI, and workflow files. Confirming resets paint, moves, pending input, and doors to the starting state while earned records survive.

## T03 Synchronize the door bar with committed activation

- Depends on: T02
- Covers: AC-03
- Verify: Check Level 21's activation and immediately buffered right slide at 50 ms per tile. The closed bar is clear when the ball reaches the door center. Check Undo, Restart, and Reduce Motion, including a native recording in T06.

In `Mechanisms.tsx` and its board integration, make closed-bar visibility follow the same committed snapshot used for collision. Keep the decorative ring and edge fade independent so they can finish without blocking movement. Add a focused regression check at the rendering state boundary.

## T04 Align validation with the production catalog

- Depends on: T02
- Covers: AC-04
- Verify: Swap published Levels 1 and 2 in a fixture. Both the publication check and production catalog reject it. The existing campaign and a valid appended draft still validate.

Check the authored stage sequence before combining published levels with draft JSON. Reuse the production ordering rule where practical and retain diagnostics for malformed drafts, duplicate IDs, gaps, and similarity. The CLI should continue reporting actionable errors.

## T05 Protect report inputs from aliased output paths

- Depends on: T02
- Covers: AC-05
- Verify: With disposable fixtures, target the input through a case alias on a case-insensitive filesystem and a hard-link alias where supported. The command rejects the write and the source hash stays unchanged. A distinct existing report can still be refreshed.

Update `scripts/levels.ts` to check existing file identity before report writes, with a direct-path check for ordinary usage. Preserve report-on-validation-failure behavior for a distinct destination and exclusive creation for authored drafts.

## T06 Verify and document the integrated milestone

- Depends on: T03, T04, T05
- Covers: AC-01, AC-02, AC-03, AC-04, AC-05, AC-06
- Verify: On a pinned candidate, run `npm run check`, `npm run verify:levels`, strict validation, Expo dependency alignment, and iOS/Android Hermes exports. All normal checks pass. Strict validation reports only 10/12 and 12/15. Record device results with the SHA, OS, device, refresh rate, and observed outcome.

Reuse [Device QA](../DEVICE-QA.md) and [Mechanisms](../MECHANISMS.md). On physical iOS and Android devices, cover quick flicks and held turns, buffered door crossing, one-to-many links, Undo and Restart, paint and haptics, Home and background/resume, small screens, large text, reduced motion, and switch announcements. Exercise a legacy three-level save and a completed 20-level save, including Continue at 21, record retention, final completion at 25, and relaunch. Check 60 Hz and 120 Hz with available capable hardware. Mark unavailable combinations as blocked and carry them into the release decision. Refresh architecture, roadmap, changelog, campaign and testing docs, including the SDK reference. Playtest the near-match pairs and record the decision before proposing changes to published levels.

## T07 Prototype and validate the next gameplay pack

- Depends on: T06
- Covers: AC-07
- Verify: Every added layout has an exact verified minimum and legal replay, no exact duplicate, and a recorded decision on any near match. In a small playtest, players can explain the rule and finish the introductory puzzle without coaching.

Proposed Milestone 3.1 is one color-based rule with a short pack of three to five puzzles. Specify how it differs from the existing color-coded switch links before choosing a design. Prototype one teaching level with shared engine and solver rules, then author the rest only if the lesson works. Append stable IDs and preserve prior saves and layouts.

## T08 Improve input access and mechanism readability

- Depends on: T06
- Covers: AC-08
- Verify: Using large text and VoiceOver or TalkBack, a player can locate directional controls, distinguish active and inactive switches without relying on color alone, and complete the introductory Connections maze without swiping. Existing swipe controls, Undo, and Restart still work.

Prototype an optional labelled directional control using the existing movement command path. Test it alongside a non-color status cue on a small screen before polishing the rest of the UI. Keep this independent of the next gameplay pack unless that pack is selected for the same release.

## T09 Measure native performance and fix demonstrated bottlenecks

- Depends on: T06
- Covers: AC-09
- Verify: Profile repeatable dense-board and rapid-turn routes on representative iOS and Android hardware. Record a baseline for frame pacing and movement handoff, agree a budget from the measured device data, then repeat the same routes after each targeted change.

Use the T06 recordings to select workloads. Prioritize any measured JS handoff, Skia drawing, or asset decode bottleneck. Keep the 50 ms/tile movement contract, accurate paint commits, and reduced motion. Add a narrow regression check at any changed boundary.

## T10 Prepare an approved release candidate

- Depends on: T06
- Covers: AC-10
- Verify: Hosted Validation passes for the exact PR head. Native builds for the approved channel launch and upgrade with prior records intact. The candidate has release notes, recorded advisory triage, and an agreed pause or rollback procedure.

Proposed first release target is an internal beta on both platforms. Reuse the device matrix for install, upgrade, and smoke checks. Review current dependency advisories against the approved Expo version before distribution. Seek separate approval for publication, PR operations, merge, signing or uploads, and rollout. If future work is selected for the same release, add the corresponding T07–T09 dependencies and rerun checks on that combined candidate.

### Suggested implementation batches

1. **Recovery and integration** groups T01–T02. Finish the restore rehearsal before writing integration state.
2. **Audit fixes and acceptance** groups T03–T06. Run focused checks after each fix and the full suite on the combined candidate. Use one device session per platform for functional checks, save relaunches, and the initial performance recordings.
3. **Internal beta** can proceed through T10 after T06 and the release approvals. **Future improvements** start with one small prototype or a measurement pass at a time across T07–T09. Use playtest and device evidence to decide which to carry forward.

The first execution task is T01 once the backup destination and roadmap are approved. Device availability, rollout channel, and next mechanic remain open decisions.
