---
title: "Beyond spec-driven development, part 3: a reference architecture and an experiment"
description: "A vendor-neutral design for adapting workflow depth, verifying agent changes independently, and testing the approach across the software lifecycle."
authors: [valdepeace]
date: "2026-12-20"
tags: [ai-agents, architecture, software-engineering]
---

Suppose a coding agent can turn a request into a plausible patch. The harder question is how to turn that patch into a release someone can approve, reproduce and roll back. Here is the architecture I would test and the evidence I would collect.

<!--truncate-->

import ThemedImage from '@theme/ThemedImage';

[1. Taxonomy](./2026-12-20-agentic-sdlc-taxonomy.md) · [2. Projects](./2026-12-20-agentic-sdlc-projects.md) · **3. Reference architecture**

## Three planes, one accountable transition

The **control plane** owns the change identifier, current state, authorised transitions, risk policy, retry budget and override record. The **knowledge plane** supplies the approved intent, contracts, architectural decisions, operational constraints and previous outcomes. The **execution plane** contains the adapters, isolated workspaces, host agents and CI jobs. Each handoff carries the change ID and a reference to the version of the input it consumed.

<ThemedImage
  alt={"Proposed control, knowledge and execution planes"}
  sources={{light: '/img/blog/agentic-sdlc/reference-architecture-light.svg', dark: '/img/blog/agentic-sdlc/reference-architecture-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/reference-architecture.html">Open interactive diagram</a>

| Decision | Agent or reviewer contribution | Rule enforced in code |
|---|---|---|
| Establish scope | Clarify uncertainty, draft alternatives and acceptance criteria | Record human approval against a revision |
| Select workflow | Extract relevant signals and propose a route | Apply protected paths, permissions, escalation and policy precedence |
| Implement | Produce patch and tests using scoped context | Constrain workspace, credentials and execution budget |
| Verify | Seek counterexamples and explain findings | Check commit identity, required receipts, test exit status and evidence freshness |
| Promote | Summarise release and rollback impact | Bind artifact identity, environment permission, approval and deployment state |
| Learn | Explain differences between expected and observed outcome | Preserve provenance for outcomes added to organisational knowledge |

The verifier reads a frozen candidate and approved acceptance criteria in a clean workspace. It records the candidate commit, spec version, command or evaluator version, pass/fail and evidence URI. When the patch changes, the old verdict stays in the ledger and the gate requires a fresh verdict. A model can examine semantics with a different context, but the CI policy should enforce which receipts count. Even two different vendors can miss the same issue if their verifier inherits the implementer's assumptions.

## How to choose the depth of a workflow

Use observable signals first: touched paths, size, number of repositories, backwards compatibility, secrets or production impact, and availability of independent tests. Use the model for harder-to-extract signals such as ambiguous intent or uncertain architecture. Record both. The route and its policy version are part of the task record.

- **Small, reversible change.** Use a short intent, a patch and a targeted check. A documentation fix with automated link checking is a candidate.
- **Behavioural change with a defined boundary.** Freeze acceptance examples, implement, run targeted and regression tests, then obtain independent review.
- **Cross-repo or high-risk change.** Record contracts and migration, collect approval before implementation, verify against integration evidence and freeze promotion pending sign-off.

<ThemedImage
  alt={"Proposed routing based on risk and uncertainty"}
  sources={{light: '/img/blog/agentic-sdlc/methodology-router-light.svg', dark: '/img/blog/agentic-sdlc/methodology-router-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/methodology-router.html">Open interactive diagram</a>

There are precedents in ODD, rsc-harness, AI-DLC and BMAD for adjusting scope or depth. The hypothesis here is that routing saves review time on low-risk work at the quality of a deeper fixed process, while escalating enough high-risk work to reduce escapes. If the light route repeatedly misses changes that a fixed baseline catches, tighten the policy or drop the router.

## A hypothetical Azure feature

Imagine adding a daily reconciliation job. An Azure Function receives queued requests for individual reconciliation runs. A scheduled trigger identifies tenants due for a run and publishes a message. The API exposes progress and discrepancies through REST. I would put the service and event contract in separate Azure DevOps repos and test late, duplicated and out-of-order deliveries before considering the feature finished.

1. Capture intent in a work item, including idempotency, timeout and replay requirements. Obtain approval on the contract version and record a rollback plan.
2. Give the implementer write access to two task branches and read access to selected contracts. Give the independent verifier a clean checkout, the frozen commits and reserved acceptance scenarios.
3. Build immutable releasable artifacts. Deploy to DEV and exercise contract and smoke tests. In PRE, run replay and migration tests with synthetic tenants. Build the production release from the same artifacts and require the release approval.
4. Track backlog age, duplicates, reconciliation lag and discrepancy rate in PRO. Record the observed outcome and the incident owner. The on-call operator can authorise rollback of the release and pause the scheduler while the queue drains under the agreed procedure.

<ThemedImage
  alt={"Hypothetical reconciliation feature from intent to production"}
  sources={{light: '/img/blog/agentic-sdlc/azure-case-sequence-light.svg', dark: '/img/blog/agentic-sdlc/azure-case-sequence-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/azure-case-sequence.html">Open interactive diagram</a>

| Environment | Agent access | Release authority | Evidence |
|---|---|---|---|
| DEV | Task branches and controlled test fixtures | CI under test identity | Contract, smoke and queue replay results |
| PRE | Read-only results and synthetic telemetry | Environment approval and deployment identity | Migration, compatibility and soak report |
| PRO | Redacted metrics for diagnosis | Release approver and on-call rollback authority | Artifact identity, approver, SLO signal and outcome |

<ThemedImage
  alt={"Proposed lifecycle with rework and rollback paths"}
  sources={{light: '/img/blog/agentic-sdlc/feature-lifecycle-light.svg', dark: '/img/blog/agentic-sdlc/feature-lifecycle-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/feature-lifecycle.html">Open interactive diagram</a>

## How I would test it

Start with 30 frozen tasks across three strata: low-risk changes, behavioural changes and cross-repo changes. Include requirement refinement, migration, deployment rehearsal and incident diagnosis alongside patch tasks. Stratify by baseline difficulty and keep expected acceptance scenarios behind a verifier account. For an exploratory run, use five repeats per task and condition. Treat repeated executions of a task as dependent. Use the pilot variance to size a confirmatory evaluation.

1. **Compare three workflow policies.** Use a light fixed policy, a deeper fixed policy and adaptive routing with a pre-registered escalation rule. Keep model version, harness, compute and tool budgets, task commits, tooling, permission policy and evaluation procedure fixed. Record failed, timed-out and parked runs.
2. **Isolate verification.** At matched cost, compare implementer self-check, a fresh context using the same model, and a fresh verifier using another model. Keep the independent test suite and reviewer budget fixed so context separation and model choice are identifiable.
3. **Measure outcomes.** Primary measures are held-out acceptance and reviewer minutes per accepted change. Secondary measures include escaped defects, mutation detection, rollback success, escalation rate, latency, cost and human interventions. Keep a log of false accepts and false rejects.
4. **Analyse by task and risk.** Report paired differences and task-clustered intervals. Define the largest acceptable loss in acceptance before looking at results. Report which tasks escaped and why. Use blinded human adjudication when hidden tests disagree with the documented intent.

A good implementation result could still be caused by extra model calls, test leakage, better task descriptions or a favourable model/harness pairing. An experiment that uses only patch benchmarks also leaves organisational knowledge, release and operations largely untested. The example above is a design exercise. The experiment has no results yet.

## What the series leaves open

The code survey answers who owns an action and what a documented gate can enforce. It leaves the impact of whole methodologies on cost and quality open. Dynamic selection exists in products, but its effect relative to a fixed policy needs testing. Knowledge artifacts are widely used and deserve a controlled test for freshness and retrieval. Deployment and operation need tasks of their own. Verification independence is plausible enough to test as a factor, with explicit controls for cost and context.

### Sources from the organisations

- Anthropic ([Planner, generator and evaluator](https://www.anthropic.com/research/harness-design-long-running-apps))
- OpenAI ([Harness engineering report](https://openai.com/index/harness-engineering/))
- Microsoft ([Security Store Advisor team report](https://techcommunity.microsoft.com/blog/microsoft-security-blog/from-idea-to-production-%E2%80%94-building-microsoft-security-store-advisor-with-an-agen/4519043))
- GitHub ([Continuous AI workflow examples](https://github.blog/ai-and-ml/generative-ai/continuous-ai-in-practice-what-developers-can-automate-today-with-agentic-ci))
- Meta ([RADAR risk-based review, preprint](https://arxiv.org/abs/2605.30208v2))
- Google ([Internal code migration study, preprint](https://arxiv.org/abs/2501.06972))
- AWS ([AI-DLC guidance and workflow](https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/))

[What Does a Harness Buy?](https://arxiv.org/abs/2610.04433v2) · [HarnessTax](https://arxiv.org/abs/2612.05657) · [Evaluating AGENTS.md](https://arxiv.org/abs/2602.11988v3) · [METR productivity trial](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)
