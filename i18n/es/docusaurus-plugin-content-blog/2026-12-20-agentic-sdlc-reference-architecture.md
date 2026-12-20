---
title: "Más allá del desarrollo guiado por especificaciones, parte 3: arquitectura de referencia y experimento"
description: "Un diseño neutral para adaptar la profundidad del flujo, verificar cambios de agentes de forma independiente y evaluar el enfoque a lo largo del ciclo de vida."
authors: [valdepeace]
date: "2026-12-20"
tags: [ai-agents, arquitectura, ingenieria-software]
---

Imagina que un agente de programación puede convertir una petición en un parche razonable. La pregunta difícil es cómo convertir ese parche en una versión que alguien pueda aprobar, reproducir y revertir. Esta es la arquitectura que probaría y la evidencia que recogería.

<!--truncate-->

import ThemedImage from '@theme/ThemedImage';

[1. Taxonomía](./2026-12-20-agentic-sdlc-taxonomy.md) · [2. Proyectos](./2026-12-20-agentic-sdlc-projects.md) · **3. Arquitectura de referencia**

## Tres planos y transiciones con responsable

El **plano de control** gestiona el identificador de cambio, su estado, las transiciones autorizadas, la política de riesgo, los reintentos y el registro de excepciones. El **plano de conocimiento** aporta la intención aprobada, los contratos, las decisiones de arquitectura, las restricciones operativas y resultados previos. El **plano de ejecución** contiene adaptadores, entornos aislados, agentes del host y jobs de CI. Cada traspaso lleva el identificador del cambio y la versión de la entrada que consumió.

