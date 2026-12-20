---
title: "Beyond spec-driven development, part 1: a taxonomy for agentic software engineering"
description: "A field guide to agentic software delivery, with a glossary, an evidence review and a comparison of what each method controls."
authors: [valdepeace]
date: "2026-12-20"
tags: [ai-agents, architecture, software-engineering]
---

A coding agent can write a specification, follow a checklist, or run a test. I wanted to know which of those activities actually changes what the team can verify before it ships.

<!--truncate-->

import ThemedImage from '@theme/ThemedImage';

**1. Taxonomy** · [2. Projects](./2026-12-20-agentic-sdlc-projects.md) · [3. Reference architecture](./2026-12-20-agentic-sdlc-reference-architecture.md)

## What I looked at

I used a snapshot taken on 20 December 2026: 23 project entries, 62 research papers and technical reports in the working bibliography, and publications from seven organisations. The repo study pins the code and separates executable behaviour from documentation. For research, I distinguish peer-reviewed work or public reproducible benchmarks (A), source, technical documentation and preprints (B, with preprints identified), vendor claims (C), and community reports or opinions (D). A source citation says where a claim comes from. It does not turn a product announcement into an independent experiment.

I have worked on [Loomcoding and Gauntlet](/blog/2026/11/04/loomcoding-gauntlet-local-qwen-pilot) and previously [compared coding-agent orchestrators](/blog/2026/11/22/nine-code-agent-orchestrators). That is why I was especially interested in what happens at review. I excluded my own JEVALAM work from the comparative inventory.

## The same word describes different things

A **paradigm** describes how you think about work. A **methodology** puts practices in a repeatable order. A **discipline** describes a craft such as context engineering. An **architectural pattern** describes who talks to whom. A **verification mechanism** says which evidence to produce and who checks it. A **framework** packages a method or mechanism. A **tool** performs a particular operation. A **harness** runs an agent and manages context, tools and execution. A **meta-harness** configures one or more of those runtimes.

The categories overlap. Spec Kit is a framework for doing SDD. Receipt-driven review can serve as one verification step in several workflows. Classifying both as “methodologies” hides the difference between planning the work and proving a condition during review.

