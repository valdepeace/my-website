---
title: "Más allá del desarrollo guiado por especificaciones, parte 1: una taxonomía para la ingeniería con agentes"
description: "Una guía de la ingeniería de software con agentes, con glosario, revisión de la evidencia y comparación de qué controla cada método."
authors: [valdepeace]
date: "2026-12-20"
tags: [ai-agents, arquitectura, ingenieria-software]
---

Un agente de programación puede redactar una especificación, seguir una lista de pasos o ejecutar una prueba. Quería saber qué actividades cambian de verdad lo que el equipo puede comprobar antes de publicar.

<!--truncate-->

import ThemedImage from '@theme/ThemedImage';

**1. Taxonomía** · [2. Proyectos](./2026-12-20-agentic-sdlc-projects.md) · [3. Arquitectura de referencia](./2026-12-20-agentic-sdlc-reference-architecture.md)

## Qué consulté

Partí de una foto del 20 de diciembre de 2026: 23 entradas en el inventario de proyectos, 62 trabajos de investigación e informes técnicos en la bibliografía y publicaciones de siete organizaciones. En el estudio de repositorios fijo los commits y distingo lo que hace el código de lo que dice la documentación. Para la investigación uso cuatro grados: revisión por pares o benchmark reproducible con artefactos públicos (A), código, documentación técnica y preprints identificados como tales (B), afirmaciones comerciales (C) y experiencias u opiniones de la comunidad (D). Una cita permite localizar el origen de una afirmación. Su alcance depende del tipo de evidencia.

He trabajado en [Loomcoding y Gauntlet](/blog/2026/11/04/loomcoding-gauntlet-local-qwen-pilot) y ya había [comparado orquestadores de agentes de código](/blog/2026/11/22/nine-code-agent-orchestrators). De ahí mi interés por la revisión. Dejé mi trabajo en JEVALAM fuera del inventario comparativo.

## Una misma palabra para cosas distintas

Un **paradigma** marca cómo piensas el trabajo. Una **metodología** ordena prácticas de forma repetible. Una **disciplina** describe un oficio, como la ingeniería de contexto. Un **patrón arquitectónico** describe quién se comunica con quién. Un **mecanismo de verificación** fija qué evidencia se produce y quién la comprueba. Un **framework** empaqueta un método o mecanismo. Una **herramienta** hace una operación concreta. Un **harness** ejecuta al agente y gestiona su contexto, herramientas y entorno. Un **meta-harness** configura uno o varios de esos runtimes.

Las categorías se solapan. Spec Kit es un framework para practicar SDD. La revisión mediante recibos puede ser un paso de verificación en varios flujos. Si llamas «metodología» a los dos, pierdes la diferencia entre planificar el trabajo y demostrar una condición durante la revisión.

