---
title: "Picking the model per message: what I measured before proposing it to Crush"
description: "A pre-call router that fixes reasoning effort and model per message in Crush, the three decision engines I benchmarked on 300 real programming prompts, and why the confidence floor matters more than the model choice."
authors: ["valdepeace"]
date: "2026-09-28"
tags: [ai-agents, open-source, architecture]
---

Crush runs every turn with one model and one reasoning effort, configured once for the session. A "thanks!" and a broken concurrency bug cost the same and get the same effort. I built a router that asks a fast decision endpoint, once per user message, how much reasoning the turn needs and optionally which model should handle it. Before proposing it upstream I measured the idea on 300 real prompts, and the measurement changed what I was willing to claim.

<!--truncate-->

## What the router does

The router is a second, cheaper model call that runs *before* the agent turn. It does not answer the user: it returns a typed decision, built from the same two questions every time:

- `reasoning_effort`: a score over `low`, `medium`, `high`.
- `model_choice`: a choice over a pool of model ids you configure, each one described by capability.

That shape is the "System One" contract: a `state` (the user message) plus typed questions with closed options, answered with `Choice`, `Score` and a confidence per answer. Six backends speak it today, so the feature is not tied to one vendor: OpenRouter's own Decisions API, OpenCode Zen, TypeSafe, Vercel AI Gateway, Cloudflare Workers AI, and any self-hosted server implementing `POST /v1/systemone`.

```mermaid
sequenceDiagram
    participant U as You
    participant C as Coordinator
    participant R as Decision endpoint
    participant M as Model
    U->>C: message
    C->>R: state + questions (1.5 s timeout by default)
    alt answered with enough confidence
        R-->>C: effort, and model when the floor is cleared
    else disabled, erroring, slow or below the floor
        R-->>C: nothing usable
        Note over C: the turn keeps the session's static effort and model
    end
    C->>M: run the turn
```

Everything around the decision is designed to fail open. The router is off by default; a timeout, an HTTP error, an unusable answer or a low-confidence answer never blocks the turn and never changes behaviour. Reasoning effort and model choice are gated independently, because a classifier can be reasonable about effort and still be guessing about model ids it has never seen. The model gate defaults to a floor of `1 / len(model_pool)`, which is chance level: below that, the choice is treated as noise and the current model stays.

It is configured from `crushrc` with `option router ...`, has a settings dialog in the TUI, and shows the applied decision plus a running estimate of the cost saved in the sidebar. Sub-agent routing is opt-in and off by default.

## Why a benchmark, and not just the feature

The interesting risk is not whether a decision endpoint answers, it is whether the answer means anything. So I built a TypeScript harness that asks the same questions to three decision engines over the same 300 programming prompts from [WildChat-1M](https://huggingface.co/datasets/allenai/WildChat-1M), filtered to English or Spanish, non-toxic and non-redacted, with a closed pool of 16 models:

- **Jev** (`~typesafe/jev-latest`) through OpenRouter's Decisions API.
- **Kev 4B** through OpenRouter.
- **Laya**, self-hosted, through the same `POST /v1/systemone` contract.

The questions are byte-for-byte the ones the production router builds. Nothing executes the recommended model: the run measures decisions, latency and reliability, not the quality of the answer that would have followed.

## What the numbers say

| Engine | Valid | Most chosen models | `model_choice` confidence below 0.5 | Latency (mean) |
| --- | --- | --- | --- | --- |
| Jev | 300/300 | Claude Sonnet 5 (51%), GPT-6 Sol (34%) | 126/300 (42%) | 280 ms |
| Kev 4B | 296/300 | Claude Opus 5.5 (61%), Sonnet 5 (27%) | 296/300 | 465 ms |
| Laya | 298/300 | Gemini 3.1 Pro (83%) | 296/298 | 4,967 ms |

Two results decided the design of the feature.

**Every engine collapses on two or three models, and they do not collapse on the same ones.** On the same prompt and the same 16 candidates, model agreement between Jev and Laya was 4 out of 298 (1.3%). In a narrower pool of nine models, one per provider and price tier, it rose to 14%. Reasoning effort agreed 48.7% of the time on the wide pool and 52% on the tiers, better than the 33% you would get from three levels at random, but far from a rule you can lean on.

**The reported confidence does not support the model decision.** On the 16-model pool, Jev's mean `model_choice` confidence was 0.52, Kev's 0.11 and Laya's 0.16. Measured against the chance-level floor the router uses by default, Laya had *zero* decisions above it in the separate nine-model tier pool. With the automatic floor, a router backed by Laya would never switch models, which is the honest outcome: the signal was not there.

The same measurement motivated the other gate. Jev reached the default `confidence-threshold` of 0.7 on effort in 19% of prompts, Laya in none. So the effort answer is applied but flagged as low confidence most of the time, while the model answer is the one that has to prove itself before it is allowed to change anything. In practice, this feature is mostly an effort router today, and its model switching is conservative by construction.

## What this does not prove

I want to be precise about the limits, because the numbers look more impressive than they are.

- There is no ground truth. No label says which model *should* have answered each prompt, so agreement between engines is not accuracy, and neither is confidence.
- No outcome was measured. I did not run the chosen models, so there is no evidence yet about answer quality, tool success or real cost per task.
- The comparison between the earlier smaller-pool run and the 16-model run is confounded: both the size and the model ids changed, and a classifier's confidence depends on how familiar those ids are.
- Laya's ~5 seconds per decision rule it out as a pre-call router on this machine. Jev's ~280 ms is the number that makes the latency acceptable at all.
- The joint analysis across the three engines by shared prompt id is still pending, and Kev's retries are not reconciled in the published report.

## Where it stands

The work lives in a fork of [Crush](https://github.com/charmbracelet/crush) as [pull request #3969](https://github.com/charmbracelet/crush/pull/3969), with a [discussion](https://github.com/charmbracelet/crush/discussions/3968) open for the design questions I cannot answer alone, starting with whether a pre-call HTTP decision is acceptable for a CLI that cares about latency, or whether it needs a cheap local heuristic in front of it. The CLA is signed and there is no maintainer review yet.

The harness, the raw JSONL of every run and the reports are public at **[valdepeace.github.io/jev-labs](https://valdepeace.github.io/jev-labs/)**, with the code in [valdepeace/jev-labs](https://github.com/valdepeace/jev-labs). Every figure in this post can be recomputed from the versioned runs. The next step I would defend is not enabling model switching, it is running the router in shadow mode with a receipt per turn and measuring the outcome it was supposed to improve.