<ThemedImage
  alt={"Propuesta de planos de control, conocimiento y ejecución"}
  sources={{light: '/img/blog/agentic-sdlc/reference-architecture-es-light.svg', dark: '/img/blog/agentic-sdlc/reference-architecture-es-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/reference-architecture-es.html">Abrir diagrama interactivo</a>

| Decisión | Aportación del agente o revisor | Regla que impone el código |
|---|---|---|
| Fijar alcance | Aclarar incertidumbre y proponer alternativas y criterios | Registrar la aprobación humana sobre una revisión |
| Elegir flujo | Extraer señales relevantes y proponer un recorrido | Aplicar rutas protegidas, permisos, escalado y precedencia |
| Implementar | Crear parche y pruebas con contexto acotado | Limitar el workspace, las credenciales y el presupuesto |
| Verificar | Buscar contraejemplos y explicar los hallazgos | Comprobar commit, recibos requeridos, estado de pruebas y vigencia |
| Promover | Resumir el impacto de la publicación y de la reversión | Vincular artefacto, permisos del entorno, aprobación y estado |
| Aprender | Explicar diferencias entre lo previsto y lo observado | Conservar la procedencia de los resultados incorporados al conocimiento |

El verificador lee un candidato congelado y unos criterios aprobados desde un workspace limpio. Guarda el commit, la versión de la spec, el comando o evaluador usado, el veredicto y la referencia a la evidencia. Si el parche cambia, el veredicto anterior queda en el registro y la puerta exige uno nuevo. Un modelo puede examinar la semántica con otro contexto, mientras CI aplica la política de admisión de recibos. Dos proveedores pueden pasar por alto el mismo problema si el verificador hereda los supuestos de quien implementó.

## Cómo elegir la profundidad del flujo

Empieza por señales observables: rutas afectadas, tamaño, número de repositorios, compatibilidad hacia atrás, secretos o impacto en producción y disponibilidad de pruebas independientes. Usa el modelo para señales más difíciles de extraer, como una intención ambigua o dudas de arquitectura. Registra ambas. El recorrido elegido y la versión de la política quedan asociados a la tarea.

- **Cambio pequeño y reversible.** Usa una intención breve, un parche y una comprobación específica. Una corrección de documentación con validación de enlaces encaja aquí.
- **Cambio de comportamiento con alcance definido.** Congela ejemplos de aceptación, implementa, ejecuta pruebas específicas y de regresión y pide una revisión independiente.
- **Cambio de alto riesgo o entre repos.** Registra contratos y migración, pide aprobación antes de implementar, verifica la integración y supedita la promoción a una aprobación explícita.

<ThemedImage
  alt={"Propuesta de selección según el riesgo y la incertidumbre"}
  sources={{light: '/img/blog/agentic-sdlc/methodology-router-es-light.svg', dark: '/img/blog/agentic-sdlc/methodology-router-es-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/methodology-router-es.html">Abrir diagrama interactivo</a>

ODD, rsc-harness, AI-DLC y BMAD ya ajustan el alcance o la profundidad. Mi hipótesis es que el enrutado ahorra tiempo de revisión en cambios de bajo riesgo con la calidad de un proceso fijo más profundo, y que escala suficientes cambios de alto riesgo para reducir defectos que pasan el control. Si el recorrido ligero pierde de forma repetida cambios que detecta el proceso fijo, toca ajustar la política o prescindir del enrutador.

## Un caso hipotético en Azure

Imagina una tarea diaria de conciliación. Una Azure Function recibe por cola peticiones de ejecuciones individuales. Un trigger programado detecta los tenants pendientes y publica un mensaje. La API expone el progreso y las discrepancias por REST. Separaría el servicio y el contrato de eventos en dos repositorios de Azure DevOps y probaría entregas tardías, duplicadas y fuera de orden antes de dar el trabajo por acabado.

1. Registra la intención en un work item, con requisitos de idempotencia, tiempo límite y repetición. Obtén aprobación sobre la versión del contrato y deja un plan de reversión.
2. Da al implementador acceso de escritura a dos ramas de tarea y acceso de lectura a los contratos seleccionados. Da al verificador un checkout limpio, los commits congelados y casos de aceptación reservados.
3. Genera artefactos de release inmutables. Despliega a DEV y pasa pruebas de contrato y humo. En PRE, prueba la repetición y la migración con tenants sintéticos. Lleva a producción los mismos artefactos previa aprobación.
4. Observa en PRO la antigüedad de los mensajes, los duplicados, el retraso de conciliación y la tasa de discrepancias. Registra el resultado y quién atiende un incidente. El operador de guardia puede autorizar la reversión y pausar el planificador mientras se vacía la cola siguiendo el procedimiento acordado.

<ThemedImage
  alt={"Caso hipotético de conciliación desde la intención hasta producción"}
  sources={{light: '/img/blog/agentic-sdlc/azure-case-sequence-es-light.svg', dark: '/img/blog/agentic-sdlc/azure-case-sequence-es-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/azure-case-sequence-es.html">Abrir diagrama interactivo</a>

| Entorno | Acceso del agente | Autoridad de despliegue | Evidencia |
|---|---|---|---|
| DEV | Ramas de tarea y datos de prueba controlados | CI con identidad de pruebas | Resultados de contrato, humo y repetición de mensajes |
| PRE | Lectura de resultados y telemetría sintética | Aprobación de entorno e identidad de despliegue | Informe de migración, compatibilidad y estabilidad |
| PRO | Métricas censuradas para diagnóstico | Aprobador de release y guardia para reversión | Identidad del artefacto, quién aprobó, señal de SLO y resultado |

<ThemedImage
  alt={"Ciclo propuesto con recorridos de corrección y reversión"}
  sources={{light: '/img/blog/agentic-sdlc/feature-lifecycle-es-light.svg', dark: '/img/blog/agentic-sdlc/feature-lifecycle-es-dark.svg'}}
  loading="lazy"
/>

<a href="/diagrams/agentic-sdlc/feature-lifecycle-es.html">Abrir diagrama interactivo</a>

## Cómo lo probaría

Arrancaría con 30 tareas congeladas en tres estratos: cambios de bajo riesgo, de comportamiento y entre repositorios. Además de parches, incluiría refinamiento de requisitos, migraciones, ensayos de despliegue y diagnóstico de incidencias. Estratificaría por dificultad inicial y reservaría los casos esperados en una cuenta de verificación. Para el piloto haría cinco repeticiones por tarea y condición. Trataría las ejecuciones de la misma tarea como dependientes. Usaría la varianza del piloto para dimensionar el ensayo confirmatorio.

1. **Compara tres políticas.** Un flujo ligero fijo, otro más profundo y un enrutado adaptativo con una regla de escalado predefinida. Mantén constantes versión del modelo, harness, presupuestos de cómputo y herramientas, commits, entorno, permisos y criterio de evaluación. Registra fallos, tiempos agotados y tareas aparcadas.
2. **Aísla la verificación.** A coste equiparable, compara la autorrevisión, un contexto nuevo con el mismo modelo y un verificador nuevo con otro modelo. Mantén constantes el conjunto de pruebas independientes y el presupuesto de revisión para medir por separado el contexto y el modelo.
3. **Mide resultados.** Las métricas principales son la aceptación con pruebas reservadas y los minutos de revisión por cambio aceptado. Mide también defectos que escapan, mutantes detectados, éxito de la reversión, escalados, latencia, coste e intervenciones humanas. Registra falsos positivos y negativos.
4. **Analiza por tarea y riesgo.** Informa de diferencias emparejadas e intervalos agrupados por tarea. Fija de antemano la mayor pérdida de aceptación tolerable. Explica qué tareas escaparon y por qué. Usa arbitraje humano ciego si las pruebas reservadas discrepan de la intención documentada.

Un buen resultado podría deberse a más llamadas al modelo, filtración de pruebas, mejores descripciones o una pareja favorable de modelo y harness. Si solo usas benchmarks de parches, apenas evalúas el conocimiento organizativo, el despliegue y la operación. El caso anterior es un diseño. El experimento sigue sin resultados.

## Qué deja abierto la serie

El estudio de código aclara quién controla una acción y qué puede imponer una puerta documentada. Sigue abierta la pregunta del impacto de metodologías completas en coste y calidad. La selección dinámica existe en varios productos y necesita una comparación frente a una política fija. Los artefactos de conocimiento se usan mucho y merecen una prueba de vigencia y recuperación. Despliegue y operación necesitan tareas propias. La independencia de la verificación es un factor que se puede medir controlando coste y contexto.

### Fuentes de las organizaciones

- Anthropic ([Planificador, generador y evaluador](https://www.anthropic.com/research/harness-design-long-running-apps))
- OpenAI ([Informe de ingeniería de harnesses](https://openai.com/index/harness-engineering/))
- Microsoft ([Informe del equipo de Security Store Advisor](https://techcommunity.microsoft.com/blog/microsoft-security-blog/from-idea-to-production-%E2%80%94-building-microsoft-security-store-advisor-with-an-agen/4519043))
- GitHub ([Ejemplos de workflows de Continuous AI](https://github.blog/ai-and-ml/generative-ai/continuous-ai-in-practice-what-developers-can-automate-today-with-agentic-ci))
- Meta ([Revisión según riesgo en RADAR, preprint](https://arxiv.org/abs/2605.30208v2))
- Google ([Estudio de migraciones internas de código, preprint](https://arxiv.org/abs/2501.06972))
- AWS ([Guía y flujo de AI-DLC](https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/))

[What Does a Harness Buy?](https://arxiv.org/abs/2610.04433v2) · [HarnessTax](https://arxiv.org/abs/2612.05657) · [Evaluating AGENTS.md](https://arxiv.org/abs/2602.11988v3) · [Ensayo de productividad de METR](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)
