---
title: "Más allá del desarrollo guiado por especificaciones, parte 2: qué implementan 23 proyectos"
description: "Un recorrido por el código de harnesses, meta-harnesses y orquestadores, con 23 flujos interactivos de Archify y referencias a commits concretos."
authors: [valdepeace]
date: "2026-12-20"
tags: [ai-agents, arquitectura, comparativa]
---

Cuando una metodología dice «no implementes hasta tener aprobación», ¿quién detiene la llamada a la herramienta? Busqué el punto en que manda el prompt, una persona o una política ejecutable.

<!--truncate-->

import ThemedImage from '@theme/ThemedImage';

[1. Taxonomía](./2026-12-20-agentic-sdlc-taxonomy.md) · **2. Proyectos** · [3. Arquitectura de referencia](./2026-12-20-agentic-sdlc-reference-architecture.md)

## Quién decide el siguiente paso

El **modelo** propone texto o acciones. Un **agente** itera con esas propuestas y los resultados que observa. El **harness de programación** gestiona ese bucle, reúne contexto, ofrece herramientas y decide cómo se ejecuta una acción. El **meta-harness** instala o coordina instrucciones y controles para los hosts. Un **orquestador** distribuye trabajo entre incidencias, espacios de trabajo o agentes. Un **motor de workflows** avanza un proceso según su estado y sus reglas de transición. El **entorno** pone los límites efectivos al acceso a archivos, procesos, red y credenciales.

Son responsabilidades que un producto puede combinar. Symphony despacha ejecuciones de Codex y Codex controla el bucle entre modelo y herramientas. En OpenHands, Canvas y el SDK permiten ver con claridad dónde termina la interfaz y empieza el runtime. AI-DLC emite una directiva tipada para el agente del host y espera su informe antes de calcular la siguiente.

