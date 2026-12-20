---
title: "Building a coding agent with a coding agent: Loomcoding, a 9B model on an 8 GB GPU, and what the numbers say"
description: "A pilot with Loomcoding, its new Gauntlet mode and a local Qwen3.5-9B on an RTX 3060 Ti: what a step limit does to an agent, and why a green test run is not proof."
authors: [valdepeace]
date: "2026-11-04"
tags: [ai-agents, architecture, open-source]
---

What happens when you let a small model running on your own graphics card implement tasks inside the agent you are building, and you check its work independently instead of trusting what it reports?

That is the pilot behind this post. It is an in-progress study, so read the numbers as observations, not as a benchmark.

**Research snapshot:** one model · one 8 GB GPU · five agent runs on three tasks plus three Gauntlet runs · one sample per cell · zero benchmark claims.

<!--truncate-->

## The setup

Loomcoding is a code agent written in Rust with a terminal UI. Its orchestration model is agent → subagents → jobs, and it works against any provider, local ones included.

Throughout this post, "we" means me and Claude Code, the coding agent I used to build and run the pilot.

| Piece | What we used |
|---|---|
| GPU | RTX 3060 Ti, 8 GB |
| Model | Qwen3.5-9B, Q4_K_M quantization |
| Server | `llama-server` with two parallel slots (`-np 2`), flash attention, `q8_0` KV cache, reasoning effort at maximum, a slot context of about 35k tokens |
| Agent | Loomcoding, headless (`--print --yolo`), isolated profile, throw-away git worktree |
| Verifier | Claude Code, running the checks itself on the resulting tree |

An earlier, separate round in the same local lab (Claude Code against a 30B mixture-of-experts model, one sample per task) passed three of four small tasks. That is the kind of number this post refuses to over-read.

## The Gauntlet, briefly

Before the pilot we built a minimal **Gauntlet** mode into Loomcoding. The idea comes from a method for tasks with a real, inspectable quality bar: a **builder** agent writes, and an **independent critic** with a clean context judges the result.

Three design rules carry most of the value:

- The critic is read-only and **blind**: it sees two candidates in random order and is not told which one is the quality bar.
- A first "no gap" verdict is re-checked with the order swapped. If the two verdicts contradict each other, the result is inconclusive, not approved.
- Only an explicit human "accept" completes the run. A malformed verdict never counts as approval.

We got one thing wrong on the way. The first design had the critic answer "gap" or "no gap", but a blind critic does not know which candidate is the bar, so the answer could not mean anything. It now answers which candidate it prefers, and the coordinator, which knows the order, translates that into a gap or no gap.

The mode is covered by unit tests, an end-to-end test with a simulated provider, and a rendering test of how its phases look in the terminal. It was then exercised with the local model; see "The Gauntlet against the 9B" below.

## The problem the pilot exposed

Reading the code before running anything, two things stood out about the step limit (30 model rounds by default):

- The main agent stops at the limit **without a warning** and without a way to continue.
- A subagent that reaches it returns an error, its job is marked **failed**, and everything it had done is lost.

An agent that explores spends one step per read round, so it can run out before it writes anything. We wrote a proposal to count progress instead of rounds, to leave a hand-off report at the limit, to cap parallelism per provider, and to add an emergency stop. The pilot below is how we measure it.

```mermaid
flowchart LR
  T[Task file<br/>one goal, tests first] --> L[Loomcoding + Qwen 9B<br/>isolated worktree]
  L --> W[Changed tree]
  W --> V[Independent checks<br/>tests · fmt · clippy · mutation]
  V -->|pass| C[Commit on pilot branch]
  V -->|fail| R[Discard, sharpen task, retry]
  R --> T
```

## Results

| Run | Outcome | Model rounds | Read calls | `bash` calls | Wall time | Input tokens | Last request |
|---|---|---|---|---|---|---|---|
| Task 1, a config section | Passed, one lint nit fixed by hand | 14 of 30 | 5 | 5 | 251 s | 176,196 | 18,942 |
| Task 2, first attempt | **Failed** | **30 of 30** | 4 | 18 | 421 s | 547,274 | 31,439 |
| Task 2, second attempt | Passed after fixes | 20 of 30 | 2 | 11 | 608 s | 252,109 | 23,079 |
| Task 3, the agent loop itself, attempt 1 | **Failed**, step limit | 30 of 30 | 19 | n/a | n/a | n/a | n/a |
| Task 3, attempt 2, limit raised to 60 | **Failed**, step limit | 60 of 60 | 49 | n/a | n/a | n/a | n/a |

