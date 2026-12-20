---
title: "Beyond spec-driven development, part 2: what 23 projects implement"
description: "Read the code behind coding harnesses, meta-harnesses and orchestrators, with 23 interactive Archify flows and pinned source references."
authors: [valdepeace]
date: "2026-12-20"
tags: [ai-agents, architecture, comparison]
---

When a methodology says “do not implement before approval”, who stops the tool call? I looked for the point where a prompt, a human decision or executable policy takes control.

<!--truncate-->

import ThemedImage from '@theme/ThemedImage';

[1. Taxonomy](./2026-12-20-agentic-sdlc-taxonomy.md) · **2. Projects** · [3. Reference architecture](./2026-12-20-agentic-sdlc-reference-architecture.md)

## Who owns the next step?

The **model** proposes text or actions. An **agent** iterates with those proposals and the results it observes. The **coding harness** owns that loop, collects context, exposes tools and decides how an action is executed. The **meta-harness** installs or coordinates instructions and controls for host harnesses. An **orchestrator** dispatches work across issues, workspaces or agents. A **workflow engine** advances a process according to state and transition rules. The **environment** provides the filesystem, process, network and credentials that bound execution.

These are responsibilities. One product can cover several of them. Symphony dispatches Codex runs, whereas Codex owns the model-tool loop. OpenHands Canvas and its SDK make the UI/runtime distinction directly visible. AI-DLC gives the host agent a typed directive and waits for a report before it calculates another one.