<ThemedImage
  alt={"Ocho categorías y dónde encaja cada término"}
  sources={{light: '/img/blog/agentic-sdlc/taxonomy-tree-es-light.svg', dark: '/img/blog/agentic-sdlc/taxonomy-tree-es-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/taxonomy-tree-es.html">Abrir diagrama interactivo</a>

Lo más difícil de buscar son las siglas. En la muestra, **ODD** designa el Organic Driven Development de gentle-ai, otra filosofía llamada Organic-Driven y el Outcome-Driven Development. **ASDD** se usa tanto para el flujo de gobernanza de OneHillAI como para el modo guiado por especificaciones de rsc-harness. **RDD** incluye Receipt-Driven, Review-Driven Design y Requirements-Driven Development. **PDD** incluye Proof-Driven y Prompt-Driven Development. **FTD** es el modo rápido de rsc-harness. Encontré trabajos sobre TDD con agentes. En este corpus, **Agentic TDD** seguía sin una definición estable y compartida.

<ThemedImage
  alt={"Primeras fechas documentadas en la muestra"}
  sources={{light: '/img/blog/agentic-sdlc/terms-timeline-es-light.svg', dark: '/img/blog/agentic-sdlc/terms-timeline-es-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/terms-timeline-es.html">Abrir diagrama interactivo</a>

<details>
<summary>Glosario de 30 términos</summary>

| # | Término | Categoría | Estado | Grado |
| --- | --- | --- | --- | --- |
| 1 | [Agile](https://agilemanifesto.org/) | Paradigma | Consolidado | B |
| 2 | Scrum | Framework de trabajo | Consolidado | B |
| 3 | DevOps | Paradigma y disciplina | Consolidado | B |
| 4 | TDD | Práctica | Consolidada | B |
| 5 | BDD | Práctica | Consolidada | B |
| 6 | DDD | Enfoque de diseño | Consolidado | B |
| 7 | FDD | Método | Consolidado en su ámbito | B |
| 8 | Vibe Coding | Paradigma | Consolidado como etiqueta | D |
| 9 | [SDD, desarrollo guiado por especificaciones](https://github.com/github/spec-kit) | Metodología | Definición variable | B |
| 10 | [ODD acronym overall](https://github.com/Gentleman-Programming/gentle-ai) | Método o paradigma | Tres significados | B/D |
| 11 | [FTD, desarrollo por vía rápida](https://github.com/ericrisco/rsc-harness) | Modo de trabajo | Un proponente | B |
| 12 | [ASDD](https://github.com/OneHillAI/ASDD) | Framework o metodología | Dos significados | B |
| 13 | [RDD](https://github.com/Gentleman-Programming/gentle-ai) | Verificación o metodología | Tres significados | B |
| 14 | [EDD, desarrollo guiado por evaluaciones](https://arxiv.org/abs/2411.13768) | Metodología y verificación | Consolidado | B (preprint) |
| 15 | [PDD](https://github.com/githubnext/pdd-kit) | Verificación, framework o paradigma | Dos significados | B |
| 16 | Agentic TDD | Variante de una práctica | Uso descriptivo | A para la familia de prácticas |
| 17 | Agile con agentes | Metodología | Emergente | B |
| 18 | [AI-DLC](https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/) | Metodología y framework | Propuesta de AWS | B |
| 19 | Ingeniería de prompts | Disciplina | Consolidada | B/D |
| 20 | Ingeniería de contexto | Disciplina | Consolidada | B |
| 21 | Ingeniería de harnesses | Disciplina | Consolidada en la muestra | B |
| 22 | Ingeniería de entornos | Disciplina | Alcance ambiguo | D |
| 23 | Ingeniería de bucles | Disciplina y patrón | Emergente | B |
| 24 | AgentOps | Disciplina | Emergente | B (preprint) |
| 25 | [Planificador, generador y evaluador](https://www.anthropic.com/research/harness-design-long-running-apps) | Patrón | Un proponente para esa variante | B |
| 26 | Generador y crítico | Patrón y verificación | Consolidado | B |
| 27 | Orquestador ligero | Patrón | Un proponente en la muestra | B |
| 28 | Orquestación multiagente | Patrón | Consolidado | B (preprint) |
| 29 | Supervisión humana | Patrón de control | Consolidado | B/D |
| 30 | Flujos guiados por verificación | Mecanismo de verificación | Uso descriptivo emergente | B |

</details>

## Qué permite afirmar la evidencia

- **El modelo y el harness interactúan.** Un preprint que repitió las ejecuciones encontró que el cambio de harness solía alterar tantos resultados como repetir la ejecución, con excepciones para algunas parejas. Otro preprint midió un coste 2,1 veces mayor para un mismo modelo en un benchmark sin detectar diferencias de éxito. Conviene comparar también la variación entre repeticiones, el presupuesto de herramientas y el coste por cambio aceptado. [What Does a Harness Buy?](https://arxiv.org/abs/2610.04433v2) · [HarnessTax](https://arxiv.org/abs/2612.05657)
- **Los archivos de contexto sirven para especificar reglas locales.** Un estudio con archivos generados y mantenidos por desarrolladores no halló una mejora general de éxito y observó más de un 20 % de sobrecoste medio de inferencia en las condiciones probadas. El trabajo distingue una instrucción local concreta de una descripción general del repositorio. [Evaluating AGENTS.md](https://arxiv.org/abs/2602.11988v3)
- **Aprobar un benchmark y ahorrar tiempo al desarrollador son resultados distintos.** En el ensayo de METR de principios de 2025, desarrolladores experimentados que trabajaban en sus propios repositorios tardaron un 19 % más con las herramientas probadas. Es un resultado histórico para ese grupo y esa generación de herramientas. Vale la pena medir el tiempo de revisión junto con los tokens y la tasa de éxito. [Ensayo de productividad de METR](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)

### Qué publican las organizaciones

Hay informes internos, prototipos, guías y productos. Anthropic describe un planificador, un generador y un evaluador que comparten un contrato de sprint. Microsoft Research y GitHub Next publican un kit orientado a pruebas formales. OpenAI describe un sistema de revisión y un experimento separado con un repositorio y un entorno estructurados para agentes. Meta y Google/DeepMind muestran ejemplos de pruebas guiadas por riesgo o de verificación independiente. AWS publica un flujo ejecutable cuya profundidad se adapta al trabajo. Cada fuente explica cómo su equipo descompone un problema. La evidencia sobre el resultado para un equipo real varía mucho.

### Fuentes de las organizaciones

- Anthropic ([Planificador, generador y evaluador](https://www.anthropic.com/research/harness-design-long-running-apps))
- OpenAI ([Informe de ingeniería de harnesses](https://openai.com/index/harness-engineering/))
- Microsoft ([Informe del equipo de Security Store Advisor](https://techcommunity.microsoft.com/blog/microsoft-security-blog/from-idea-to-production-%E2%80%94-building-microsoft-security-store-advisor-with-an-agen/4519043))
- GitHub ([Ejemplos de workflows de Continuous AI](https://github.blog/ai-and-ml/generative-ai/continuous-ai-in-practice-what-developers-can-automate-today-with-agentic-ci))
- Meta ([Revisión según riesgo en RADAR, preprint](https://arxiv.org/abs/2605.30208v2))
- Google ([Estudio de migraciones internas de código, preprint](https://arxiv.org/abs/2501.06972))
- AWS ([Guía y flujo de AI-DLC](https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/))

En el material que encontré predominan la implementación, la especificación y la revisión. La obtención de requisitos, CI/CD, despliegue y operación tienen menos cobertura. La revisión independiente aparece una y otra vez, pero el corpus carece de una estimación controlada del efecto de esa independencia.

## Comparar el trabajo y la evidencia

Cada fila resume un flujo documentado. La última columna recoge decisiones que siguen en manos de quien lo adopta. La comparación es cualitativa.

| Flujo | Qué inicia el trabajo | Qué cambia al implementar | Qué verifica el resultado | Qué queda abierto |
|---|---|---|---|---|
| Vibe coding | Intención conversacional | Iterar a partir de lo que se observa | El desarrollador prueba el resultado | Trazabilidad de requisitos y aceptación |
| SDD | Una especificación explícita | Evolucionan specs, tareas y código | Validación de artefactos o deltas si existe | Aceptación de comportamiento y despliegue |
| TDD con agente | Una prueba que falla | Rojo, verde y refactor | Ejecutor y aserciones | Independencia de las pruebas y aceptación en producción |
| EDD | Casos de evaluación y regla de puntuación | Iterar sobre prompts, modelos o políticas | Evals repetibles con casos reservados si los hay | Validez externa y SLO operativos |
| ODD y FTD/ASDD de rsc | Una petición clasificada en un modo | La profundidad cambia con el tamaño y riesgo | Hooks según el host, comprobaciones y aprobación | Equivalencia de controles entre hosts |
| ASDD de OneHill | Spec y política de contribución | El PR pasa por admisión y revisión | Scripts de admisión, política y jobs de revisión | Resultados a largo plazo |
| RDD por recibos | Un cambio que requiere revisión | El riesgo cambia el alcance de revisión | Transacción y evidencia reciente | Precisión del revisor |
| PDD con pruebas formales | Propiedad formal y backend elegido | Iterar sobre prueba, código y crítica | Comprobadores del backend y reglas de evidencia | Supuestos de confianza y propiedades sin cubrir |
| AI-DLC | Intención y etapas configuradas | El motor elige la siguiente directiva | Estado, barreras y sensores | Validación de resultados de extremo a extremo |
| Agentic Agile | Backlog y objetivos de iteración | Humanos y agentes colaboran por iteraciones | Revisión y retroalimentación | Controles portables y resultados comparativos |

A lo largo del ciclo de vida, la pregunta práctica es qué transición puedes observar. Por ejemplo, alcance aprobado al cerrar requisitos, diseño y plan de dependencias versionados antes de implementar, commit congelado y veredicto independiente al revisar, artefacto verificable en CI, aprobaciones al desplegar y telemetría con registro de reversión en operación. La mayoría de las implementaciones cubre el tramo central. En la parte 2 sigo el código para ver dónde acaba esa cobertura.

En el material consultado no encontré una comparación controlada entre metodologías completas. Primero toca describir las diferencias que el código deja ver. Luego se puede diseñar una prueba que las mida.

<details>
<summary>Trabajos del corpus con identificador de arXiv</summary>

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
