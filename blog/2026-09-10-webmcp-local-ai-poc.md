---
title: "A small experiment with WebMCP and Chrome's local AI"
description: "A Vite PoC that combines Chrome's Prompt API with WebMCP tools to expose local incident summarization and classification."
authors: ["valdepeace"]
date: "2026-09-10"
tags: [ai-agents, webmcp, javascript, proof-of-concept]
---

I wanted to test a narrow idea: can a browser application expose useful capabilities to an agent without adding a backend or an inference service? The result is a small [WebMCP + local AI PoC](https://github.com/valdepeace/poc-webmpc-model) that manages sample incidents, summarizes them and suggests a classification.

<!--truncate-->

## The experiment

The application runs entirely in the browser. Its interface displays incidents and lets a user request a summary or classification. The same business logic is also registered as three WebMCP tools:

- `listar_incidencias`
- `resumir_incidencia`
- `clasificar_incidencia`

(Like the sample data, the tool names are in Spanish.)

The model work is performed through Chrome's [Prompt API](https://developer.chrome.com/docs/ai/prompt-api), using the `LanguageModel` interface and the on-device model that Chrome currently documents as Gemini Nano. WebMCP does a different job: `document.modelContext` describes and exposes functions that an external compatible agent or inspector can discover and invoke. Registering a tool does not make the local model an autonomous agent; the consumer still decides which tool to call and when.

## One logic path, two callers

The important design choice is keeping the UI and WebMCP on the same implementation:

```mermaid
flowchart LR
    UI["Browser UI"] --> Logic["Shared incident logic"]
    Tool["WebMCP execute"] --> Logic
    Logic --> Model["Chrome Prompt API"]
    Agent["External agent or inspector"] --> Tool
```

That makes the PoC useful as a small integration test rather than a second, unrelated demo. Clicking a button exercises the UI path; calling `document.modelContext.executeTool(...)` exercises the WebMCP path. Both eventually use the same prompt and output validation.

## What is deliberately out of scope

There is no backend, authentication, persistence, API key, cloud-model fallback or autonomous planning loop. Incidents stay in memory in the tab. The application can guarantee that its own summarization and classification happen through the browser's local Prompt API, but it cannot control what an external WebMCP consumer does with the returned text.

The classification result is constrained to JSON and validated again in application code. User-provided incident text is treated as untrusted data, rendered with `textContent`, and surrounded by explicit prompt boundaries. Those are useful mitigations, not a claim that prompt injection is solved.

## What I checked

The repository README records the verification performed on Windows 11 with Node 24 and Chrome 152: the production build succeeded, the UI invoked the local model, structured classification returned valid data, unsafe HTML remained text, and the tools were discovered and called through `document.modelContext` in DevTools.

The WebMCP Tool Inspector extension and a first-time multi-gigabyte model download remain manual follow-ups. The browser APIs are experimental, so the requirements and flags should be checked again before treating this as a production recipe.

The complete source, setup commands and limitations are in the [GitHub repository](https://github.com/valdepeace/poc-webmpc-model).