<ThemedImage
  alt={"What runs, configures and orchestrates a coding agent"}
  sources={{light: '/img/blog/agentic-sdlc/layer-model-light.svg', dark: '/img/blog/agentic-sdlc/layer-model-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/layer-model.html">Open interactive diagram</a>

## The available extension points

| Host | Instructions and skills | Intercept a call | Execution and state |
|---|---|---|---|
| Claude Code | CLAUDE.md files and skills; AGENTS.md is read when there is no CLAUDE.md | Command hooks and other handlers | Permission rules, optional shell sandbox, session transcripts |
| Codex | AGENTS.md, overrides and skills | Executable and MCP hook handlers | Command approval policy, OS sandbox and persisted rollouts |
| OpenCode | Instruction discovery and skills | In-process plugin hooks and managed permission policy | Client/server sessions and SQLite state |
| Pi | Project context and skills | TypeScript extensions, including tool call events that can block execution | JSONL session tree and trust controls for project resources |

The most portable starting point is a repository instruction file and a skill. A shell-command hook is a different contract from an in-process extension. For example, rsc-harness can install blocking Claude hooks for some branch and review rules. Carrying the corresponding prompt to another host preserves the written rule. Equivalent enforcement requires an adapter that can interrupt the action.

## Project inventory

I ordered the entries by GitHub stars from the research snapshot. Stars are a measure of attention at that date. Coverage varies: Claude Code and Kiro are public interfaces and documentation, OpenHands Canvas and its SDK are separate codebases, and Archify is included as the diagramming tool with its own validation workflow.

| Project | Stars | Responsibility |
| --- | --- | --- |
| [Superpowers](#obra-superpowers) | 341,104 | Skill pack |
| [OpenCode](#anomalyco-opencode) | 234,669 | Coding harness |
| [Claude Code](#anthropics-claude-code) | 159,836 | Coding harness, public interface |
| [Spec Kit](#github-spec-kit) | 156,338 | Meta-harness and workflow engine |
| [Codex CLI](#openai-codex) | 139,288 | Coding harness |
| [Pi](#earendil-works-pi) | 127,842 | Coding harness |
| [Archify](#tt-a1i-archify) | 112,574 | Diagram tool |
| [OpenHands Canvas](#openhands-openhands) | 95,922 | Client interface |
| [OpenSpec](#fission-ai-openspec) | 77,456 | Meta-harness and spec CLI |
| [BMAD Method](#bmad-code-org-bmad-method) | 57,058 | Methodology kit |
| [Task Master](#eyaltoledano-claude-task-master) | 28,641 | Planning CLI and MCP server |
| [Symphony](#openai-symphony) | 28,551 | Issue orchestrator |
| [SWE-agent](#swe-agent-swe-agent) | 21,005 | Research coding harness |
| [gentle-ai](#gentleman-programming-gentle-ai) | 10,059 | Meta-harness |
| [AI-DLC Workflows](#awslabs-aidlc-workflows) | 6,647 | Meta-harness and workflow engine |
| [Agent OS](#buildermethods-agent-os) | 5,705 | Standards and spec toolkit |
| [Kiro](#kirodotdev-kiro) | 4,560 | IDE, public interface |
| [gentle-shell](#gentleman-programming-gentle-shell) | 3,510 | Pi distribution and extensions |
| [OpenHands SDK](#openhands-software-agent-sdk) | 1,542 | Coding harness and server |
| [rsc-harness](#ericrisco-rsc-harness) | 744 | Meta-harness |
| [PDD Kit](#githubnext-pdd-kit) | 336 | Formal verification toolkit |
| [Tessl SDD tile](#tesslio-spec-driven-development-tile) | 61 | Skills and validation scripts |
| [OneHill ASDD](#onehillai-asdd) | 6 | Contribution governance |

<details>
<summary>Coverage across 16 lifecycle phases</summary>

R = repository evidence, including templates and scripts. D = external documentation only. P = partial. — = the card found no evidence. N/A = outside scope. An instruction file counts as repository evidence for a phase without proving enforcement or a deployment.

| Project | Need | Requirements | Analysis | Spec | Design | Planning | Build | Tests |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Superpowers | P | R | P | R | P | R | R | R |
| OpenCode | — | — | P | — | — | P | R | P |
| Claude Code | — | — | P | — | — | P | D | P |
| Spec Kit | P | R | R | R | P | R | R | P |
| Codex CLI | — | — | P | — | — | P | R | P |
| Pi | — | — | — | — | — | P | R | P |
| Archify | N/A | N/A | N/A | N/A | N/A | N/A | N/A | N/A |
| OpenHands Canvas | — | P | P | — | — | P | P | P |
| OpenSpec | P | R | P | R | R | R | P | P |
| BMAD Method | R | R | R | R | R | R | R | P |
| Task Master | P | P | R | P | — | R | P | P |
| Symphony | P | — | P | P | — | R | R | R |
| SWE-agent | — | — | P | — | — | — | R | P |
| gentle-ai | — | P | P | P | — | P | P | P |
| AI-DLC Workflows | R | R | R | R | R | R | R | R |
| Agent OS | P | P | P | P | P | P | — | — |
| Kiro | P | R | D | R | R | R | D | P |
| gentle-shell | — | P | P | P | — | P | P | P |
| OpenHands SDK | — | P | P | — | — | P | R | P |
| rsc-harness | P | R | R | R | P | R | R | P |
| PDD Kit | P | R | R | R | P | R | R | R |
| Tessl SDD tile | — | R | P | R | — | — | P | P |
| OneHill ASDD | P | R | P | R | — | P | P | R |

| Project | Review | Security | CI | Deploy | Telemetry | Ops | Maintenance | Learning |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Superpowers | R | — | — | P | — | — | P | P |
| OpenCode | P | P | P | — | P | P | P | P |
| Claude Code | P | R | R | P | P | P | P | — |
| Spec Kit | P | P | P | — | — | — | P | P |
| Codex CLI | R | R | P | — | R | P | P | P |
| Pi | P | P | P | — | P | — | P | P |
| Archify | N/A | N/A | N/A | N/A | N/A | N/A | N/A | N/A |
| OpenHands Canvas | P | P | P | P | P | P | P | — |
| OpenSpec | P | — | P | — | — | — | R | P |
| BMAD Method | R | P | P | P | — | — | P | R |
| Task Master | P | — | P | — | P | — | P | P |
| Symphony | R | P | P | — | R | P | P | P |
| SWE-agent | P | P | — | — | P | — | — | P |
| gentle-ai | R | P | P | — | P | — | P | P |
| AI-DLC Workflows | R | P | R | R | R | R | P | R |
| Agent OS | — | — | — | — | — | — | P | P |
| Kiro | D | P | P | P | P | P | P | D |
| gentle-shell | R | P | P | — | P | — | P | P |
| OpenHands SDK | P | R | P | P | R | P | P | P |
| rsc-harness | R | P | P | P | — | P | R | P |
| PDD Kit | R | P | R | P | P | — | P | P |
| Tessl SDD tile | R | — | P | — | — | — | R | P |
| OneHill ASDD | R | R | R | P | P | P | P | P |

</details>

## The controls I could trace

**Code can enforce a narrow contract.** OpenSpec checks structured deltas in code, and its archive CLI can apply them; its agent skill merges them itself and then validates. Spec Kit has both generated prompts and a separate workflow engine with review steps. PDD Kit tracks evidence and trust around formal claims. OneHill's intake gate can keep a PR away from the model review: the review job runs only when intake passed. Task Master checks AI-generated tasks against a schema and rejects dependency cycles; its autopilot adds RED/GREEN phase guards, although they rely on test counts the agent reports. These controls have a trigger and an observable outcome.

**The model still does the interpretive work.** A required checklist in a skill shapes behaviour. It gains an enforcement point when a hook, workflow engine, CI job or other caller checks the artefact and blocks the next action. With AI-DLC, the engine decides the next directive. The host agent still interprets requirements and writes the actual content. gentle-ai similarly leaves ODD, task sizing included, in the instructions and puts the risk assessment and the review transaction in Go. On Pi, gentle-shell also checks subagent launches in code.

**An accepted transition answers a bounded question.** A passing delta validator says a change conforms to the rules it checks. A successful proof applies to the stated property and assumptions. A recorded approval says somebody or something was authorised to approve. Production behaviour needs evidence from the environment, too.

## How the projects work

Each schematic follows one main route, with its gates and failure paths. Open the interactive viewer to inspect node details, the gate and its source when the code is public. The figures use the same language as the cited code (English). The descriptions and captions are available in both languages.

### Superpowers {#obra-superpowers}

A SessionStart hook injects a skill-use rule; skills then drive a design-first flow with planning, implementer and review roles.

[Repository at `522986d`](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195) · [`skills/brainstorming/SKILL.md:306`](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md#L306) · [`skills/subagent-driven-development/SKILL.md:260`](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/subagent-driven-development/SKILL.md#L260)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"A SessionStart hook injects a skill-use rule; skills then drive a design-first flow with planning, implementer and review roles."}
  sources={{light: '/img/blog/agentic-sdlc/obra__superpowers-light.svg', dark: '/img/blog/agentic-sdlc/obra__superpowers-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/obra__superpowers.html">Open interactive diagram</a>

</details>

### OpenCode {#anomalyco-opencode}

A server session discovers context and routes model tool calls through permissions and plugin hooks.

[Repository at `bea60a0`](https://github.com/anomalyco/opencode/tree/bea60a0482d7a60968aba25d439bf92b5adc5eb3) · [`packages/core/src/permission.ts:254`](https://github.com/anomalyco/opencode/blob/bea60a0482d7a60968aba25d439bf92b5adc5eb3/packages/core/src/permission.ts#L254) · [`packages/core/src/tool/plugin/shell.ts:503`](https://github.com/anomalyco/opencode/blob/bea60a0482d7a60968aba25d439bf92b5adc5eb3/packages/core/src/tool/plugin/shell.ts#L503)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"A server session discovers context and routes model tool calls through permissions and plugin hooks."}
  sources={{light: '/img/blog/agentic-sdlc/anomalyco__opencode-light.svg', dark: '/img/blog/agentic-sdlc/anomalyco__opencode-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/anomalyco__opencode.html">Open interactive diagram</a>

</details>

### Claude Code {#anthropics-claude-code}

The documented lifecycle exposes hook decisions, permissions and tool execution. The loop source is closed.

[Repository at `2e0468c`](https://github.com/anthropics/claude-code/tree/2e0468c387578a14e6f5facb759beb661cccb7cb) · [`examples/settings/settings-strict.json:3`](https://github.com/anthropics/claude-code/blob/2e0468c387578a14e6f5facb759beb661cccb7cb/examples/settings/settings-strict.json#L3) · [`examples/settings/settings-bash-sandbox.json:4`](https://github.com/anthropics/claude-code/blob/2e0468c387578a14e6f5facb759beb661cccb7cb/examples/settings/settings-bash-sandbox.json#L4) · [Workflow documentation](https://code.claude.com/docs/en/hooks)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"The documented lifecycle exposes hook decisions, permissions and tool execution. The loop source is closed."}
  sources={{light: '/img/blog/agentic-sdlc/anthropics__claude-code-light.svg', dark: '/img/blog/agentic-sdlc/anthropics__claude-code-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/anthropics__claude-code.html">Open interactive diagram</a>

</details>

### Spec Kit {#github-spec-kit}

Generated skills organise specs and tasks, while a separate runner can persist workflow state and enforce review steps.

[Repository at `ef49c03`](https://github.com/github/spec-kit/tree/ef49c03881f773da55019f50bc41156a6334ec43) · [`templates/commands/implement.md:4`](https://github.com/github/spec-kit/blob/ef49c03881f773da55019f50bc41156a6334ec43/templates/commands/implement.md#L4) · [`scripts/bash/check-prerequisites.sh:139`](https://github.com/github/spec-kit/blob/ef49c03881f773da55019f50bc41156a6334ec43/scripts/bash/check-prerequisites.sh#L139)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"Generated skills organise specs and tasks, while a separate runner can persist workflow state and enforce review steps."}
  sources={{light: '/img/blog/agentic-sdlc/github__spec-kit-light.svg', dark: '/img/blog/agentic-sdlc/github__spec-kit-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/github__spec-kit.html">Open interactive diagram</a>

</details>

### Codex CLI {#openai-codex}

The turn loop routes tool calls through hook decisions, command policy and sandboxing.

[Repository at `ad29dc1`](https://github.com/openai/codex/tree/ad29dc197acc3e38c27f01969b6826214825e188) · [`codex-rs/core/src/exec_policy.rs:423`](https://github.com/openai/codex/blob/ad29dc197acc3e38c27f01969b6826214825e188/codex-rs/core/src/exec_policy.rs#L423) · [`codex-rs/core/src/tools/orchestrator.rs:186`](https://github.com/openai/codex/blob/ad29dc197acc3e38c27f01969b6826214825e188/codex-rs/core/src/tools/orchestrator.rs#L186)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"The turn loop routes tool calls through hook decisions, command policy and sandboxing."}
  sources={{light: '/img/blog/agentic-sdlc/openai__codex-light.svg', dark: '/img/blog/agentic-sdlc/openai__codex-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/openai__codex.html">Open interactive diagram</a>

</details>

### Pi {#earendil-works-pi}

Extensions can intercept a tool call. Sessions are persisted as a JSONL tree.

[Repository at `6ee9ee0`](https://github.com/earendil-works/pi/tree/6ee9ee033da79cef055c6503102a4eede4e85c08) · [`packages/coding-agent/src/core/agent-session.ts:774`](https://github.com/earendil-works/pi/blob/6ee9ee033da79cef055c6503102a4eede4e85c08/packages/coding-agent/src/core/agent-session.ts#L774) · [`packages/agent/src/agent-loop.ts:737`](https://github.com/earendil-works/pi/blob/6ee9ee033da79cef055c6503102a4eede4e85c08/packages/agent/src/agent-loop.ts#L737)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"Extensions can intercept a tool call. Sessions are persisted as a JSONL tree."}
  sources={{light: '/img/blog/agentic-sdlc/earendil-works__pi-light.svg', dark: '/img/blog/agentic-sdlc/earendil-works__pi-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/earendil-works__pi.html">Open interactive diagram</a>

</details>

### Archify {#tt-a1i-archify}

Finalization renders the candidate with validation, strictly checks the HTML and its provenance, inspects it in headless Chrome, and stops at the first failing gate.

[Repository at `fdca69d`](https://github.com/tt-a1i/archify/tree/fdca69ddb12499a0f1c9264f1857a8410bf3df49) · [`archify/bin/finalize.mjs:1313`](https://github.com/tt-a1i/archify/blob/fdca69ddb12499a0f1c9264f1857a8410bf3df49/archify/bin/finalize.mjs#L1313) · [`archify/bin/finalize.mjs:575`](https://github.com/tt-a1i/archify/blob/fdca69ddb12499a0f1c9264f1857a8410bf3df49/archify/bin/finalize.mjs#L575)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"Finalization renders the candidate with validation, strictly checks the HTML and its provenance, inspects it in headless Chrome, and stops at the first failing gate."}
  sources={{light: '/img/blog/agentic-sdlc/tt-a1i__archify-light.svg', dark: '/img/blog/agentic-sdlc/tt-a1i__archify-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/tt-a1i__archify.html">Open interactive diagram</a>

</details>

### OpenHands Canvas {#openhands-openhands}

Canvas checks Agent Server compatibility and streams conversation state from the separate runtime.

[Repository at `d706732`](https://github.com/OpenHands/OpenHands/tree/d7067329bae6315f348279ade363e9a1a4d3d25d) · [`src/api/agent-server-compatibility.ts:276`](https://github.com/OpenHands/OpenHands/blob/d7067329bae6315f348279ade363e9a1a4d3d25d/src/api/agent-server-compatibility.ts#L276) · [`src/api/option-service/option-service.api.ts:6`](https://github.com/OpenHands/OpenHands/blob/d7067329bae6315f348279ade363e9a1a4d3d25d/src/api/option-service/option-service.api.ts#L6)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"Canvas checks Agent Server compatibility and streams conversation state from the separate runtime."}
  sources={{light: '/img/blog/agentic-sdlc/OpenHands__OpenHands-light.svg', dark: '/img/blog/agentic-sdlc/OpenHands__OpenHands-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/OpenHands__OpenHands.html">Open interactive diagram</a>

</details>

### OpenSpec {#fission-ai-openspec}

A change keeps its spec deltas separate until archive merges them into the live specs. The agent skill merges and then validates; a CLI command can do both in code.

[Repository at `b63cc4f`](https://github.com/Fission-AI/OpenSpec/tree/b63cc4fb9a9c57b3685d2189113107eefca8ffcb) · [`src/core/archive.ts:1557`](https://github.com/Fission-AI/OpenSpec/blob/b63cc4fb9a9c57b3685d2189113107eefca8ffcb/src/core/archive.ts#L1557) · [`skills/openspec-sync-specs/SKILL.md:183`](https://github.com/Fission-AI/OpenSpec/blob/b63cc4fb9a9c57b3685d2189113107eefca8ffcb/skills/openspec-sync-specs/SKILL.md#L183)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"A change keeps its spec deltas separate until archive merges them into the live specs. The agent skill merges and then validates; a CLI command can do both in code."}
  sources={{light: '/img/blog/agentic-sdlc/Fission-AI__OpenSpec-light.svg', dark: '/img/blog/agentic-sdlc/Fission-AI__OpenSpec-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/Fission-AI__OpenSpec.html">Open interactive diagram</a>

</details>

### BMAD Method {#bmad-code-org-bmad-method}

Persona skills carry plans through tickets, implementation and review. Helper scripts handle structured ticket operations.

[Repository at `466d382`](https://github.com/bmad-code-org/BMAD-METHOD/tree/466d3822ba28eeff215d08a52500b2aa4df06cf3) · [`skills/method/bmad-build/workflow.md:12`](https://github.com/bmad-code-org/BMAD-METHOD/blob/466d3822ba28eeff215d08a52500b2aa4df06cf3/skills/method/bmad-build/workflow.md#L12) · [`skills/method/bmad-build/step-02-plan.md:43`](https://github.com/bmad-code-org/BMAD-METHOD/blob/466d3822ba28eeff215d08a52500b2aa4df06cf3/skills/method/bmad-build/step-02-plan.md#L43)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"Persona skills carry plans through tickets, implementation and review. Helper scripts handle structured ticket operations."}
  sources={{light: '/img/blog/agentic-sdlc/bmad-code-org__BMAD-METHOD-light.svg', dark: '/img/blog/agentic-sdlc/bmad-code-org__BMAD-METHOD-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/bmad-code-org__BMAD-METHOD.html">Open interactive diagram</a>

</details>

### Task Master {#eyaltoledano-claude-task-master}

A PRD becomes a schema-checked task graph for the host, with optional autopilot phase checks on agent-reported test results.

[Repository at `c0c98d3`](https://github.com/eyaltoledano/claude-task-master/tree/c0c98d367c55296bfe69e65680625b6db437af02) · [`scripts/modules/task-manager/parse-prd/parse-prd-config.js:28`](https://github.com/eyaltoledano/claude-task-master/blob/c0c98d367c55296bfe69e65680625b6db437af02/scripts/modules/task-manager/parse-prd/parse-prd-config.js#L28) · [`scripts/modules/task-manager/parse-prd/parse-prd-non-streaming.js:38`](https://github.com/eyaltoledano/claude-task-master/blob/c0c98d367c55296bfe69e65680625b6db437af02/scripts/modules/task-manager/parse-prd/parse-prd-non-streaming.js#L38)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"A PRD becomes a schema-checked task graph for the host, with optional autopilot phase checks on agent-reported test results."}
  sources={{light: '/img/blog/agentic-sdlc/eyaltoledano__claude-task-master-light.svg', dark: '/img/blog/agentic-sdlc/eyaltoledano__claude-task-master-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/eyaltoledano__claude-task-master.html">Open interactive diagram</a>

</details>

### Symphony {#openai-symphony}

It polls the tracker, prepares a scoped workspace and starts a Codex run. A separate review owns acceptance.

[Repository at `be10a1b`](https://github.com/openai/symphony/tree/be10a1b79df723d6d7612b5651c8522704dafb2e) · [`elixir/lib/symphony_elixir/orchestrator.ex:816`](https://github.com/openai/symphony/blob/be10a1b79df723d6d7612b5651c8522704dafb2e/elixir/lib/symphony_elixir/orchestrator.ex#L816) · [`elixir/lib/symphony_elixir/workspace.ex:483`](https://github.com/openai/symphony/blob/be10a1b79df723d6d7612b5651c8522704dafb2e/elixir/lib/symphony_elixir/workspace.ex#L483)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"It polls the tracker, prepares a scoped workspace and starts a Codex run. A separate review owns acceptance."}
  sources={{light: '/img/blog/agentic-sdlc/openai__symphony-light.svg', dark: '/img/blog/agentic-sdlc/openai__symphony-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/openai__symphony.html">Open interactive diagram</a>

</details>

### SWE-agent {#swe-agent-swe-agent}

The batch runner records trajectories and patches from model actions executed in an isolated environment.

[Repository at `3ea751c`](https://github.com/SWE-agent/SWE-agent/tree/3ea751c087f32b16e039a2233dd6eefecef325d5) · [`sweagent/agent/agents.py:946`](https://github.com/SWE-agent/SWE-agent/blob/3ea751c087f32b16e039a2233dd6eefecef325d5/sweagent/agent/agents.py#L946) · [`sweagent/tools/tools.py:353`](https://github.com/SWE-agent/SWE-agent/blob/3ea751c087f32b16e039a2233dd6eefecef325d5/sweagent/tools/tools.py#L353)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"The batch runner records trajectories and patches from model actions executed in an isolated environment."}
  sources={{light: '/img/blog/agentic-sdlc/SWE-agent__SWE-agent-light.svg', dark: '/img/blog/agentic-sdlc/SWE-agent__SWE-agent-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/SWE-agent__SWE-agent.html">Open interactive diagram</a>

</details>

### gentle-ai {#gentleman-programming-gentle-ai}

Adapters install ODD as prompt instructions. After each work-unit commit the agent asks Go to rate its risk; the RDD review runs only when it is due, and delivery stays human.

[Repository at `ea03701`](https://github.com/Gentleman-Programming/gentle-ai/tree/ea03701d1b352667ffb129846b79c7a2354f8f34) · [`internal/components/agentguidance/routing.go:106`](https://github.com/Gentleman-Programming/gentle-ai/blob/ea03701d1b352667ffb129846b79c7a2354f8f34/internal/components/agentguidance/routing.go#L106) · [`internal/cli/review_assess.go:146`](https://github.com/Gentleman-Programming/gentle-ai/blob/ea03701d1b352667ffb129846b79c7a2354f8f34/internal/cli/review_assess.go#L146)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"Adapters install ODD as prompt instructions. After each work-unit commit the agent asks Go to rate its risk; the RDD review runs only when it is due, and delivery stays human."}
  sources={{light: '/img/blog/agentic-sdlc/Gentleman-Programming__gentle-ai-light.svg', dark: '/img/blog/agentic-sdlc/Gentleman-Programming__gentle-ai-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/Gentleman-Programming__gentle-ai.html">Open interactive diagram</a>

</details>

### AI-DLC Workflows {#awslabs-aidlc-workflows}

One deterministic directive at a time drives a host conductor. Hooks and state checks protect selected transitions.

[Repository at `0966587`](https://github.com/awslabs/aidlc-workflows/tree/096658721dc82f423ee9c0eab922740d46925e95) · [`core/tools/aidlc-orchestrate.ts:30134`](https://github.com/awslabs/aidlc-workflows/blob/096658721dc82f423ee9c0eab922740d46925e95/core/tools/aidlc-orchestrate.ts#L30134) · [`core/hooks/aidlc-plan-approval-guard.ts:3632`](https://github.com/awslabs/aidlc-workflows/blob/096658721dc82f423ee9c0eab922740d46925e95/core/hooks/aidlc-plan-approval-guard.ts#L3632)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"One deterministic directive at a time drives a host conductor. Hooks and state checks protect selected transitions."}
  sources={{light: '/img/blog/agentic-sdlc/awslabs__aidlc-workflows-light.svg', dark: '/img/blog/agentic-sdlc/awslabs__aidlc-workflows-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/awslabs__aidlc-workflows.html">Open interactive diagram</a>

</details>

### Agent OS {#buildermethods-agent-os}

The installer resolves profile inheritance. Prompt commands discover and index standards for shaping specs.

[Repository at `e892e61`](https://github.com/buildermethods/agent-os/tree/e892e61d322759165e7d9173e92c1010406c9f4d) · [`scripts/project-install.sh:112`](https://github.com/buildermethods/agent-os/blob/e892e61d322759165e7d9173e92c1010406c9f4d/scripts/project-install.sh#L112) · [`scripts/common-functions.sh:120`](https://github.com/buildermethods/agent-os/blob/e892e61d322759165e7d9173e92c1010406c9f4d/scripts/common-functions.sh#L120)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"The installer resolves profile inheritance. Prompt commands discover and index standards for shaping specs."}
  sources={{light: '/img/blog/agentic-sdlc/buildermethods__agent-os-light.svg', dark: '/img/blog/agentic-sdlc/buildermethods__agent-os-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/buildermethods__agent-os.html">Open interactive diagram</a>

</details>

### Kiro {#kirodotdev-kiro}

In Kiro's documented requirements-first flow you approve requirements, then design, before the tasks are run.

[Repository at `efac9e3`](https://github.com/kirodotdev/Kiro/tree/efac9e3a1e15f48b347d83bf6e8d1488e6808520) · [Workflow documentation](https://kiro.dev/docs/specs/)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"In Kiro's documented requirements-first flow you approve requirements, then design, before the tasks are run."}
  sources={{light: '/img/blog/agentic-sdlc/kirodotdev__Kiro-light.svg', dark: '/img/blog/agentic-sdlc/kirodotdev__Kiro-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/kirodotdev__Kiro.html">Open interactive diagram</a>

</details>

### gentle-shell {#gentleman-programming-gentle-shell}

The launcher starts Pi with its extensions. ODD arrives as prompt text, but code admits each delegated writer or verifier and guards every tool call.

[Repository at `09ae5d1`](https://github.com/Gentleman-Programming/gentle-shell/tree/09ae5d118ab9fe01fe09fa3e7aac5b09ef268c5c) · [`lib/bounded-writer-admission.ts:272`](https://github.com/Gentleman-Programming/gentle-shell/blob/09ae5d118ab9fe01fe09fa3e7aac5b09ef268c5c/lib/bounded-writer-admission.ts#L272) · [`extensions/gentle-ai.ts:1685`](https://github.com/Gentleman-Programming/gentle-shell/blob/09ae5d118ab9fe01fe09fa3e7aac5b09ef268c5c/extensions/gentle-ai.ts#L1685)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"The launcher starts Pi with its extensions. ODD arrives as prompt text, but code admits each delegated writer or verifier and guards every tool call."}
  sources={{light: '/img/blog/agentic-sdlc/Gentleman-Programming__gentle-shell-light.svg', dark: '/img/blog/agentic-sdlc/Gentleman-Programming__gentle-shell-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/Gentleman-Programming__gentle-shell.html">Open interactive diagram</a>

</details>

### OpenHands SDK {#openhands-software-agent-sdk}

The conversation loop delegates each step to the agent; a confirmation policy, when configured, can pause the run before a tool executes.

[Repository at `63e73d8`](https://github.com/OpenHands/software-agent-sdk/tree/63e73d8d4e7512a898eae1ade6e19fb66251e717) · [`openhands-sdk/openhands/sdk/agent/response_dispatch.py:203`](https://github.com/OpenHands/software-agent-sdk/blob/63e73d8d4e7512a898eae1ade6e19fb66251e717/openhands-sdk/openhands/sdk/agent/response_dispatch.py#L203) · [`openhands-sdk/openhands/sdk/agent/agent.py:1416`](https://github.com/OpenHands/software-agent-sdk/blob/63e73d8d4e7512a898eae1ade6e19fb66251e717/openhands-sdk/openhands/sdk/agent/agent.py#L1416)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"The conversation loop delegates each step to the agent; a confirmation policy, when configured, can pause the run before a tool executes."}
  sources={{light: '/img/blog/agentic-sdlc/OpenHands__software-agent-sdk-light.svg', dark: '/img/blog/agentic-sdlc/OpenHands__software-agent-sdk-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/OpenHands__software-agent-sdk.html">Open interactive diagram</a>

</details>

### rsc-harness {#ericrisco-rsc-harness}

Onboarding applies an approved plan to a host. Workflow lanes change the planning and review depth.

[Repository at `6e6b4c1`](https://github.com/ericrisco/rsc-harness/tree/6e6b4c193053dcb6b933a66c8b86327e55c3ffcc) · [`scripts/rsc.js:306`](https://github.com/ericrisco/rsc-harness/blob/6e6b4c193053dcb6b933a66c8b86327e55c3ffcc/scripts/rsc.js#L306) · [`scripts/lib/onboarding.js:387`](https://github.com/ericrisco/rsc-harness/blob/6e6b4c193053dcb6b933a66c8b86327e55c3ffcc/scripts/lib/onboarding.js#L387)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"Onboarding applies an approved plan to a host. Workflow lanes change the planning and review depth."}
  sources={{light: '/img/blog/agentic-sdlc/ericrisco__rsc-harness-light.svg', dark: '/img/blog/agentic-sdlc/ericrisco__rsc-harness-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/ericrisco__rsc-harness.html">Open interactive diagram</a>

</details>

### PDD Kit {#githubnext-pdd-kit}

It routes a plan to proof backends and records evidence, including explicit trust assumptions.

[Repository at `6692088`](https://github.com/githubnext/pdd-kit/tree/669208890009047e686b40896cb8097e1527f22c) · [`packages/core/src/progress/evidence.ts:20`](https://github.com/githubnext/pdd-kit/blob/669208890009047e686b40896cb8097e1527f22c/packages/core/src/progress/evidence.ts#L20) · [`packages/core/docs/proof-backends.md:9`](https://github.com/githubnext/pdd-kit/blob/669208890009047e686b40896cb8097e1527f22c/packages/core/docs/proof-backends.md#L9)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"It routes a plan to proof backends and records evidence, including explicit trust assumptions."}
  sources={{light: '/img/blog/agentic-sdlc/githubnext__pdd-kit-light.svg', dark: '/img/blog/agentic-sdlc/githubnext__pdd-kit-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/githubnext__pdd-kit.html">Open interactive diagram</a>

</details>

### Tessl SDD tile {#tesslio-spec-driven-development-tile}

Steering and skills lead from requirements to linked tests. Scripts can check spec links.

[Repository at `b8fdff7`](https://github.com/tesslio/spec-driven-development-tile/tree/b8fdff700a5df98386d82d29f1ef3dc783092daf) · [`scripts/check-spec-links.sh:56`](https://github.com/tesslio/spec-driven-development-tile/blob/b8fdff700a5df98386d82d29f1ef3dc783092daf/scripts/check-spec-links.sh#L56) · [`skills/spec-verification/SKILL.md:35`](https://github.com/tesslio/spec-driven-development-tile/blob/b8fdff700a5df98386d82d29f1ef3dc783092daf/skills/spec-verification/SKILL.md#L35)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"Steering and skills lead from requirements to linked tests. Scripts can check spec links."}
  sources={{light: '/img/blog/agentic-sdlc/tesslio__spec-driven-development-tile-light.svg', dark: '/img/blog/agentic-sdlc/tesslio__spec-driven-development-tile-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/tesslio__spec-driven-development-tile.html">Open interactive diagram</a>

</details>

### OneHill ASDD {#onehillai-asdd}

A deterministic PR intake gate controls entry to model review. A separate policy limits what publication can do.

[Repository at `5508b78`](https://github.com/OneHillAI/ASDD/tree/5508b78a2176af10a7f1abbafa40eff706b2cfc1) · [`.github/asdd/intake-check.sh:233`](https://github.com/OneHillAI/ASDD/blob/5508b78a2176af10a7f1abbafa40eff706b2cfc1/.github/asdd/intake-check.sh#L233) · [`.github/workflows/pr-review.yml:47`](https://github.com/OneHillAI/ASDD/blob/5508b78a2176af10a7f1abbafa40eff706b2cfc1/.github/workflows/pr-review.yml#L47)

<details>
<summary>See how it works</summary>

<ThemedImage
  alt={"A deterministic PR intake gate controls entry to model review. A separate policy limits what publication can do."}
  sources={{light: '/img/blog/agentic-sdlc/OneHillAI__ASDD-light.svg', dark: '/img/blog/agentic-sdlc/OneHillAI__ASDD-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/OneHillAI__ASDD.html">Open interactive diagram</a>

</details>

The common boundary is where a model's proposal turns into an action. Part 3 makes that boundary explicit in a proposed architecture and sets out an experiment to see whether it is worth maintaining.