The first request of every run was 4,914 tokens, which is the real size of the base prompt. The growth after that comes from tool output piling up in the history.

## What we saw

**1. The step limit is not hypothetical.** In the failed attempt the agent used all 30 rounds and was cut while a `bash` call was pending. What spent them was less exploration than a mess it made itself: it rewrote a whole file, **deleted the seven existing tests** in it, left three stray files behind, and spent its last eleven rounds running commands to repair it.

**2. A sharper task changed the outcome.** The second attempt added explicit editing rules to the task: only small edits, never rewrite an existing file, never delete tests, no helper scripts. The agent then added about 76 lines and deleted none. With one sample per cell, this is a hint, not a result.

**3. The model never wrote a final message.** All three runs that finished (Task 1 and both Task 2 attempts) ended with an empty final answer, although every task demanded a written summary of the commands run. The headless mode printed nothing three times. A hand-off report cannot depend on the model volunteering one.

**4. Green tests were not enough.** In the passing attempts the agent's tests passed. Review found that two of them did not test what the task asked: a round mixing a read and a write was never exercised. A quick mutation (changing one `all` to `any` in the implementation) did not fail the agent's tests and did fail the strengthened ones. Lint and format checks also disagreed with the agent's own runs, because the repository contract and a stricter flag differ.

**5. The context came close to the ceiling.** The last request of the failed run was 31,439 tokens in a slot of about 35k. In our isolated profile the model catalog was empty, so Loomcoding did not know the context window and could not compact the history. That is a limit of this setup, and it overstates what a configured install would suffer.

**6. A bonus finding in the repository itself.** While verifying, a test that was already in the main branch failed about one run in three, because several tests change environment variables at the same time. It had nothing to do with the pilot, and it would have kept being blamed on whoever touched the code next.

**7. More budget did not fix exploration.** Task 3 touches the agent loop, a file of more than 600 lines. The model kept reading and never converged: 19 of 30 rounds were reads, and with the limit doubled to 60 it made 49 reads and still ran out. This is exactly the failure the proposal targets, and it shows that a bigger step budget alone only postpones it; the agent also needs a way to notice it is stuck and to hand over what it has.

## The Gauntlet against the 9B

Headless mode cannot complete a Gauntlet (the final acceptance needs a person), so we drove it from an ignored integration test that acts as a deterministic parent and never accepts. The task: implement a small provider wrapper whose skeleton and five failing tests already existed, with the real implementation as a hidden quality bar.

- **The builder copied the bar.** In one run the bar was a file the builder could read, and the candidate came out byte-for-byte identical to it. That is a flaw in our method, not in the model: for code the bar must not be readable by the builder.
- **The critic never delivered a verdict.** In three runs it either ran out of steps (28 `grep` calls in one) or ended without any final text (three reads, then "produced no final response"). With a strict profile (two reads, no `grep`, JSON required) it still ended empty.
- **Empty finals are systematic.** In these runs the last message reported output tokens but carried no text part. A direct request to the same server without tools did return content, so the cause sits in the tools-plus-reasoning path and is not yet pinned down.

So the answer to "does a blind critic help a 9B builder" is, for now, that we could not get a verdict out of a 9B critic, which is a result about the critic, not about the idea.

## What this does not show

- Three runs on two tasks, one sample per cell. There is no success rate here.
- One model on one GPU. Larger models, other quantizations and other providers may behave very differently.
- The tasks were written by us, with the test and the acceptance criteria already in them.
- The verifier is also a language model. We reduced that risk by running real commands and a mutation, not by asking it for an opinion.
- The Gauntlet ran three times against one model with no completed verdict, so nothing here says whether a blind critic helps a builder in general.

## What changes, and what comes next

The pilot supports the proposal but does not prove it. The plan is ten small tasks, each with its test first. Two are done and verified; the third failed twice with the 9B. The proposal gains three amendments from the evidence: a guard for stuck exploration, a forced final answer or hand-off report (the critic needs it too), and a quality bar the builder cannot read.

If you want to reproduce the method rather than the numbers: one goal per task file, tests written first, a throw-away worktree with an isolated profile, and verification you run yourself.
