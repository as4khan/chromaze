# Chromaze coding standards

<!-- codebase-memory-mcp:start -->
For structural codebase exploration, use the installed `codebase-memory` skill.
<!-- codebase-memory-mcp:end -->

## Code documentation

Apply these standards automatically to all future development tasks:

- Whenever creating or modifying source code, add or update relevant comments and keep existing comments accurate as functionality changes.
- Include a brief file-level comment describing each main implementation file's purpose.
- Use JSDoc/TSDoc for important functions and complex interfaces where useful, including parameters, return values, and contracts that need explanation.
- Add inline comments for non-obvious logic, algorithms, edge cases, and architectural decisions.
- Prioritize game mechanics and collision detection, gestures and directional buffering, animations and painting synchronization, and game state management.
- Keep comments concise, professional, and useful. Explain intent and constraints; avoid obvious or redundant descriptions of the code.

## Shared project knowledge

- Read [architecture](docs/ARCHITECTURE.md), [roadmap](docs/ROADMAP.md), and [design guidelines](docs/DESIGN_GUIDELINES.md) before relevant work. Record meaningful delivered changes in [changelog](docs/CHANGELOG.md).
- Preserve existing documentation. `PRODUCT.md` and `DESIGN.md` retain product and visual detail; `docs/TESTING.md` retains historical verification evidence. Resolve disagreements against current source and explicit user decisions; document uncertainty rather than inventing behavior or approval.
- Use the installed `codebase-memory` skill for structural exploration. Check index coverage and use direct source reads/searches when the project is unindexed or coverage is incomplete; do not treat graph absence as proof that code is absent.

## Implementation and preservation

- Keep changes within the requested milestone and acceptance criteria. Inspect affected callers, tests, data, configuration, and documentation before editing; reuse existing helpers and components and avoid speculative abstractions or dependencies.
- Follow existing TypeScript/React Native conventions: strict types, checked indexed access, functional components, readonly game data, and pure game rules separate from native rendering and storage. Keep worklet helpers UI-thread safe; do not introduce per-frame React state updates.
- Preserve collision rules, continuous slides, latest-only buffering, one-slide Undo, Restart, navigation cancellation, and completion after the final commit. Keep live and committed paint synchronized and floor-clipped. See the architecture contracts before changing these paths.
- Preserve campaign order, published layouts and stable IDs, save keys/migrations, earned unlocks/stars/best moves, and independent cosmetic preferences. Changes to those contracts require explicit scope and migration planning.
- Preserve accessibility labels, reduced-motion behavior, safe-area/board fitting, and non-blocking optional haptics. Keep Expo/native dependencies compatible with the project's SDK.

## Milestone execution and verification

- Start from the user-approved objective; state scope, acceptance criteria, and exclusions. Break larger work into reviewable steps and complete the current milestone before adding scope. Do not invent milestone numbers, dates, features, or approval.
- For gameplay, input, paint, progression, or level changes, run `npm.cmd run check` (TypeScript checking, TypeScript control-flow lint, and automated tests). Individual commands are `npm.cmd run typecheck`, `npm.cmd run lint`, and `npm.cmd test`. Run `npm.cmd run verify:levels` when campaign data, collision rules, solver, ratings metadata, or level tools are affected. Add focused regression coverage for changed non-trivial behavior.
- Use [testing evidence](docs/TESTING.md) and [device QA](docs/DEVICE-QA.md) to select additional checks. Report exactly what ran, results, and remaining limits; automated tests and bundle exports do not certify native visuals, touch latency, haptics, or frame pacing.
- For documentation-only work, verify facts, local links, and diff scope; application tests are not required unless executable behavior changes. Keep historical test results labeled as historical.
- Do not install dependencies, change application source, or perform Git write operations without user approval. Read-only inspection is allowed; preserve unrelated working-tree edits. Approval for a future task applies only to that task's authorized scope.

## Agentic workflow boundaries

The primary Codex agent owns implementation and orchestration. Phase 1.2 defines three project roles in [the Codex agent directory](.codex/agents).

| Role | Intended responsibility when enabled and authorized |
| --- | --- |
| Primary Codex agent | Own the objective, implementation scope, integration, verification evidence, and user handoff. |
| `qa` | Run relevant checks, review code for regressions, and report actionable findings. Use CodeRabbit when available and authorized. |
| `game-designer` | Design puzzle drafts and assess solvability, difficulty, and mechanic interactions. |
| `github` | Handle authorized milestone Git and GitHub operations, inspect pull request feedback and CI, and report to the primary agent. |
| CodeRabbit | Supply review feedback for the primary agent to verify and resolve; review is not proof of correctness. |
| Automated tests | Supply repeatable evidence for covered behavior; retain manual/device acceptance checks. |

- Only the primary agent may delegate. Subagents must never spawn or delegate to another agent. Keep at most two subagents open concurrently, excluding the primary.
- Delegate only when the user authorizes it and a specialist can add useful independent evidence or handle a bounded operation. Share the relevant files, acceptance criteria, permissions, and expected result. The primary agent verifies findings, makes application source changes, and reports the outcome.
- All three project subagents must leave application source edits to the primary agent. Git and GitHub writes, external review, and merges require the applicable user authorization. Keep goal-driven work within the agreed objective and permissions.