<ThemedImage
  alt={"Eight categories and where the terms fit"}
  sources={{light: '/img/blog/agentic-sdlc/taxonomy-tree-light.svg', dark: '/img/blog/agentic-sdlc/taxonomy-tree-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/taxonomy-tree.html">Open interactive diagram</a>

The hardest terms to search are the acronyms. In this sample, **ODD** covers gentle-ai's Organic Driven Development, a separate Organic-Driven philosophy, and Outcome-Driven Development. **ASDD** refers to both OneHillAI's contribution-governance pipeline and rsc-harness's spec-driven lane. **RDD** includes Receipt-Driven, Review-Driven Design and Requirements-Driven Development. **PDD** includes Proof-Driven and Prompt-Driven Development. **FTD** is rsc-harness's fast track. I found work on using TDD with agents and no stable, shared definition for **Agentic TDD** in this corpus.

<ThemedImage
  alt={"First documented dates in the sample"}
  sources={{light: '/img/blog/agentic-sdlc/terms-timeline-light.svg', dark: '/img/blog/agentic-sdlc/terms-timeline-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/terms-timeline.html">Open interactive diagram</a>

<details>
<summary>The 30-term glossary</summary>

| # | Term | Category | Status | Grade |
| --- | --- | --- | --- | --- |
| 1 | [Agile](https://agilemanifesto.org/) | paradigm (values) | established | B |
| 2 | Scrum | methodology (framework) | established | B |
| 3 | DevOps | paradigm / engineering discipline | established | B |
| 4 | TDD | methodology (practice) | established | B |
| 5 | BDD | methodology (practice) | established | B |
| 6 | DDD | methodology (design approach) | established | B |
| 7 | FDD | methodology | established (niche) | B |
| 8 | Vibe Coding | paradigm (practice / anti-pattern) | established | D (primary tweet) |
| 9 | [SDD Spec-Driven Development](https://github.com/github/spec-kit) | methodology (+ framework/tool families) | established, definition unstable | B |
| 10 | [ODD acronym overall](https://github.com/Gentleman-Programming/gentle-ai) | – | ambiguous (3 meanings) | – |
| 11 | [FTD Fast-Track Development](https://github.com/ericrisco/rsc-harness) | methodology (workflow lane) | single-proponent (one repo) | B |
| 12 | [ASDD](https://github.com/OneHillAI/ASDD) | OneHill: framework (governance pipeline); rsc: methodology (lane) | ambiguous (2 competing expansions, 1 repo each) | B |
| 13 | [RDD](https://github.com/Gentleman-Programming/gentle-ai) | Receipt-Driven: verification mechanism / methodology | ambiguous (3 meanings); Receipt-Driven = single-proponent | B |
| 14 | [EDD Eval-Driven Development](https://arxiv.org/abs/2411.13768) | methodology + verification mechanism (for LLM apps/agents) | established | B (preprint) |
| 15 | [PDD](https://github.com/githubnext/pdd-kit) | Proof: verification mechanism + framework (kit); Prompt: paradigm + tool | ambiguous: Proof-Driven (Microsoft Research / GitHub Next) vs Prompt-Driven | B |
| 16 | Agentic TDD | methodology variant | not-found as a named term; descriptive usage; established practice-family | A (TDFlow, peer-reviewed; artifacts not checked) |
| 17 | Agentic Agile | methodology | emerging | B |
| 18 | [AI-DLC](https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/) | methodology (lifecycle) + framework (harness-neutral rules) | single-proponent (AWS), broad adoption | B |
| 19 | Prompt Engineering | engineering discipline | established | B (preprint) / D |
| 20 | Context Engineering | engineering discipline | established | B |
| 21 | Harness Engineering | engineering discipline | established (2026) | B |
| 22 | Environment Engineering | engineering discipline | ambiguous (RL-environments vs agent runtime environment) | D |
| 23 | Loop Engineering | engineering discipline / architectural pattern | emerging | B |
| 24 | AgentOps | engineering discipline | emerging (scope varies) | B (preprint) |
| 25 | [Planner-Generator-Evaluator](https://www.anthropic.com/research/harness-design-long-running-apps) | architectural pattern | single-proponent (Anthropic) on lineage of an established pattern | B |
| 26 | Generator-Critic | architectural pattern / verification mechanism | established | B |
| 27 | Thin Orchestrator | architectural pattern | single-proponent (Meta) | B |
| 28 | Multi-agent orchestration | architectural pattern | established | B (preprint) |
| 29 | Human-in-the-loop | architectural pattern / control mechanism | established (pre-LLM generic) | B (uses), D (definition) |
| 30 | Verification-driven workflows | verification mechanism | emerging / ambiguous (descriptive phrase, several branded variants) | B |

</details>

## What the evidence can support

- **Harness and model are interacting factors.** A preprint with reruns found that a harness swap often changed about as many task outcomes as a rerun, with exceptions for particular pairings. A second preprint reported a 2.1× cost difference for one fixed model and benchmark without a detectable success-rate gap. The right comparison includes rerun variance, tool budgets and cost per accepted change. [What Does a Harness Buy?](https://arxiv.org/abs/2610.04433v2) · [HarnessTax](https://arxiv.org/abs/2612.05657)
- **Context files help specify local rules.** A study of generated and developer-maintained context files found no general increase in task success and over 20% higher inference cost on average in the settings they tested. The paper differentiates a concrete local instruction from a broad repository overview. [Evaluating AGENTS.md](https://arxiv.org/abs/2602.11988v3)
- **A benchmark pass and a faster developer are different outcomes.** METR's early-2025 trial found that experienced developers on their own repositories took 19% longer with the tested tools. It's a historical result for that cohort and tool generation. It makes reviewer time worth measuring alongside tokens and pass rate. [METR productivity trial](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)

### What organisations publish

The examples mix internal reports, prototypes, guidance, and products. Anthropic describes a planner, a generator and an evaluator with a sprint contract. Microsoft Research and GitHub Next publish a proof-oriented toolkit. OpenAI describes a review system and a separate experiment that gives agents a structured repo and execution environment. Meta and Google/DeepMind provide examples of risk-aware testing or independent verification. AWS publishes a runnable workflow for adaptive stage depth. Each shows how its authors factored a problem. The sources offer very different levels of evidence about the effect on a real team.

### Sources from the organisations

- Anthropic ([Planner, generator and evaluator](https://www.anthropic.com/research/harness-design-long-running-apps))
- OpenAI ([Harness engineering report](https://openai.com/index/harness-engineering/))
- Microsoft ([Security Store Advisor team report](https://techcommunity.microsoft.com/blog/microsoft-security-blog/from-idea-to-production-%E2%80%94-building-microsoft-security-store-advisor-with-an-agen/4519043))
- GitHub ([Continuous AI workflow examples](https://github.blog/ai-and-ml/generative-ai/continuous-ai-in-practice-what-developers-can-automate-today-with-agentic-ci))
- Meta ([RADAR risk-based review, preprint](https://arxiv.org/abs/2605.30208v2))
- Google ([Internal code migration study, preprint](https://arxiv.org/abs/2501.06972))
- AWS ([AI-DLC guidance and workflow](https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/))

Implementation, specs and review dominate the material I found. Requirements discovery, CI/CD, deployment and operation have much thinner coverage. An independent reviewer comes up repeatedly, but the corpus gave me no controlled estimate of the effect of independence itself.

## Compare the work and the evidence

Read each row as an example of a particular documented workflow. “Open” means the source leaves the decision to the adopter. The axes are deliberately qualitative.

| Workflow | What starts the work | What changes during implementation | What can verify the result | What remains open |
|---|---|---|---|---|
| Vibe coding | Conversational intent | Iterate from observed behaviour | Developer tries the result | Requirements traceability and acceptance |
| SDD | An explicit specification | Specs, tasks and code evolve together | Artifact or delta validation where provided | Behavioural acceptance and deployment |
| TDD with an agent | A failing test | Red, green, refactor | Runner and assertions | Test independence and production acceptance |
| EDD | Evaluation cases and a scoring rule | Iterate on prompts, models or policies | Repeatable evals with held-out cases where available | External validity and operational SLOs |
| ODD and rsc FTD/ASDD | A request sized into a lane | Depth changes with task size and risk | Host-specific hooks, checks, human sign-off | Enforcement parity across hosts |
| OneHill ASDD | Spec and contribution policy | PR enters intake and review | Intake and policy scripts plus review jobs | Long-term product outcomes |
| Receipt-Driven RDD | A change that needs review | Risk tiers affect review scope | Review transaction and fresh evidence | Reviewer accuracy |
| Proof-Driven PDD | A formal claim and chosen backend | Iterate on proof, implementation and critique | Backend checks plus evidence rules | Trust assumptions and uncovered claims |
| AI-DLC | Intent and configured stages | Engine selects the next directive | Stage state, fences and sensors | Validation of end-to-end outcomes |
| Agentic Agile | Backlog and iteration goals | Human and agent collaborate within iterations | Review and feedback practices | Portable enforcement and comparative results |

The practical question across the lifecycle is which transition you can observe. Reasonable examples are a signed-off scope for requirements, a versioned design and dependency plan before implementation, a frozen commit and independent verdict for review, a verifiable artifact in CI, environment approvals at release, and telemetry plus a rollback record in operation. Most implementations cover the middle of that sequence. Part 2 follows the code far enough to see where that coverage ends.

I found no controlled comparison across complete methodologies in the consulted material. The next step is to describe their actual differences at the code level and then design a test that can measure them.

<details>
<summary>Works in the corpus with an arXiv identifier</summary>

- [Agentic Software Engineering: Foundational Pillars and a Research Roadmap](https://arxiv.org/abs/2509.06216)
- [The Rise of AI Teammates in Software Engineering (SE) 3.0: How Autonomous Coding Agents Are Reshaping Software Engineering](https://arxiv.org/abs/2507.15003)
- [From Prompt to Process: a Process Taxonomy and Comparative Assessment of Frameworks Supporting AI Software Development Agents](https://arxiv.org/abs/2606.04967)
- [Citation Discipline in Spec-Driven Development: A Cross-Model Empirical Study of Output Determinism and Automated Hallucination Detection in LLM-Generated Code](https://arxiv.org/abs/2606.30689)
- [Spec Kit Agents: Context-Grounded Agentic Workflows](https://arxiv.org/abs/2604.05278)
- [Can Large Language Models Transform Natural Language Intent into Formal Method Postconditions?](https://arxiv.org/abs/2310.01831)
- [Eliciting and Mitigating Specification Satisficing in Coding Agents](https://arxiv.org/abs/2611.16289)
- [Benchmarking Coding Agents under Evolving Requirements](https://arxiv.org/abs/2610.35488)
- [Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?](https://arxiv.org/abs/2602.11988)
- [SpecEngineeringBench: Evaluating Coding Agents as Autonomous Specification Engineers](https://arxiv.org/abs/2611.32973)
- [SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering](https://arxiv.org/abs/2405.15793)
- [Agentless: Demystifying LLM-based Software Engineering Agents](https://arxiv.org/abs/2407.01489)
- [AI Agents That Matter](https://arxiv.org/abs/2407.01502)
- [Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation](https://arxiv.org/abs/2510.11977)
- [Dissecting the SWE-Bench Leaderboards: Profiling Submitters and Architectures of LLM- and Agent-Based Repair Systems](https://arxiv.org/abs/2506.17208)
- [What Does a Harness Buy? Tokens, Mostly](https://arxiv.org/abs/2610.04433)
- [HarnessTax: How Much Does the Harness Matter for Coding Agents?](https://arxiv.org/abs/2612.05657)
- [Same Model, Different Harness: Different Coding-Agent Results](https://arxiv.org/abs/2608.26218)
- [Elicitation or Expansion? Demystifying Gains from Agent Harness Optimization](https://arxiv.org/abs/2610.27889)
- [SWE-Bench Pro: Can AI Agents Solve Long-Horizon Software Engineering Tasks?](https://arxiv.org/abs/2509.16941)
- [Do More Agents Help? Evaluating Accuracy and Cost in LLM Multi-Agent Workflows](https://arxiv.org/abs/2606.05670)
- [Automated Design of Agentic Systems](https://arxiv.org/abs/2408.08435)
- [AFlow: Automating Agentic Workflow Generation](https://arxiv.org/abs/2410.10762)
- [Darwin Godel Machine: Open-Ended Evolution of Self-Improving Agents](https://arxiv.org/abs/2505.22954)
- [SWE-bench: Can Language Models Resolve Real-World GitHub Issues?](https://arxiv.org/abs/2310.06770)
- [Are "Solved Issues" in SWE-bench Really Solved Correctly? An Empirical Study](https://arxiv.org/abs/2503.15223)
- [SWE-Bench+: Enhanced Coding Benchmark for LLMs](https://arxiv.org/abs/2410.06992)
- [UTBoost: Rigorous Evaluation of Coding Agents on SWE-Bench](https://arxiv.org/abs/2506.09289)
- [The SWE-Bench Illusion: When State-of-the-Art LLMs Remember Instead of Reason](https://arxiv.org/abs/2506.12286)
- [SWE-bench Goes Live!](https://arxiv.org/abs/2505.23419)
- [LiveCodeBench: Holistic and Contamination Free Evaluation of Large Language Models for Code](https://arxiv.org/abs/2403.07974)
- [Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Generation](https://arxiv.org/abs/2305.01210)
- [Mutation-Guided LLM-based Test Generation at Meta](https://arxiv.org/abs/2501.12862)
- [Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena](https://arxiv.org/abs/2306.05685)
- [LLM-as-a-Judge for Software Engineering: Literature Review, Vision, and the Road Ahead](https://arxiv.org/abs/2510.24367)
- [TestSuiteBench: Coding Agents Struggle to Generate Strong Test Suites from Specifications](https://arxiv.org/abs/2610.13065)
- [Clover: Closed-Loop Verifiable Code Generation](https://arxiv.org/abs/2310.17807)
- [AutoVerus: Automated Proof Generation for Rust Code](https://arxiv.org/abs/2409.13082)
- [Neuro-Formal Verification: Agentic Language-Agnostic Formal Program Reasoning](https://arxiv.org/abs/2608.21516)
- [Large Language Models Cannot Self-Correct Reasoning Yet](https://arxiv.org/abs/2310.01798)
- [Rethinking the Value of Agent-Generated Tests for LLM-Based Software Engineering Agents](https://arxiv.org/abs/2602.07900)
- [SpecGuardBench: Can Coding Agents Construct Reliable Validation Harnesses from Natural Language Specifications?](https://arxiv.org/abs/2610.16870)
- [Why Do Multi-Agent LLM Systems Fail?](https://arxiv.org/abs/2503.13657)
- [SWE-Critix: Post-Training Generalist Verifiers for Assessing Coding-Agent Trajectories](https://arxiv.org/abs/2610.13356)
- [Independent Patch Verification for Coding Agents with a Bidirectional Reconstruct-and-Verify Framework](https://arxiv.org/abs/2608.08950)
- [Modern Software Engineering with Verification Agents: A Spec-First Architecture for Autonomous Synthesis, Verification IRs, and Organizational Scale](https://arxiv.org/abs/2611.02285)
- [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://arxiv.org/abs/2507.09089)
- [The Impact of AI on Developer Productivity: Evidence from GitHub Copilot](https://arxiv.org/abs/2302.06590)
- [Asleep at the Keyboard? Assessing the Security of GitHub Copilot's Code Contributions](https://arxiv.org/abs/2108.09293)
- [Do Users Write More Insecure Code with AI Assistants?](https://arxiv.org/abs/2211.03622)
- [AgentDojo: A Dynamic Environment to Evaluate Prompt Injection Attacks and Defenses for LLM Agents](https://arxiv.org/abs/2406.13352)
- [Who Is Prompt-Injecting Coding Agents? An Empirical Study of Hidden AI-Directed Text on GitHub](https://arxiv.org/abs/2611.28763)
- [Authority Is Not a String: A Capability-Scoped Harness for Prompt-Injection-Resistant Coding Agents](https://arxiv.org/abs/2609.08371)
- [Delegation Is the Attack Surface: Indirect Prompt Injection as Forgery in Coding Agents](https://arxiv.org/abs/2612.26127)
- [Mixture of Self-Improving Branches For Agent Harness Optimization](https://arxiv.org/abs/2609.37834)
- [AutoSaddler: Automatic Harness Optimization with Durable Updates from Agent Execution Traces](https://arxiv.org/abs/2608.23041)
- [ActiveSaddler: Automated Curriculum Learning for Agent Harness Optimization](https://arxiv.org/abs/2610.00906)
- [Causal Improvement Graph for Agentic Harness Optimization](https://arxiv.org/abs/2610.05039)
- [Self-Evolving Coding Agents via Harness-Policy Optimization](https://arxiv.org/abs/2610.22791)
- [Harness-Aware Self-Evolving: Co-Evolving Model Weights, Harness, and Task Solutions](https://arxiv.org/abs/2607.03935)
- [Multi-Agent Harness Optimization Across Node, Edge, and Graph](https://arxiv.org/abs/2611.38998)
- [AutoDesign: Meta-Harness Optimization for Long-Horizon Agentic Design](https://arxiv.org/abs/2608.13560)

</details>