<ThemedImage
  alt={"Qué ejecuta, configura y orquesta un agente de programación"}
  sources={{light: '/img/blog/agentic-sdlc/layer-model-es-light.svg', dark: '/img/blog/agentic-sdlc/layer-model-es-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/layer-model-es.html">Abrir diagrama interactivo</a>

## Puntos de extensión disponibles

| Host | Instrucciones y skills | Intercepción de llamadas | Ejecución y estado |
|---|---|---|---|
| Claude Code | Archivos CLAUDE.md y skills; lee AGENTS.md cuando no hay CLAUDE.md | Hooks de comandos y otros manejadores | Reglas de permisos, sandbox de shell opcional y transcripciones |
| Codex | AGENTS.md, variantes y skills | Manejadores ejecutables y MCP | Política de aprobación de comandos, sandbox del sistema y registros persistentes |
| OpenCode | Búsqueda de instrucciones y skills | Plugins en proceso y política de permisos gestionada | Sesiones cliente/servidor y estado en SQLite |
| Pi | Contexto de proyecto y skills | Extensiones TypeScript capaces de bloquear llamadas | Árbol de sesiones en JSONL y controles de confianza para recursos del proyecto |

Lo más portable es partir de un archivo de instrucciones y una skill. Un hook de comandos tiene un contrato distinto al de una extensión en proceso. Por ejemplo, rsc-harness puede instalar hooks de Claude que bloquean acciones para algunas reglas de ramas y de revisión. Llevar el prompt a otro host conserva la regla escrita. Para imponerla del mismo modo hace falta un adaptador que pueda interrumpir la acción.

## Inventario de proyectos

He ordenado las entradas por estrellas de GitHub en la fecha del estudio. Las estrellas miden atención en ese momento. La cobertura varía: de Claude Code y Kiro consulté la interfaz pública y la documentación, OpenHands Canvas y su SDK son bases de código distintas, y Archify entra como herramienta de diagramación con su propio flujo de validación.

| Proyecto | Estrellas | Responsabilidad |
| --- | --- | --- |
| [Superpowers](#obra-superpowers) | 341.104 | Paquete de skills |
| [OpenCode](#anomalyco-opencode) | 234.669 | Harness de programación |
| [Claude Code](#anthropics-claude-code) | 159.836 | Harness de programación, interfaz pública |
| [Spec Kit](#github-spec-kit) | 156.338 | Meta-harness y motor de workflows |
| [Codex CLI](#openai-codex) | 139.288 | Harness de programación |
| [Pi](#earendil-works-pi) | 127.842 | Harness de programación |
| [Archify](#tt-a1i-archify) | 112.574 | Herramienta de diagramas |
| [OpenHands Canvas](#openhands-openhands) | 95.922 | Interfaz cliente |
| [OpenSpec](#fission-ai-openspec) | 77.456 | Meta-harness y CLI de especificaciones |
| [BMAD Method](#bmad-code-org-bmad-method) | 57.058 | Kit metodológico |
| [Task Master](#eyaltoledano-claude-task-master) | 28.641 | CLI de planificación y servidor MCP |
| [Symphony](#openai-symphony) | 28.551 | Orquestador de incidencias |
| [SWE-agent](#swe-agent-swe-agent) | 21.005 | Harness de investigación |
| [gentle-ai](#gentleman-programming-gentle-ai) | 10.059 | Meta-harness |
| [AI-DLC Workflows](#awslabs-aidlc-workflows) | 6647 | Meta-harness y motor de workflows |
| [Agent OS](#buildermethods-agent-os) | 5705 | Kit de estándares y especificaciones |
| [Kiro](#kirodotdev-kiro) | 4560 | IDE, interfaz pública |
| [gentle-shell](#gentleman-programming-gentle-shell) | 3510 | Distribución y extensiones de Pi |
| [OpenHands SDK](#openhands-software-agent-sdk) | 1542 | Harness de programación y servidor |
| [rsc-harness](#ericrisco-rsc-harness) | 744 | Meta-harness |
| [PDD Kit](#githubnext-pdd-kit) | 336 | Kit de verificación formal |
| [Tessl SDD tile](#tesslio-spec-driven-development-tile) | 61 | Skills y scripts de validación |
| [OneHill ASDD](#onehillai-asdd) | 6 | Gobernanza de contribuciones |

<details>
<summary>Cobertura de las 16 fases del ciclo de vida</summary>

R = evidencia en el repositorio, incluso plantillas y scripts. D = solo documentación externa. P = cobertura parcial. — = la ficha no aportó evidencia. N/A = fuera del alcance. La evidencia de un archivo de instrucciones no implica que se imponga por código ni que se ejecutara un despliegue.

| Proyecto | Necesidad | Requisitos | Análisis | Spec | Diseño | Plan | Implementación | Pruebas |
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

| Proyecto | Revisión | Seguridad | CI | Despliegue | Telemetría | Operación | Mantenimiento | Mejora |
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

## Qué controles pude seguir en el código

**El código puede imponer un contrato acotado.** OpenSpec comprueba con código los deltas estructurados y su CLI de archivado puede aplicarlos; su skill para el agente los fusiona por su cuenta y después valida. Spec Kit tiene prompts generados y también un motor aparte con pasos de revisión. PDD Kit registra evidencia y confianza en torno a propiedades formales. El control de admisión de OneHill puede impedir que un PR llegue a la revisión por modelo: el job de revisión solo se ejecuta si la admisión pasó. Task Master valida con un esquema las tareas que genera el modelo y rechaza ciclos de dependencias; su autopilot añade controles de fase RED/GREEN, aunque se basan en los recuentos de pruebas que informa el agente. En todos estos casos puedes señalar qué dispara el control y qué resultado produce.

**El modelo sigue haciendo el trabajo interpretativo.** Una lista obligatoria dentro de una skill guía la conducta. Tiene un punto de control efectivo cuando un hook, un motor, un job de CI u otro consumidor verifica el artefacto y bloquea la siguiente acción. En AI-DLC, el motor decide la directiva siguiente. El agente del host sigue interpretando los requisitos y redactando el contenido. De forma parecida, gentle-ai deja ODD en las instrucciones, incluido el tamaño de cada tarea, y lleva a Go la evaluación de riesgo y la transacción de revisión. En Pi, gentle-shell además comprueba por código el lanzamiento de subagentes.

**Cada transición aprobada responde a una pregunta concreta.** Un validador de deltas confirma que el cambio cumple las reglas que comprueba. Una prueba formal se aplica a una propiedad y a unos supuestos explícitos. Una aprobación registrada confirma que alguien o algo tenía autoridad para aprobar. El comportamiento en producción también requiere evidencia del entorno.

## Cómo trabajan los proyectos

Cada esquema sigue un recorrido principal, con sus controles y sus salidas de error. En el visor interactivo puedes ver el detalle de cada paso y sus referencias cuando el código es público. Los diagramas de proyecto comparten el idioma de las referencias de código (inglés). Los textos y pies están en ambos idiomas.

### Superpowers {#obra-superpowers}

Un hook de SessionStart inyecta la regla de uso de skills; estas guían un flujo de diseño previo con planificación, implementación y revisión.

[Repositorio en `522986d`](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195) · [`skills/brainstorming/SKILL.md:306`](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md#L306) · [`skills/subagent-driven-development/SKILL.md:260`](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/subagent-driven-development/SKILL.md#L260)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"Un hook de SessionStart inyecta la regla de uso de skills; estas guían un flujo de diseño previo con planificación, implementación y revisión."}
  sources={{light: '/img/blog/agentic-sdlc/obra__superpowers-light.svg', dark: '/img/blog/agentic-sdlc/obra__superpowers-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/obra__superpowers.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### OpenCode {#anomalyco-opencode}

Una sesión del servidor reúne contexto y pasa las llamadas del modelo por permisos y hooks de plugins.

[Repositorio en `bea60a0`](https://github.com/anomalyco/opencode/tree/bea60a0482d7a60968aba25d439bf92b5adc5eb3) · [`packages/core/src/permission.ts:254`](https://github.com/anomalyco/opencode/blob/bea60a0482d7a60968aba25d439bf92b5adc5eb3/packages/core/src/permission.ts#L254) · [`packages/core/src/tool/plugin/shell.ts:503`](https://github.com/anomalyco/opencode/blob/bea60a0482d7a60968aba25d439bf92b5adc5eb3/packages/core/src/tool/plugin/shell.ts#L503)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"Una sesión del servidor reúne contexto y pasa las llamadas del modelo por permisos y hooks de plugins."}
  sources={{light: '/img/blog/agentic-sdlc/anomalyco__opencode-light.svg', dark: '/img/blog/agentic-sdlc/anomalyco__opencode-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/anomalyco__opencode.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### Claude Code {#anthropics-claude-code}

El ciclo documentado expone decisiones de hooks, permisos y ejecución. El código del bucle es cerrado.

[Repositorio en `2e0468c`](https://github.com/anthropics/claude-code/tree/2e0468c387578a14e6f5facb759beb661cccb7cb) · [`examples/settings/settings-strict.json:3`](https://github.com/anthropics/claude-code/blob/2e0468c387578a14e6f5facb759beb661cccb7cb/examples/settings/settings-strict.json#L3) · [`examples/settings/settings-bash-sandbox.json:4`](https://github.com/anthropics/claude-code/blob/2e0468c387578a14e6f5facb759beb661cccb7cb/examples/settings/settings-bash-sandbox.json#L4) · [Documentación del flujo](https://code.claude.com/docs/en/hooks)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"El ciclo documentado expone decisiones de hooks, permisos y ejecución. El código del bucle es cerrado."}
  sources={{light: '/img/blog/agentic-sdlc/anthropics__claude-code-light.svg', dark: '/img/blog/agentic-sdlc/anthropics__claude-code-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/anthropics__claude-code.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### Spec Kit {#github-spec-kit}

Las skills generadas organizan specs y tareas. Un motor aparte persiste el estado y aplica pasos de revisión.

[Repositorio en `ef49c03`](https://github.com/github/spec-kit/tree/ef49c03881f773da55019f50bc41156a6334ec43) · [`templates/commands/implement.md:4`](https://github.com/github/spec-kit/blob/ef49c03881f773da55019f50bc41156a6334ec43/templates/commands/implement.md#L4) · [`scripts/bash/check-prerequisites.sh:139`](https://github.com/github/spec-kit/blob/ef49c03881f773da55019f50bc41156a6334ec43/scripts/bash/check-prerequisites.sh#L139)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"Las skills generadas organizan specs y tareas. Un motor aparte persiste el estado y aplica pasos de revisión."}
  sources={{light: '/img/blog/agentic-sdlc/github__spec-kit-light.svg', dark: '/img/blog/agentic-sdlc/github__spec-kit-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/github__spec-kit.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### Codex CLI {#openai-codex}

El bucle de turno pasa las llamadas por decisiones de hooks, política de comandos y sandbox.

[Repositorio en `ad29dc1`](https://github.com/openai/codex/tree/ad29dc197acc3e38c27f01969b6826214825e188) · [`codex-rs/core/src/exec_policy.rs:423`](https://github.com/openai/codex/blob/ad29dc197acc3e38c27f01969b6826214825e188/codex-rs/core/src/exec_policy.rs#L423) · [`codex-rs/core/src/tools/orchestrator.rs:186`](https://github.com/openai/codex/blob/ad29dc197acc3e38c27f01969b6826214825e188/codex-rs/core/src/tools/orchestrator.rs#L186)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"El bucle de turno pasa las llamadas por decisiones de hooks, política de comandos y sandbox."}
  sources={{light: '/img/blog/agentic-sdlc/openai__codex-light.svg', dark: '/img/blog/agentic-sdlc/openai__codex-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/openai__codex.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### Pi {#earendil-works-pi}

Las extensiones pueden interceptar llamadas a herramientas. Las sesiones se guardan en un árbol JSONL.

[Repositorio en `6ee9ee0`](https://github.com/earendil-works/pi/tree/6ee9ee033da79cef055c6503102a4eede4e85c08) · [`packages/coding-agent/src/core/agent-session.ts:774`](https://github.com/earendil-works/pi/blob/6ee9ee033da79cef055c6503102a4eede4e85c08/packages/coding-agent/src/core/agent-session.ts#L774) · [`packages/agent/src/agent-loop.ts:737`](https://github.com/earendil-works/pi/blob/6ee9ee033da79cef055c6503102a4eede4e85c08/packages/agent/src/agent-loop.ts#L737)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"Las extensiones pueden interceptar llamadas a herramientas. Las sesiones se guardan en un árbol JSONL."}
  sources={{light: '/img/blog/agentic-sdlc/earendil-works__pi-light.svg', dark: '/img/blog/agentic-sdlc/earendil-works__pi-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/earendil-works__pi.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### Archify {#tt-a1i-archify}

La finalización renderiza el candidato con su validación, comprueba de forma estricta el HTML y su procedencia, lo inspecciona en Chrome sin interfaz y se detiene en el primer control que falla.

[Repositorio en `fdca69d`](https://github.com/tt-a1i/archify/tree/fdca69ddb12499a0f1c9264f1857a8410bf3df49) · [`archify/bin/finalize.mjs:1313`](https://github.com/tt-a1i/archify/blob/fdca69ddb12499a0f1c9264f1857a8410bf3df49/archify/bin/finalize.mjs#L1313) · [`archify/bin/finalize.mjs:575`](https://github.com/tt-a1i/archify/blob/fdca69ddb12499a0f1c9264f1857a8410bf3df49/archify/bin/finalize.mjs#L575)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"La finalización renderiza el candidato con su validación, comprueba de forma estricta el HTML y su procedencia, lo inspecciona en Chrome sin interfaz y se detiene en el primer control que falla."}
  sources={{light: '/img/blog/agentic-sdlc/tt-a1i__archify-light.svg', dark: '/img/blog/agentic-sdlc/tt-a1i__archify-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/tt-a1i__archify.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### OpenHands Canvas {#openhands-openhands}

Canvas comprueba la compatibilidad con Agent Server y recibe el estado de la conversación desde ese runtime.

[Repositorio en `d706732`](https://github.com/OpenHands/OpenHands/tree/d7067329bae6315f348279ade363e9a1a4d3d25d) · [`src/api/agent-server-compatibility.ts:276`](https://github.com/OpenHands/OpenHands/blob/d7067329bae6315f348279ade363e9a1a4d3d25d/src/api/agent-server-compatibility.ts#L276) · [`src/api/option-service/option-service.api.ts:6`](https://github.com/OpenHands/OpenHands/blob/d7067329bae6315f348279ade363e9a1a4d3d25d/src/api/option-service/option-service.api.ts#L6)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"Canvas comprueba la compatibilidad con Agent Server y recibe el estado de la conversación desde ese runtime."}
  sources={{light: '/img/blog/agentic-sdlc/OpenHands__OpenHands-light.svg', dark: '/img/blog/agentic-sdlc/OpenHands__OpenHands-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/OpenHands__OpenHands.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### OpenSpec {#fission-ai-openspec}

Un cambio mantiene sus deltas separados hasta que el archivado los fusiona en las specs vivas. La skill del agente fusiona y luego valida; un comando de CLI puede hacer ambas cosas en código.

[Repositorio en `b63cc4f`](https://github.com/Fission-AI/OpenSpec/tree/b63cc4fb9a9c57b3685d2189113107eefca8ffcb) · [`src/core/archive.ts:1557`](https://github.com/Fission-AI/OpenSpec/blob/b63cc4fb9a9c57b3685d2189113107eefca8ffcb/src/core/archive.ts#L1557) · [`skills/openspec-sync-specs/SKILL.md:183`](https://github.com/Fission-AI/OpenSpec/blob/b63cc4fb9a9c57b3685d2189113107eefca8ffcb/skills/openspec-sync-specs/SKILL.md#L183)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"Un cambio mantiene sus deltas separados hasta que el archivado los fusiona en las specs vivas. La skill del agente fusiona y luego valida; un comando de CLI puede hacer ambas cosas en código."}
  sources={{light: '/img/blog/agentic-sdlc/Fission-AI__OpenSpec-light.svg', dark: '/img/blog/agentic-sdlc/Fission-AI__OpenSpec-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/Fission-AI__OpenSpec.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### BMAD Method {#bmad-code-org-bmad-method}

Las skills de cada rol llevan el plan a tickets, implementación y revisión. Los scripts gestionan operaciones estructuradas.

[Repositorio en `466d382`](https://github.com/bmad-code-org/BMAD-METHOD/tree/466d3822ba28eeff215d08a52500b2aa4df06cf3) · [`skills/method/bmad-build/workflow.md:12`](https://github.com/bmad-code-org/BMAD-METHOD/blob/466d3822ba28eeff215d08a52500b2aa4df06cf3/skills/method/bmad-build/workflow.md#L12) · [`skills/method/bmad-build/step-02-plan.md:43`](https://github.com/bmad-code-org/BMAD-METHOD/blob/466d3822ba28eeff215d08a52500b2aa4df06cf3/skills/method/bmad-build/step-02-plan.md#L43)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"Las skills de cada rol llevan el plan a tickets, implementación y revisión. Los scripts gestionan operaciones estructuradas."}
  sources={{light: '/img/blog/agentic-sdlc/bmad-code-org__BMAD-METHOD-light.svg', dark: '/img/blog/agentic-sdlc/bmad-code-org__BMAD-METHOD-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/bmad-code-org__BMAD-METHOD.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### Task Master {#eyaltoledano-claude-task-master}

Un PRD se convierte en un grafo de tareas validado con un esquema para el host, con controles de fase opcionales en autopilot sobre los resultados de pruebas que informa el agente.

[Repositorio en `c0c98d3`](https://github.com/eyaltoledano/claude-task-master/tree/c0c98d367c55296bfe69e65680625b6db437af02) · [`scripts/modules/task-manager/parse-prd/parse-prd-config.js:28`](https://github.com/eyaltoledano/claude-task-master/blob/c0c98d367c55296bfe69e65680625b6db437af02/scripts/modules/task-manager/parse-prd/parse-prd-config.js#L28) · [`scripts/modules/task-manager/parse-prd/parse-prd-non-streaming.js:38`](https://github.com/eyaltoledano/claude-task-master/blob/c0c98d367c55296bfe69e65680625b6db437af02/scripts/modules/task-manager/parse-prd/parse-prd-non-streaming.js#L38)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"Un PRD se convierte en un grafo de tareas validado con un esquema para el host, con controles de fase opcionales en autopilot sobre los resultados de pruebas que informa el agente."}
  sources={{light: '/img/blog/agentic-sdlc/eyaltoledano__claude-task-master-light.svg', dark: '/img/blog/agentic-sdlc/eyaltoledano__claude-task-master-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/eyaltoledano__claude-task-master.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### Symphony {#openai-symphony}

Consulta el tracker, prepara un espacio acotado e inicia Codex. La aceptación queda en la revisión.

[Repositorio en `be10a1b`](https://github.com/openai/symphony/tree/be10a1b79df723d6d7612b5651c8522704dafb2e) · [`elixir/lib/symphony_elixir/orchestrator.ex:816`](https://github.com/openai/symphony/blob/be10a1b79df723d6d7612b5651c8522704dafb2e/elixir/lib/symphony_elixir/orchestrator.ex#L816) · [`elixir/lib/symphony_elixir/workspace.ex:483`](https://github.com/openai/symphony/blob/be10a1b79df723d6d7612b5651c8522704dafb2e/elixir/lib/symphony_elixir/workspace.ex#L483)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"Consulta el tracker, prepara un espacio acotado e inicia Codex. La aceptación queda en la revisión."}
  sources={{light: '/img/blog/agentic-sdlc/openai__symphony-light.svg', dark: '/img/blog/agentic-sdlc/openai__symphony-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/openai__symphony.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### SWE-agent {#swe-agent-swe-agent}

El runner por lotes guarda trayectorias y parches de acciones del modelo ejecutadas en un entorno aislado.

[Repositorio en `3ea751c`](https://github.com/SWE-agent/SWE-agent/tree/3ea751c087f32b16e039a2233dd6eefecef325d5) · [`sweagent/agent/agents.py:946`](https://github.com/SWE-agent/SWE-agent/blob/3ea751c087f32b16e039a2233dd6eefecef325d5/sweagent/agent/agents.py#L946) · [`sweagent/tools/tools.py:353`](https://github.com/SWE-agent/SWE-agent/blob/3ea751c087f32b16e039a2233dd6eefecef325d5/sweagent/tools/tools.py#L353)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"El runner por lotes guarda trayectorias y parches de acciones del modelo ejecutadas en un entorno aislado."}
  sources={{light: '/img/blog/agentic-sdlc/SWE-agent__SWE-agent-light.svg', dark: '/img/blog/agentic-sdlc/SWE-agent__SWE-agent-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/SWE-agent__SWE-agent.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### gentle-ai {#gentleman-programming-gentle-ai}

Los adaptadores instalan ODD como instrucciones de prompt. Tras cada commit de trabajo, el agente pide a Go que evalúe su riesgo; la revisión RDD solo se lanza cuando toca y la entrega sigue siendo humana.

[Repositorio en `ea03701`](https://github.com/Gentleman-Programming/gentle-ai/tree/ea03701d1b352667ffb129846b79c7a2354f8f34) · [`internal/components/agentguidance/routing.go:106`](https://github.com/Gentleman-Programming/gentle-ai/blob/ea03701d1b352667ffb129846b79c7a2354f8f34/internal/components/agentguidance/routing.go#L106) · [`internal/cli/review_assess.go:146`](https://github.com/Gentleman-Programming/gentle-ai/blob/ea03701d1b352667ffb129846b79c7a2354f8f34/internal/cli/review_assess.go#L146)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"Los adaptadores instalan ODD como instrucciones de prompt. Tras cada commit de trabajo, el agente pide a Go que evalúe su riesgo; la revisión RDD solo se lanza cuando toca y la entrega sigue siendo humana."}
  sources={{light: '/img/blog/agentic-sdlc/Gentleman-Programming__gentle-ai-light.svg', dark: '/img/blog/agentic-sdlc/Gentleman-Programming__gentle-ai-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/Gentleman-Programming__gentle-ai.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### AI-DLC Workflows {#awslabs-aidlc-workflows}

Una directiva determinista cada vez guía al conductor en el host. Hooks y comprobaciones de estado protegen transiciones concretas.

[Repositorio en `0966587`](https://github.com/awslabs/aidlc-workflows/tree/096658721dc82f423ee9c0eab922740d46925e95) · [`core/tools/aidlc-orchestrate.ts:30134`](https://github.com/awslabs/aidlc-workflows/blob/096658721dc82f423ee9c0eab922740d46925e95/core/tools/aidlc-orchestrate.ts#L30134) · [`core/hooks/aidlc-plan-approval-guard.ts:3632`](https://github.com/awslabs/aidlc-workflows/blob/096658721dc82f423ee9c0eab922740d46925e95/core/hooks/aidlc-plan-approval-guard.ts#L3632)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"Una directiva determinista cada vez guía al conductor en el host. Hooks y comprobaciones de estado protegen transiciones concretas."}
  sources={{light: '/img/blog/agentic-sdlc/awslabs__aidlc-workflows-light.svg', dark: '/img/blog/agentic-sdlc/awslabs__aidlc-workflows-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/awslabs__aidlc-workflows.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### Agent OS {#buildermethods-agent-os}

El instalador resuelve la herencia de perfiles. Los comandos de prompts descubren e indexan estándares para perfilar specs.

[Repositorio en `e892e61`](https://github.com/buildermethods/agent-os/tree/e892e61d322759165e7d9173e92c1010406c9f4d) · [`scripts/project-install.sh:112`](https://github.com/buildermethods/agent-os/blob/e892e61d322759165e7d9173e92c1010406c9f4d/scripts/project-install.sh#L112) · [`scripts/common-functions.sh:120`](https://github.com/buildermethods/agent-os/blob/e892e61d322759165e7d9173e92c1010406c9f4d/scripts/common-functions.sh#L120)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"El instalador resuelve la herencia de perfiles. Los comandos de prompts descubren e indexan estándares para perfilar specs."}
  sources={{light: '/img/blog/agentic-sdlc/buildermethods__agent-os-light.svg', dark: '/img/blog/agentic-sdlc/buildermethods__agent-os-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/buildermethods__agent-os.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### Kiro {#kirodotdev-kiro}

En el flujo documentado de Kiro que empieza por requisitos, apruebas primero los requisitos y luego el diseño antes de ejecutar las tareas.

[Repositorio en `efac9e3`](https://github.com/kirodotdev/Kiro/tree/efac9e3a1e15f48b347d83bf6e8d1488e6808520) · [Documentación del flujo](https://kiro.dev/docs/specs/)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"En el flujo documentado de Kiro que empieza por requisitos, apruebas primero los requisitos y luego el diseño antes de ejecutar las tareas."}
  sources={{light: '/img/blog/agentic-sdlc/kirodotdev__Kiro-light.svg', dark: '/img/blog/agentic-sdlc/kirodotdev__Kiro-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/kirodotdev__Kiro.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### gentle-shell {#gentleman-programming-gentle-shell}

El lanzador arranca Pi con sus extensiones. ODD llega como texto de prompt, pero el código admite cada escritor o verificador delegado y vigila cada llamada a herramientas.

[Repositorio en `09ae5d1`](https://github.com/Gentleman-Programming/gentle-shell/tree/09ae5d118ab9fe01fe09fa3e7aac5b09ef268c5c) · [`lib/bounded-writer-admission.ts:272`](https://github.com/Gentleman-Programming/gentle-shell/blob/09ae5d118ab9fe01fe09fa3e7aac5b09ef268c5c/lib/bounded-writer-admission.ts#L272) · [`extensions/gentle-ai.ts:1685`](https://github.com/Gentleman-Programming/gentle-shell/blob/09ae5d118ab9fe01fe09fa3e7aac5b09ef268c5c/extensions/gentle-ai.ts#L1685)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"El lanzador arranca Pi con sus extensiones. ODD llega como texto de prompt, pero el código admite cada escritor o verificador delegado y vigila cada llamada a herramientas."}
  sources={{light: '/img/blog/agentic-sdlc/Gentleman-Programming__gentle-shell-light.svg', dark: '/img/blog/agentic-sdlc/Gentleman-Programming__gentle-shell-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/Gentleman-Programming__gentle-shell.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### OpenHands SDK {#openhands-software-agent-sdk}

El bucle de conversación delega cada paso en el agente; si hay una política de confirmación configurada, puede pausar la ejecución antes de ejecutar una herramienta.

[Repositorio en `63e73d8`](https://github.com/OpenHands/software-agent-sdk/tree/63e73d8d4e7512a898eae1ade6e19fb66251e717) · [`openhands-sdk/openhands/sdk/agent/response_dispatch.py:203`](https://github.com/OpenHands/software-agent-sdk/blob/63e73d8d4e7512a898eae1ade6e19fb66251e717/openhands-sdk/openhands/sdk/agent/response_dispatch.py#L203) · [`openhands-sdk/openhands/sdk/agent/agent.py:1416`](https://github.com/OpenHands/software-agent-sdk/blob/63e73d8d4e7512a898eae1ade6e19fb66251e717/openhands-sdk/openhands/sdk/agent/agent.py#L1416)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"El bucle de conversación delega cada paso en el agente; si hay una política de confirmación configurada, puede pausar la ejecución antes de ejecutar una herramienta."}
  sources={{light: '/img/blog/agentic-sdlc/OpenHands__software-agent-sdk-light.svg', dark: '/img/blog/agentic-sdlc/OpenHands__software-agent-sdk-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/OpenHands__software-agent-sdk.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### rsc-harness {#ericrisco-rsc-harness}

La configuración aplica un plan aprobado a un host. Los modos cambian la profundidad de planificación y revisión.

[Repositorio en `6e6b4c1`](https://github.com/ericrisco/rsc-harness/tree/6e6b4c193053dcb6b933a66c8b86327e55c3ffcc) · [`scripts/rsc.js:306`](https://github.com/ericrisco/rsc-harness/blob/6e6b4c193053dcb6b933a66c8b86327e55c3ffcc/scripts/rsc.js#L306) · [`scripts/lib/onboarding.js:387`](https://github.com/ericrisco/rsc-harness/blob/6e6b4c193053dcb6b933a66c8b86327e55c3ffcc/scripts/lib/onboarding.js#L387)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"La configuración aplica un plan aprobado a un host. Los modos cambian la profundidad de planificación y revisión."}
  sources={{light: '/img/blog/agentic-sdlc/ericrisco__rsc-harness-light.svg', dark: '/img/blog/agentic-sdlc/ericrisco__rsc-harness-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/ericrisco__rsc-harness.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### PDD Kit {#githubnext-pdd-kit}

Dirige el plan a backends de prueba formal y registra su evidencia, incluidos los supuestos de confianza.

[Repositorio en `6692088`](https://github.com/githubnext/pdd-kit/tree/669208890009047e686b40896cb8097e1527f22c) · [`packages/core/src/progress/evidence.ts:20`](https://github.com/githubnext/pdd-kit/blob/669208890009047e686b40896cb8097e1527f22c/packages/core/src/progress/evidence.ts#L20) · [`packages/core/docs/proof-backends.md:9`](https://github.com/githubnext/pdd-kit/blob/669208890009047e686b40896cb8097e1527f22c/packages/core/docs/proof-backends.md#L9)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"Dirige el plan a backends de prueba formal y registra su evidencia, incluidos los supuestos de confianza."}
  sources={{light: '/img/blog/agentic-sdlc/githubnext__pdd-kit-light.svg', dark: '/img/blog/agentic-sdlc/githubnext__pdd-kit-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/githubnext__pdd-kit.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### Tessl SDD tile {#tesslio-spec-driven-development-tile}

Las reglas de contexto y las skills guían desde requisitos a pruebas enlazadas. Los scripts pueden comprobar los enlaces.

[Repositorio en `b8fdff7`](https://github.com/tesslio/spec-driven-development-tile/tree/b8fdff700a5df98386d82d29f1ef3dc783092daf) · [`scripts/check-spec-links.sh:56`](https://github.com/tesslio/spec-driven-development-tile/blob/b8fdff700a5df98386d82d29f1ef3dc783092daf/scripts/check-spec-links.sh#L56) · [`skills/spec-verification/SKILL.md:35`](https://github.com/tesslio/spec-driven-development-tile/blob/b8fdff700a5df98386d82d29f1ef3dc783092daf/skills/spec-verification/SKILL.md#L35)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"Las reglas de contexto y las skills guían desde requisitos a pruebas enlazadas. Los scripts pueden comprobar los enlaces."}
  sources={{light: '/img/blog/agentic-sdlc/tesslio__spec-driven-development-tile-light.svg', dark: '/img/blog/agentic-sdlc/tesslio__spec-driven-development-tile-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/tesslio__spec-driven-development-tile.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### OneHill ASDD {#onehillai-asdd}

Un control determinista decide si el PR pasa a revisión por modelo. Una política separada limita las acciones de publicación.

[Repositorio en `5508b78`](https://github.com/OneHillAI/ASDD/tree/5508b78a2176af10a7f1abbafa40eff706b2cfc1) · [`.github/asdd/intake-check.sh:233`](https://github.com/OneHillAI/ASDD/blob/5508b78a2176af10a7f1abbafa40eff706b2cfc1/.github/asdd/intake-check.sh#L233) · [`.github/workflows/pr-review.yml:47`](https://github.com/OneHillAI/ASDD/blob/5508b78a2176af10a7f1abbafa40eff706b2cfc1/.github/workflows/pr-review.yml#L47)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"Un control determinista decide si el PR pasa a revisión por modelo. Una política separada limita las acciones de publicación."}
  sources={{light: '/img/blog/agentic-sdlc/OneHillAI__ASDD-light.svg', dark: '/img/blog/agentic-sdlc/OneHillAI__ASDD-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/OneHillAI__ASDD.html">Abrir diagrama interactivo (en inglés)</a>

</details>

La frontera común está donde la propuesta del modelo pasa a ser una acción. En la parte 3 la hago explícita en una arquitectura propuesta y planteo cómo medir si merece la pena mantenerla.
