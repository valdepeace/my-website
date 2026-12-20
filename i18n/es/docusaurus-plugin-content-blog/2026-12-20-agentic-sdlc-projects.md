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
| Claude Code | Archivos de instrucciones y skills, con soporte de AGENTS.md en las superficies de compatibilidad documentadas | Hooks de comandos y otros manejadores | Reglas de permisos, sandbox de shell opcional y transcripciones |
| Codex | AGENTS.md, variantes y skills | Manejadores ejecutables y MCP | Política de aprobación de comandos, sandbox del sistema y registros persistentes |
| OpenCode | Búsqueda de instrucciones y skills | Plugins en proceso y política de permisos gestionada | Sesiones cliente/servidor y estado en SQLite |
| Pi | Contexto de proyecto y skills | Extensiones TypeScript capaces de bloquear llamadas | Árbol de sesiones en JSONL y controles de confianza para recursos del proyecto |

Lo más portable es partir de un archivo de instrucciones y una skill. Un hook de comandos tiene un contrato distinto al de una extensión en proceso. Por ejemplo, rsc-harness puede instalar hooks de Claude que bloquean acciones para algunas reglas de revisión. Llevar el prompt a otro host conserva la regla escrita. Para imponerla del mismo modo hace falta un adaptador que pueda interrumpir la acción.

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
| Claude Code | — | — | P | — | — | P | R | P |
| Spec Kit | P | R | R | R | P | R | R | P |
| Codex CLI | — | — | P | — | — | P | R | P |
| Pi | — | — | — | — | — | P | R | P |
| Archify | N/A | N/A | N/A | N/A | N/A | N/A | N/A | N/A |
| OpenHands Canvas | — | P | P | — | — | P | P | P |
| OpenSpec | P | R | P | R | R | R | P | P |
| BMAD Method | R | R | R | R | R | R | R | P |
| Task Master | P | P | R | P | — | R | P | P |
| Symphony | P | — | D | P | — | D | R | D |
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
| BMAD Method | R | — | P | — | — | — | P | R |
| Task Master | P | — | P | — | P | — | P | P |
| Symphony | D | P | P | — | R | P | P | D |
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

**El código puede imponer un contrato acotado.** OpenSpec puede comprobar y aplicar deltas estructurados. Spec Kit tiene prompts generados y también un motor aparte con pasos de revisión. PDD Kit registra evidencia y confianza en torno a propiedades formales. El control de admisión de OneHill puede parar un PR antes de que arranque el workflow de revisión. Task Master valida salidas estructuradas y comprueba fases de TDD en el recorrido de autopilot. En todos estos casos puedes señalar qué dispara el control y qué resultado produce.

**El modelo sigue haciendo el trabajo interpretativo.** Una lista obligatoria dentro de una skill guía la conducta. Tiene un punto de control efectivo cuando un hook, un motor, un job de CI u otro consumidor verifica el artefacto y bloquea la siguiente acción. En AI-DLC, el motor decide la directiva siguiente. El agente del host sigue interpretando los requisitos y redactando el contenido. De forma parecida, gentle-ai pone el dimensionamiento de ODD en instrucciones y la transacción de revisión en Go.

**Cada transición aprobada responde a una pregunta concreta.** Un validador de deltas confirma que el cambio cumple las reglas que comprueba. Una prueba formal se aplica a una propiedad y a unos supuestos explícitos. Una aprobación registrada confirma que alguien o algo tenía autoridad para aprobar. El comportamiento en producción también requiere evidencia del entorno.

## Cómo trabajan los proyectos

Cada esquema sigue un recorrido concreto. En el visor interactivo puedes inspeccionar los pasos, sus controles y las referencias cuando el código es público. Los diagramas de proyecto comparten el idioma de las referencias de código (inglés). Los textos y pies están en ambos idiomas.

### Superpowers {#obra-superpowers}

Un bootstrap de SessionStart carga un flujo de diseño previo con planificación, implementación y revisión.

