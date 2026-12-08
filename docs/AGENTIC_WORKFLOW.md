# Chromaze agentic development workflow

Start Codex from the Chromaze checkout, describe one outcome, and agree on what will prove it works. The primary agent implements the approved scope, checks the result, and stops at approval gates. [AGENTS.md](../AGENTS.md) contains the project rules.

## Contents

1. [Overview and agent responsibilities](#1-overview-and-agent-responsibilities)
2. [Start from Windows Terminal](#2-start-from-windows-terminal)
3. [GitHub MCP and CodeRabbit authentication](#3-github-mcp-and-coderabbit-authentication)
4. [Development modes](#4-development-modes)
5. [Native Codex commands](#5-native-codex-commands)
6. [Reusable project skills](#6-reusable-project-skills)
7. [Goals, repairs, and stopping conditions](#7-goals-repairs-and-stopping-conditions)
8. [Copy-and-paste prompts](#8-copy-and-paste-prompts)
9. [Human approval checkpoints](#9-human-approval-checkpoints)
10. [GitHub milestone branch lifecycle](#10-github-milestone-branch-lifecycle)
11. [CodeRabbit quota and billing](#11-coderabbit-quota-and-billing)
12. [Token and usage limits](#12-token-and-usage-limits)
13. [Troubleshooting](#13-troubleshooting)
14. [Command cheat sheet](#14-command-cheat-sheet)

## 1. Overview and agent responsibilities

| Role | Responsibility |
| --- | --- |
| Primary agent | Owns scope, application changes, integration, validation evidence, and handoff. |
| [QA](../.codex/agents/qa.toml) | Runs relevant checks, verifies findings locally, and reports regressions and coverage gaps. Uses CodeRabbit only with approval. |
| [Game Designer](../.codex/agents/game-designer.toml) | Drafts original puzzles and evaluates mechanics, solvability, difficulty, and similarity. Distinguishes solver results from playtesting. |
| [GitHub](../.codex/agents/github.toml) | Handles approved Git operations and inspects PR feedback and Actions results through GitHub MCP. |

Use the primary agent alone unless you authorize a bounded specialist task. Only the primary can delegate or edit application source. The [project config](../.codex/config.toml) enables native Goals and allows up to two concurrent subagents. Nested delegation is prohibited.

```mermaid
flowchart TD
    A["Agree on scope and acceptance checks"] --> B{"Required implementation approval granted?"}
    B -->|No| H["Pause dependent work and report the blocker"]
    B -->|Yes| C["Implement, test, and review"]
    C --> D{"Acceptance checks satisfied?"}
    D -->|No| E{"Confirmed fix within scope and repair budget?"}
    E -->|Yes| C
    E -->|No| H
    D -->|Yes| F{"Publication or merge requested?"}
    F -->|No| G["Report evidence and finish local work"]
    F -->|Yes| I["Obtain separate approval for each write"]
    I --> J["Publish, open PR, and inspect current-head CI"]
    J --> K["Request merge approval after required checks pass"]
```

## 2. Start from Windows Terminal

Open a **PowerShell** tab in Windows Terminal. Replace the path if your checkout lives elsewhere.

```powershell
Set-Location 'C:\git_projects\chromaze'
git --no-optional-locks status --short --branch
codex --version
node --version
npm.cmd --version
codex login status
codex
```

If Codex reports that you are signed out, run `codex login` from PowerShell and follow the sign-in prompts. Once Codex opens, enter prompts, slash commands, and skill names **in its composer**. Run PowerShell commands at the shell prompt. Use `npm.cmd` in PowerShell. If dependencies are missing, approve the install before Codex runs `npm.cmd ci`. Node 24 matches the hosted CI runtime. [Project setup](../README.md)

## 3. GitHub MCP and CodeRabbit authentication

**GitHub.** Run `codex mcp list` in PowerShell and look for the enabled `github` entry. In this CLI setup it points to `https://api.githubcopilot.com/mcp/` and reads its bearer token from `GITHUB_PAT_TOKEN` in the environment of the Codex process. Supply credentials through your trusted local or managed secret setup before launching Codex. Keep tokens out of prompts, command history, committed configuration, and logs. In Codex, use `/mcp`, then confirm access by asking it to read the repository and default branch through GitHub MCP. Expect `as4khan/chromaze` and `main`. If the Codex app uses a connected GitHub plugin, check that connection in the app separately.

If your local CLI setup requires a token and you already have an approved one, enter it at this masked PowerShell prompt before launching Codex. It sets the variable for the current terminal process and its child processes.

```powershell
$githubToken = Read-Host 'GitHub token' -AsSecureString
$env:GITHUB_PAT_TOKEN = [System.Net.NetworkCredential]::new('', $githubToken).Password
Remove-Variable githubToken
```

**CodeRabbit.** The installed Codex plugin supplies review instructions, and the native CLI handles authentication and review calls. Verify both from PowerShell.

```powershell
codex plugin list | Select-String '^coderabbit@'
coderabbit --version
coderabbit auth status --agent
coderabbit usage --agent
```

If signed out, run `coderabbit auth login` and complete browser sign-in, then recheck status and usage from the repo. Add `--region eu` if your account is EU-hosted. Status and usage are read-only checks. [CodeRabbit CLI reference](https://docs.coderabbit.ai/cli/reference.md)

## 4. Development modes

These are **Chromaze prompt conventions**. Put the mode in the first sentence of your request.

| Mode | When to use it | What to expect |
| --- | --- | --- |
| Fast | A small, low-risk change | Primary agent, focused checks, short handoff. |
| Standard | Routine feature work or bug fixes | Scoped implementation and relevant validation. A specialist is optional with approval. |
| Milestone | A named product or workflow milestone | Recorded acceptance criteria, staged implementation, verification evidence, and a changelog entry. Git operations follow separate approvals. |

Standard is the default for routine work. A named milestone uses Milestone mode. Every mode follows the same approval and preservation rules.

## 5. Native Codex commands

| In the Codex composer | Purpose |
| --- | --- |
| `/plan` | Work out and review an approach before implementation. |
| `/status` | Inspect the current session and its settings. |
| `/mcp` | Inspect the session's MCP connections. |
| `/skills` | Browse available skills. |
| `/review` | Start Codex's built-in review for a selected scope. For CodeRabbit, use the separate approval process below. |
| `/goal <objective>` and `/goal` | Start a native Goal with your objective or view the current Goal. |
| `/goal edit`, `/goal pause`, `/goal resume` | Adjust, pause, or continue a Goal in the chat. |
| `/compact` | Summarize a long conversation. Keep important decisions and evidence in the milestone record. |

From **PowerShell**, run `codex` to open Codex or `codex resume --last` from the checkout to reopen the latest session. Use `codex resume` to pick a session. [Codex command reference](https://learn.chatgpt.com/docs/developer-commands?surface=cli)

## 6. Reusable project skills

Type the literal `$skill-name` in the Codex composer followed by your request. Each name below comes from a project `SKILL.md` file.

| Invocation | When to use it |
| --- | --- |
| [`$implement-milestone`](../.agents/skills/implement-milestone/SKILL.md) | Scope, implement, and verify one named milestone. |
| [`$fix-bug`](../.agents/skills/fix-bug/SKILL.md) | Reproduce a defect, trace its cause, and verify the approved correction. |
| [`$generate-levels`](../.agents/skills/generate-levels/SKILL.md) | Draft original puzzles, solve and compare them, and present candidates for approval. |
| [`$validate-gameplay`](../.agents/skills/validate-gameplay/SKILL.md) | Run gameplay checks and separate automated evidence from device acceptance. |
| [`$manage-release`](../.agents/skills/manage-release/SKILL.md) | Assess release readiness and handle approved PR, merge, or tag operations. |

## 7. Goals, repairs, and stopping conditions

First agree on the milestone record with an observable result or command for each criterion, scope exclusions, and approval checkpoints. Start `/goal` with the objective and a reference to that record. The following example keeps the Goal local.

```text
/goal Complete the approved Restart confirmation. Cancel must preserve paint and moves, confirm must reset the level, and zero moves must skip the dialog. Run npm.cmd run check. Keep Git writes and CodeRabbit outside this Goal.
```

The primary agent implements, tests, reviews, verifies findings, repairs confirmed issues, and reruns affected checks. The **three-round** automatic repair limit starts after initial implementation. Count a round when corrections begin, including interrupted rounds, and retain the count, evidence, and pending approvals when resuming. Stop automatic repairs at the limit and report failures. Pause dependent work when an approval, tool, or required result is unavailable.

Close a Goal only when fresh evidence supports every required criterion on the final diff or PR head and required approvals are in place. Use `/goal pause` or `/goal resume` in the same chat. [Native Goals guide](https://learn.chatgpt.com/docs/use-cases/follow-goals)

## 8. Copy-and-paste prompts

Paste these into **Codex** and replace bracketed text. They leave repository writes and external review subject to separate approval.

**Implement a milestone**

```text
$implement-milestone Milestone mode. Scope [milestone and outcome]. Propose measurable acceptance criteria and name the evidence for each. Keep [exclusions] out of scope. Wait for my approval before editing application source or starting a native Goal.
```

**Add a feature**

```text
Standard mode. Add [feature] to [screen or mechanic]. I approve source edits within that scope. Reuse existing components, preserve [behavior], and show the checks and what still needs device testing.
```

**Fix a bug**

```text
$fix-bug Standard mode. On [device and build], [steps] produces [actual result]. Expected [result]. I approve a scoped fix for this defect. Reproduce it, add a focused regression check where applicable, and verify the correction.
```

**Improve UI and animations**

```text
Standard mode. Improve [specific UI or animation] on [screen]. I approve edits in that scope. Preserve reduced motion, accessibility labels, and slide timing. Verify [expected behavior] and list the device checks I should run.
```

**Generate puzzle levels**

```text
$generate-levels Draft [number] [difficulty] puzzles focused on [mechanic]. Report exact solver minima, similarity findings, and playtesting gaps. Present candidates for approval before changing the published campaign.
```

**Run tests**

```text
$validate-gameplay Check the current diff without editing it. Run npm.cmd run check and run npm.cmd run verify:levels if the diff affects puzzles or rules. Report each result and remaining native checks.
```

**Request a code review**

```text
Review [exact diff or PR head] locally. Report prioritized findings with evidence. For CodeRabbit, check the remaining milestone budget and included quota, then show me the exact scope and ask before submitting.
```

**Commit and push**

```text
Inspect [milestone branch] and list the paths to stage. Propose a descriptive commit and ask for approval before committing. Then report the SHA and ask separately before publishing that exact commit through GitHub MCP.
```

**Create and merge a pull request**

```text
$manage-release Prepare a PR from [branch] to the verified default branch with the scope, test results, and open checks. Ask before opening it. After it exists, inspect reviews and the Validation PR run for its current head. Report readiness and ask separately before merging that head with a regular merge commit.
```

**Resume interrupted work**

```text
Continue [milestone] from the existing record. Verify the current branch and diff, then summarize completed checks, repair and review counts, and pending approvals. Continue the next authorized step and rerun checks affected by any changes.
```

If the terminal closed, reopen the session first with `codex resume --last`. If its native Goal is paused, use `/goal resume` after reviewing any pending approvals.

## 9. Human approval checkpoints

- Approve application source changes and dependency installations within a defined scope. Approve any delegation and native Goal you want started.
- Approve each branch creation, commit, push, PR creation, merge, tag operation, and branch deletion separately. Name the action and exact target. Other GitHub writes, including hosted reruns, also require authorization.
- Approve each external review and the exact diff it will receive. Get fresh approval for a changed diff or a retry.
- Recheck approvals when the target changes. Only a human grants approval, even when tests and CI pass. Direct pushes to `main`, force pushes, bypasses of branch protections, and discarding user changes are prohibited. Deployment requires separate authorization.

## 10. GitHub milestone branch lifecycle

1. Confirm the current default branch and head through GitHub MCP. After approval, create one local branch from that commit using `YYYYMMDD-short-description`, such as `20261023-level-expansion`.
2. Run validation and inspect the diff with local Git. Stage only approved paths and create a descriptive commit after approval. Keep unrelated edits out of the commit.
3. After separate approval, publish the exact local commit through GitHub MCP and verify the remote branch SHA matches. If MCP cannot transfer the commits, keep them local and report the blocker.
4. After separate approval, open the PR into the verified default branch. Include scope, checks, and pending device work. The [Validation workflow](../.github/workflows/validation.yml) runs on milestone pushes and PRs to `main`. For a merge, check the **PR run for the current head**, including its conclusion and run link.
5. Keep review fixes on the same branch as follow-up commits. Revalidate and request commit and push approvals again. Recheck reviews and CI at the new head. After explicit approval, merge with a regular merge commit and the expected head SHA when supported. A changed head needs fresh review evidence and approval.

## 11. CodeRabbit quota and billing

The verified Free plan for `as4khan/chromaze` allows **three included reviews per rolling hour** with usage-based billing inactive. Chromaze applies a separate limit of **two review attempts per milestone** across sessions and review channels. Check authentication, remaining quota, and inactive billing with `coderabbit usage --agent` and the auth status command before requesting each review.

Reserve and record each authorized attempt with its diff or PR head, channel, and outcome. Include retries, cancellations, and uncertain submissions in the count. Use the second attempt for substantive fixes. Never enable paid billing, buy reviews, use `--use-credits`, or set up automated CodeRabbit review triggers for the workflow. If quota or eligibility is unavailable, use local QA and tests. Verify findings against the source and tests before applying fixes.

For an approved CLI review, QA uses `coderabbit review --agent` with the approved scope and `-c AGENTS.md` for project context. Review commands can send the selected changes to CodeRabbit.

## 12. Token and usage limits

- Give Codex the exact symptom, files or screen, scope, and desired checks. For a small task, use Fast mode and the primary agent only.
- Delegate one bounded question at a time when independent evidence is useful. The project cap is two concurrent subagents and no nested delegation.
- Keep a short milestone record for evidence and approvals across resumed sessions. Use `/status` to inspect the session and `/compact` when the conversation grows.
- The three repair rounds and two CodeRabbit attempts are project limits. The repository sets no fixed token budget. Account and model usage limits depend on your Codex plan and settings.

## 13. Troubleshooting

| Symptom | What to check |
| --- | --- |
| A skill or Goal is missing | Launch Codex from the repo root. Use `/skills` to check discovery and `codex features list` from PowerShell to confirm `goals` is enabled. Reopen Codex if discovery is stale. |
| GitHub MCP is listed but cannot read the repo | Verify the session connection, token availability to the launching process, and repository access. Try a read-only repository lookup before requesting writes. |
| MCP can read but cannot push | The connector used in the workflow trial lacked a tool to transfer exact local commits. Ref updates require commits already on GitHub. Keep the branch local until a suitable authorized transport is available. |
| No hosted check appears | Confirm the workflow file is published, the push branch or PR base matches its trigger, and you are inspecting the current PR head. Hosted CI remains pending publication after the local Phase 1.9 trial. |
| CodeRabbit is signed out or out of quota | Recheck auth and usage. Sign in through the browser if needed. Continue with local QA when included capacity or billing status cannot be verified. |
| npm commands fail in PowerShell | Use `npm.cmd` from the checkout and check the Node version. If locked dependencies are absent, get install approval. |
| Solver hits its state limit or reports similarity | Record the state-limit case as unverified. Review similarity warnings and distinguish them from validation errors. [Level authoring](LEVEL-AUTHORING.md) |
| Automated checks pass but the change looks or feels wrong | Use the [device checklist](DEVICE-QA.md) to check real touch latency, frame pacing, and rendering on the affected hardware. |

## 14. Command cheat sheet

| Where | Command | Purpose |
| --- | --- | --- |
| PowerShell | `codex` · `codex resume --last` | Open or resume a Codex session. |
| PowerShell | `git --no-optional-locks status --short --branch` | Inspect the current branch and working tree. |
| PowerShell | `npm.cmd ci` | Install locked dependencies after approval. |
| PowerShell | `npm.cmd run check` | TypeScript diagnostics, control-flow lint, and unit tests. |
| PowerShell | `npm.cmd run typecheck` · `npm.cmd run lint` · `npm.cmd test` | Run the checks individually. |
| PowerShell | `npm.cmd run verify:levels` | Validate campaign puzzles and legal solver replays. |
| PowerShell | `coderabbit auth status --agent` · `coderabbit usage --agent` | Check sign-in, included quota, and billing status. |
| Codex | `/plan` · `/skills` · `/mcp` | Plan, browse skills, or inspect connections. |
| Codex | `/goal` · `/goal pause` · `/goal resume` | Inspect or control the current Goal. |
| Codex | `$implement-milestone` · `$validate-gameplay` · `$manage-release` | Start a project milestone, run gameplay checks, or assess a release. |

See [testing evidence](TESTING.md) for command details and [the changelog](CHANGELOG.md) for the workflow trial.