## Milestone Git and GitHub workflow

- Use one branch per development milestone. Confirm the default branch and its current head on GitHub, then use that commit as the base for the approved local branch. Follow the existing `YYYYMMDD-short-description` naming convention with a lowercase, hyphenated description, as in `20261023-level-expansion`. Reuse the milestone branch for review fixes.
- Use local Git for working-tree inspection, branch setup, targeted staging, and descriptive commits. Verify the repository, branch, and staged diff before committing. Keep unrelated user changes intact, and preserve completed commits by adding follow-up commits for review fixes.
- Get explicit human approval for each branch creation, commit, push, pull request creation, merge, tag operation, and branch deletion. Identify the action and target, including the branch, commit or PR head, or tag as applicable. Approval to implement, passing CI, and reviewer comments do not grant write permission. Other GitHub writes also require authorization.
- Use GitHub MCP for remote operations. Verify the connector provides the required tool before an operation. Publish only the approved milestone branch and verify its remote head matches the local commit. If the connector cannot transfer the exact local commits, report the blocker. A remote ref update cannot transfer missing commits, and recreating their contents on GitHub changes their identity.
- Open the approved pull request from the milestone branch into the verified default branch. Include the scope, checks run, and outstanding validation. Read reviews, inline threads, discussion comments, and CI results for the latest PR head. Report pending, failing, missing, or inaccessible checks separately.
- Use the [Validation workflow](.github/workflows/validation.yml) pull request run for merge readiness. Record the current head and run link. A successful push run alone does not verify the pull request's integration with its base.
- The primary agent verifies review findings, implements accepted fixes, and reruns relevant validation. With approval, the GitHub agent records and publishes follow-up commits to the same branch. Recheck reviews and CI on the new head before requesting merge approval.
- Merge through the approved pull request using a regular merge commit. Verify that the approved head is still current, required reviews and checks are satisfied, and GitHub permits merge commits. Pass the expected head SHA when supported. Stop on a head change and obtain approval for the new head.
- Never push directly to the default branch, force-push, bypass branch protections, deploy without separate authorization, expose credentials, or discard user changes. Report blocked operations and preserve the working tree and history.

## CodeRabbit review budget

- The primary agent tracks at most two CodeRabbit review attempts per milestone across sessions and review channels. Record the milestone, attempt number, diff or PR head, channel, and outcome in the milestone record. Reserve each attempt before sending the request and count retries, cancellations, and uncertain submissions. Reconcile the count before starting another review when prior usage is unclear.
- Request explicit human approval for each external review and its diff. The verified CodeRabbit Free plan for `as4khan/chromaze` includes three reviews per rolling hour. Before each request, confirm CLI authentication, remaining included quota, and inactive usage-based billing with `coderabbit usage --agent` for the repository. Use an included review for the initial validated diff and reserve the second for substantive fixes. If included quota is exhausted or eligibility cannot be verified, continue with local QA and relevant automated tests. Never enable paid billing, purchase reviews, or use `--use-credits`. Keep automated CodeRabbit review triggers out of this workflow and account for any existing PR reviews in the same budget.
- Review findings are evidence to investigate. Check them against the current code and tests. The primary agent applies only confirmed, in-scope fixes and reruns validation. Record rejected or deferred findings and incomplete reviews in the handoff.

## Development modes

Use the mode requested by the user. Otherwise use Standard for routine work and Milestone for a named product or workflow milestone.

| Mode | How to work |
| --- | --- |
| Fast | Handle a small, low-risk change with the primary agent and run focused checks. |
| Standard | Implement and verify the requested change. Delegate a bounded QA or design task when authorized and useful. |
| Milestone | Record scope and acceptance criteria, work in reviewable steps, and verify affected flows before handoff. Use QA or Game Design where independent review helps, and GitHub for authorized repository operations. Record delivered changes in the changelog. |

The same preservation, verification, and approval rules apply in every mode.

## Goal-driven milestones

- Use native Codex Goals for authorized multi-step milestones. Before the run, record one measurable outcome per acceptance criterion, its required command or observable evidence, scope exclusions, and human approval checkpoints. The native goal points to the milestone record and uses its criteria as the completion condition.
- The primary agent implements within scope, runs relevant checks, reviews the diff and evidence, verifies findings, fixes confirmed issues, and revalidates. Keep evidence, approvals, and repair count in the milestone record across resumed turns. Follow the delegation limits and CodeRabbit budget above.
- Allow at most three automatic repair rounds after initial implementation. Count each round when a correction begins, even if validation is interrupted. After the third, stop automatic repairs and report remaining failures. If blocked by missing access, approval, an external dependency, or unavailable evidence, stop dependent work and report the blocker. Resume dependent work only after the blocker is resolved and any required human approval is granted.
- Record each criterion as passed, failed, or pending with fresh evidence tied to the final diff or PR head. Complete the goal only when every required criterion is verified and required approvals have been obtained.