[Repositorio en `522986d`](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195) · [`hooks/hooks.json:3`](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/hooks/hooks.json#L3) · [`hooks/session-start:139`](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/hooks/session-start#L139)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"Un bootstrap de SessionStart carga un flujo de diseño previo con planificación, implementación y revisión."}
  sources={{light: '/img/blog/agentic-sdlc/obra__superpowers-light.svg', dark: '/img/blog/agentic-sdlc/obra__superpowers-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/obra__superpowers.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### OpenCode {#anomalyco-opencode}

Una sesión del servidor reúne contexto y pasa las llamadas del modelo por permisos y hooks de plugins.

[Repositorio en `bea60a0`](https://github.com/anomalyco/opencode/tree/bea60a0482d7a60968aba25d439bf92b5adc5eb3) · [`packages/core/src/instruction-discovery.ts:129`](https://github.com/anomalyco/opencode/blob/bea60a0482d7a60968aba25d439bf92b5adc5eb3/packages/core/src/instruction-discovery.ts#L129) · [`packages/core/src/config/plugin/skill.ts:286`](https://github.com/anomalyco/opencode/blob/bea60a0482d7a60968aba25d439bf92b5adc5eb3/packages/core/src/config/plugin/skill.ts#L286)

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

[Repositorio en `2e0468c`](https://github.com/anthropics/claude-code/tree/2e0468c387578a14e6f5facb759beb661cccb7cb) · [Documentación del flujo](https://code.claude.com/docs/en/hooks)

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

[Repositorio en `ef49c03`](https://github.com/github/spec-kit/tree/ef49c03881f773da55019f50bc41156a6334ec43) · [`templates/commands/implement.md:149`](https://github.com/github/spec-kit/blob/ef49c03881f773da55019f50bc41156a6334ec43/templates/commands/implement.md#L149) · [`scripts/bash/check-prerequisites.sh:139`](https://github.com/github/spec-kit/blob/ef49c03881f773da55019f50bc41156a6334ec43/scripts/bash/check-prerequisites.sh#L139)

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

[Repositorio en `ad29dc1`](https://github.com/openai/codex/tree/ad29dc197acc3e38c27f01969b6826214825e188) · [`codex-rs/core/src/agents_md.rs:74`](https://github.com/openai/codex/blob/ad29dc197acc3e38c27f01969b6826214825e188/codex-rs/core/src/agents_md.rs#L74) · [`codex-rs/ext/skills/src/loader/mod.rs:22`](https://github.com/openai/codex/blob/ad29dc197acc3e38c27f01969b6826214825e188/codex-rs/ext/skills/src/loader/mod.rs#L22)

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

[Repositorio en `6ee9ee0`](https://github.com/earendil-works/pi/tree/6ee9ee033da79cef055c6503102a4eede4e85c08) · [`packages/coding-agent/src/core/resource-loader.ts:215`](https://github.com/earendil-works/pi/blob/6ee9ee033da79cef055c6503102a4eede4e85c08/packages/coding-agent/src/core/resource-loader.ts#L215) · [`packages/coding-agent/src/core/skills.ts:195`](https://github.com/earendil-works/pi/blob/6ee9ee033da79cef055c6503102a4eede4e85c08/packages/coding-agent/src/core/skills.ts#L195)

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

La finalización valida el candidato, entrega HTML, comprueba la procedencia y lo abre en un navegador real.

[Repositorio en `fdca69d`](https://github.com/tt-a1i/archify/tree/fdca69ddb12499a0f1c9264f1857a8410bf3df49) · [`archify/bin/finalize.mjs:26`](https://github.com/tt-a1i/archify/blob/fdca69ddb12499a0f1c9264f1857a8410bf3df49/archify/bin/finalize.mjs#L26)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"La finalización valida el candidato, entrega HTML, comprueba la procedencia y lo abre en un navegador real."}
  sources={{light: '/img/blog/agentic-sdlc/tt-a1i__archify-light.svg', dark: '/img/blog/agentic-sdlc/tt-a1i__archify-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/tt-a1i__archify.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### OpenHands Canvas {#openhands-openhands}

Canvas comprueba la compatibilidad con Agent Server y recibe el estado de la conversación desde ese runtime.

[Repositorio en `d706732`](https://github.com/OpenHands/OpenHands/tree/d7067329bae6315f348279ade363e9a1a4d3d25d) · [`src/api/agent-server-compatibility.ts:276`](https://github.com/OpenHands/OpenHands/blob/d7067329bae6315f348279ade363e9a1a4d3d25d/src/api/agent-server-compatibility.ts#L276) · [`src/api/agent-server-adapter.ts:1384`](https://github.com/OpenHands/OpenHands/blob/d7067329bae6315f348279ade363e9a1a4d3d25d/src/api/agent-server-adapter.ts#L1384)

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

Un cambio mantiene sus deltas separados hasta que el archivado los comprueba y aplica.

[Repositorio en `b63cc4f`](https://github.com/Fission-AI/OpenSpec/tree/b63cc4fb9a9c57b3685d2189113107eefca8ffcb) · [`src/core/archive.ts:66`](https://github.com/Fission-AI/OpenSpec/blob/b63cc4fb9a9c57b3685d2189113107eefca8ffcb/src/core/archive.ts#L66) · [`schemas/spec-driven/schema.yaml:50`](https://github.com/Fission-AI/OpenSpec/blob/b63cc4fb9a9c57b3685d2189113107eefca8ffcb/schemas/spec-driven/schema.yaml#L50)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"Un cambio mantiene sus deltas separados hasta que el archivado los comprueba y aplica."}
  sources={{light: '/img/blog/agentic-sdlc/Fission-AI__OpenSpec-light.svg', dark: '/img/blog/agentic-sdlc/Fission-AI__OpenSpec-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/Fission-AI__OpenSpec.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### BMAD Method {#bmad-code-org-bmad-method}

Las skills de cada rol llevan el plan a tickets, implementación y revisión. Los scripts gestionan operaciones estructuradas.

[Repositorio en `466d382`](https://github.com/bmad-code-org/BMAD-METHOD/tree/466d3822ba28eeff215d08a52500b2aa4df06cf3) · [`skills/method/bmod-method/scripts/tickets.py:2011`](https://github.com/bmad-code-org/BMAD-METHOD/blob/466d3822ba28eeff215d08a52500b2aa4df06cf3/skills/method/bmod-method/scripts/tickets.py#L2011) · [`skills/method/bmad-build/workflow.md:12`](https://github.com/bmad-code-org/BMAD-METHOD/blob/466d3822ba28eeff215d08a52500b2aa4df06cf3/skills/method/bmad-build/workflow.md#L12)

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

Un PRD pasa a ser un grafo de tareas validado para el host, con controles de fase opcionales en autopilot.

[Repositorio en `c0c98d3`](https://github.com/eyaltoledano/claude-task-master/tree/c0c98d367c55296bfe69e65680625b6db437af02) · [`scripts/modules/task-manager/parse-prd/parse-prd-non-streaming.js:38`](https://github.com/eyaltoledano/claude-task-master/blob/c0c98d367c55296bfe69e65680625b6db437af02/scripts/modules/task-manager/parse-prd/parse-prd-non-streaming.js#L38) · [`src/schemas/base-schemas.js:47`](https://github.com/eyaltoledano/claude-task-master/blob/c0c98d367c55296bfe69e65680625b6db437af02/src/schemas/base-schemas.js#L47)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"Un PRD pasa a ser un grafo de tareas validado para el host, con controles de fase opcionales en autopilot."}
  sources={{light: '/img/blog/agentic-sdlc/eyaltoledano__claude-task-master-light.svg', dark: '/img/blog/agentic-sdlc/eyaltoledano__claude-task-master-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/eyaltoledano__claude-task-master.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### Symphony {#openai-symphony}

Consulta el tracker, prepara un espacio acotado e inicia Codex. La aceptación queda en la revisión.

[Repositorio en `be10a1b`](https://github.com/openai/symphony/tree/be10a1b79df723d6d7612b5651c8522704dafb2e) · [`elixir/lib/symphony_elixir/orchestrator.ex:1646`](https://github.com/openai/symphony/blob/be10a1b79df723d6d7612b5651c8522704dafb2e/elixir/lib/symphony_elixir/orchestrator.ex#L1646) · [`elixir/lib/symphony_elixir/config/schema.ex:152`](https://github.com/openai/symphony/blob/be10a1b79df723d6d7612b5651c8522704dafb2e/elixir/lib/symphony_elixir/config/schema.ex#L152)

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

[Repositorio en `3ea751c`](https://github.com/SWE-agent/SWE-agent/tree/3ea751c087f32b16e039a2233dd6eefecef325d5) · [`sweagent/agent/agents.py:946`](https://github.com/SWE-agent/SWE-agent/blob/3ea751c087f32b16e039a2233dd6eefecef325d5/sweagent/agent/agents.py#L946) · [`sweagent/run/run_batch.py:256`](https://github.com/SWE-agent/SWE-agent/blob/3ea751c087f32b16e039a2233dd6eefecef325d5/sweagent/run/run_batch.py#L256)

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

Los adaptadores instalan ODD y otros componentes. La transacción de revisión en Go captura recibos de RDD.

[Repositorio en `ea03701`](https://github.com/Gentleman-Programming/gentle-ai/tree/ea03701d1b352667ffb129846b79c7a2354f8f34) · [`internal/assets/generic/orchestrator.md:57`](https://github.com/Gentleman-Programming/gentle-ai/blob/ea03701d1b352667ffb129846b79c7a2354f8f34/internal/assets/generic/orchestrator.md#L57) · [`docs/review-integration.md:215`](https://github.com/Gentleman-Programming/gentle-ai/blob/ea03701d1b352667ffb129846b79c7a2354f8f34/docs/review-integration.md#L215)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"Los adaptadores instalan ODD y otros componentes. La transacción de revisión en Go captura recibos de RDD."}
  sources={{light: '/img/blog/agentic-sdlc/Gentleman-Programming__gentle-ai-light.svg', dark: '/img/blog/agentic-sdlc/Gentleman-Programming__gentle-ai-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/Gentleman-Programming__gentle-ai.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### AI-DLC Workflows {#awslabs-aidlc-workflows}

Una directiva determinista cada vez guía al conductor en el host. Hooks y comprobaciones de estado protegen transiciones concretas.

[Repositorio en `0966587`](https://github.com/awslabs/aidlc-workflows/tree/096658721dc82f423ee9c0eab922740d46925e95) · [`core/tools/aidlc-orchestrate.ts:2881`](https://github.com/awslabs/aidlc-workflows/blob/096658721dc82f423ee9c0eab922740d46925e95/core/tools/aidlc-orchestrate.ts#L2881) · [`core/hooks/aidlc-plan-approval-guard.ts:2694`](https://github.com/awslabs/aidlc-workflows/blob/096658721dc82f423ee9c0eab922740d46925e95/core/hooks/aidlc-plan-approval-guard.ts#L2694)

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

[Repositorio en `e892e61`](https://github.com/buildermethods/agent-os/tree/e892e61d322759165e7d9173e92c1010406c9f4d) · [`scripts/common-functions.sh:149`](https://github.com/buildermethods/agent-os/blob/e892e61d322759165e7d9173e92c1010406c9f4d/scripts/common-functions.sh#L149) · [`scripts/project-install.sh:134`](https://github.com/buildermethods/agent-os/blob/e892e61d322759165e7d9173e92c1010406c9f4d/scripts/project-install.sh#L134)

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

El flujo documentado que empieza por requisitos pasa de criterios de aceptación a diseño y tareas.

[Repositorio en `efac9e3`](https://github.com/kirodotdev/Kiro/tree/efac9e3a1e15f48b347d83bf6e8d1488e6808520) · [Documentación del flujo](https://kiro.dev/docs/specs/)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"El flujo documentado que empieza por requisitos pasa de criterios de aceptación a diseño y tareas."}
  sources={{light: '/img/blog/agentic-sdlc/kirodotdev__Kiro-light.svg', dark: '/img/blog/agentic-sdlc/kirodotdev__Kiro-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/kirodotdev__Kiro.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### gentle-shell {#gentleman-programming-gentle-shell}

El lanzador arranca Pi e inyecta extensiones, con controles sobre herramientas y procesos hijos para delegar.

[Repositorio en `09ae5d1`](https://github.com/Gentleman-Programming/gentle-shell/tree/09ae5d118ab9fe01fe09fa3e7aac5b09ef268c5c) · [`extensions/gentle-ai.ts:14164`](https://github.com/Gentleman-Programming/gentle-shell/blob/09ae5d118ab9fe01fe09fa3e7aac5b09ef268c5c/extensions/gentle-ai.ts#L14164) · [`extensions/child-safety.ts:8`](https://github.com/Gentleman-Programming/gentle-shell/blob/09ae5d118ab9fe01fe09fa3e7aac5b09ef268c5c/extensions/child-safety.ts#L8)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"El lanzador arranca Pi e inyecta extensiones, con controles sobre herramientas y procesos hijos para delegar."}
  sources={{light: '/img/blog/agentic-sdlc/Gentleman-Programming__gentle-shell-light.svg', dark: '/img/blog/agentic-sdlc/Gentleman-Programming__gentle-shell-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/Gentleman-Programming__gentle-shell.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### OpenHands SDK {#openhands-software-agent-sdk}

El bucle de conversación delega un paso al agente y espera si una herramienta requiere confirmación.

[Repositorio en `63e73d8`](https://github.com/OpenHands/software-agent-sdk/tree/63e73d8d4e7512a898eae1ade6e19fb66251e717) · [`openhands-sdk/openhands/sdk/agent/agent.py:1418`](https://github.com/OpenHands/software-agent-sdk/blob/63e73d8d4e7512a898eae1ade6e19fb66251e717/openhands-sdk/openhands/sdk/agent/agent.py#L1418) · [`openhands-sdk/openhands/sdk/conversation/impl/local_conversation.py:2956`](https://github.com/OpenHands/software-agent-sdk/blob/63e73d8d4e7512a898eae1ade6e19fb66251e717/openhands-sdk/openhands/sdk/conversation/impl/local_conversation.py#L2956)

<details>
<summary>Ver cómo funciona</summary>

<ThemedImage
  alt={"El bucle de conversación delega un paso al agente y espera si una herramienta requiere confirmación."}
  sources={{light: '/img/blog/agentic-sdlc/OpenHands__software-agent-sdk-light.svg', dark: '/img/blog/agentic-sdlc/OpenHands__software-agent-sdk-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/OpenHands__software-agent-sdk.html">Abrir diagrama interactivo (en inglés)</a>

</details>

### rsc-harness {#ericrisco-rsc-harness}

La configuración aplica un plan aprobado a un host. Los modos cambian la profundidad de planificación y revisión.

[Repositorio en `6e6b4c1`](https://github.com/ericrisco/rsc-harness/tree/6e6b4c193053dcb6b933a66c8b86327e55c3ffcc) · [`scripts/rsc.js:307`](https://github.com/ericrisco/rsc-harness/blob/6e6b4c193053dcb6b933a66c8b86327e55c3ffcc/scripts/rsc.js#L307) · [`scripts/lib/onboarding-apply.js:1`](https://github.com/ericrisco/rsc-harness/blob/6e6b4c193053dcb6b933a66c8b86327e55c3ffcc/scripts/lib/onboarding-apply.js#L1)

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

[Repositorio en `6692088`](https://github.com/githubnext/pdd-kit/tree/669208890009047e686b40896cb8097e1527f22c) · [`packages/core/src/plans/plan-shape.ts:1383`](https://github.com/githubnext/pdd-kit/blob/669208890009047e686b40896cb8097e1527f22c/packages/core/src/plans/plan-shape.ts#L1383) · [`packages/core/docs/proof-backends.md:1`](https://github.com/githubnext/pdd-kit/blob/669208890009047e686b40896cb8097e1527f22c/packages/core/docs/proof-backends.md#L1)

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

[Repositorio en `b8fdff7`](https://github.com/tesslio/spec-driven-development-tile/tree/b8fdff700a5df98386d82d29f1ef3dc783092daf) · [`scripts/check-spec-links.sh:1`](https://github.com/tesslio/spec-driven-development-tile/blob/b8fdff700a5df98386d82d29f1ef3dc783092daf/scripts/check-spec-links.sh#L1) · [`skills/requirement-gathering/SKILL.md:56`](https://github.com/tesslio/spec-driven-development-tile/blob/b8fdff700a5df98386d82d29f1ef3dc783092daf/skills/requirement-gathering/SKILL.md#L56)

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

[Repositorio en `5508b78`](https://github.com/OneHillAI/ASDD/tree/5508b78a2176af10a7f1abbafa40eff706b2cfc1) · [`.github/asdd/intake-check.sh:238`](https://github.com/OneHillAI/ASDD/blob/5508b78a2176af10a7f1abbafa40eff706b2cfc1/.github/asdd/intake-check.sh#L238) · [`.github/workflows/pr-review-publish.yml:61`](https://github.com/OneHillAI/ASDD/blob/5508b78a2176af10a7f1abbafa40eff706b2cfc1/.github/workflows/pr-review-publish.yml#L61)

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
