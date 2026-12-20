---
title: "Elegir el modelo por mensaje: lo que medí antes de proponerlo a Crush"
description: "Un router previo a la llamada que fija el esfuerzo de razonamiento y el modelo por mensaje en Crush, los tres motores de decisión que medí con 300 prompts reales de programación, y por qué el suelo de confianza importa más que la elección de modelo."
authors: ["valdepeace"]
date: "2026-09-28"
tags: [ai-agents, open-source, architecture]
---

Crush ejecuta cada turno con un modelo y un esfuerzo de razonamiento fijados una sola vez para la sesión. Un "gracias" y un bug de concurrencia cuestan lo mismo y reciben el mismo esfuerzo. He construido un router que le pregunta a un endpoint de decisión rápido, una vez por mensaje, cuánto razonamiento necesita el turno y, opcionalmente, qué modelo debería atenderlo. Antes de proponerlo al proyecto lo medí con 300 prompts reales, y la medición cambió lo que estaba dispuesto a afirmar.

<!--truncate-->

## Qué hace el router

El router es una segunda llamada, más barata, que se ejecuta *antes* del turno del agente. No le responde al usuario: devuelve una decisión tipada, construida siempre con las mismas dos preguntas:

- `reasoning_effort`: una puntuación sobre `low`, `medium`, `high`.
- `model_choice`: una elección sobre un pool de identificadores de modelo que configuras, cada uno descrito por su capacidad.

Esa forma es el contrato "System One": un `state` (el mensaje del usuario) más preguntas tipadas con opciones cerradas, que se responden con `Choice`, `Score` y una confianza por respuesta. Hoy lo hablan seis backends, así que la función no depende de un proveedor: la API Decisions de OpenRouter, OpenCode Zen, TypeSafe, Vercel AI Gateway, Cloudflare Workers AI y cualquier servidor propio que implemente `POST /v1/systemone`.

```mermaid
sequenceDiagram
    participant U as Tú
    participant C as Coordinador
    participant R as Endpoint de decisión
    participant M as Modelo
    U->>C: mensaje
    C->>R: estado + preguntas (1,5 s de timeout por defecto)
    alt responde con confianza suficiente
        R-->>C: esfuerzo y, si pasa el suelo, modelo
    else desactivado, con error, lento o por debajo del suelo
        R-->>C: nada utilizable
        Note over C: el turno mantiene el esfuerzo y el modelo estáticos de la sesión
    end
    C->>M: ejecutar el turno
```

Todo lo que rodea a la decisión está diseñado para fallar abierto. El router está desactivado por defecto; un timeout, un error HTTP, una respuesta inutilizable o una respuesta con poca confianza no bloquean nunca el turno ni cambian el comportamiento. El esfuerzo y la elección de modelo tienen puertas independientes, porque un clasificador puede ser razonable con el esfuerzo y a la vez estar adivinando con identificadores de modelo que nunca ha visto. La puerta del modelo parte de un suelo de `1 / len(model_pool)`, que es el nivel del azar: por debajo, la elección se trata como ruido y el modelo actual se queda.

Se configura desde `crushrc` con `option router ...`, tiene un diálogo de ajustes en la TUI, y muestra la decisión aplicada junto a una estimación continua del coste ahorrado en la barra lateral. El routing de subagentes es opcional y viene apagado.

## Por qué un benchmark y no solo la función

El riesgo interesante no es si un endpoint de decisión responde, sino si su respuesta significa algo. Así que monté un arnés en TypeScript que hace las mismas preguntas a tres motores de decisión sobre los mismos 300 prompts de programación de [WildChat-1M](https://huggingface.co/datasets/allenai/WildChat-1M), filtrados a inglés o español, no tóxicos y no redactados, con un pool cerrado de 16 modelos:

- **Jev** (`~typesafe/jev-latest`) a través de la API Decisions de OpenRouter.
- **Kev 4B** a través de OpenRouter.
- **Laya**, autoalojado, con el mismo contrato `POST /v1/systemone`.

Las preguntas son exactamente las que construye el router de producción. Nada ejecuta el modelo recomendado: la corrida mide decisiones, latencia y disponibilidad, no la calidad de la respuesta que habría venido después.

## Qué dicen los números

| Motor | Válidas | Modelos más elegidos | Confianza de `model_choice` por debajo de 0,5 | Latencia (media) |
| --- | --- | --- | --- | --- |
| Jev | 300/300 | Claude Sonnet 5 (51%), GPT-6 Sol (34%) | 126/300 (42%) | 280 ms |
| Kev 4B | 296/300 | Claude Opus 5.5 (61%), Sonnet 5 (27%) | 296/300 | 465 ms |
| Laya | 298/300 | Gemini 3.1 Pro (83%) | 296/298 | 4.967 ms |

Dos resultados decidieron el diseño de la función.

**Todos los motores colapsan en dos o tres modelos, y no en los mismos.** Ante el mismo prompt y los mismos 16 candidatos, el acuerdo de modelo entre Jev y Laya fue de 4 sobre 298 (1,3%). En un pool más estrecho de nueve modelos, uno por proveedor y nivel de precio, subió al 14%. El esfuerzo de razonamiento coincidió en el 48,7% con el pool amplio y en el 52% con los tiers, mejor que el 33% que daría elegir entre tres niveles al azar, pero lejos de ser una regla sobre la que apoyarse.

**La confianza declarada no sostiene la decisión de modelo.** En el pool de 16 modelos, la confianza media de `model_choice` fue 0,52 en Jev, 0,11 en Kev y 0,16 en Laya. Medida contra el suelo de azar que el router usa por defecto, Laya tuvo *cero* decisiones por encima en el pool aparte de nueve modelos, el de tiers. Con el suelo automático, un router apoyado en Laya no cambiaría de modelo nunca, que es el resultado honesto: la señal no estaba.

La misma medición motivó la otra puerta. Jev alcanzó el `confidence-threshold` por defecto de 0,7 en el esfuerzo en el 19% de los prompts, y Laya en ninguno. Así que la respuesta de esfuerzo se aplica pero queda marcada como de baja confianza casi siempre, mientras que la de modelo es la que tiene que demostrarse antes de que se le permita cambiar algo. En la práctica, hoy esta función es sobre todo un router de esfuerzo, y su cambio de modelo es conservador por construcción.

## Lo que esto no demuestra

Quiero ser preciso con los límites, porque los números parecen más contundentes de lo que son.

- No hay etiqueta de verdad. Ninguna etiqueta dice qué modelo *debería* haber respondido cada prompt, así que el acuerdo entre motores no es exactitud, y la confianza tampoco.
- No se midió ningún resultado. No ejecuté los modelos elegidos, así que todavía no hay evidencia sobre calidad de respuesta, éxito de herramientas ni coste real por tarea.
- La comparación entre la corrida anterior, con un pool más pequeño, y la de 16 modelos está confundida: cambiaron tanto el tamaño como los identificadores, y la confianza de un clasificador depende de lo familiarizados que le resulten esos identificadores.
- Los ~5 segundos por decisión de Laya lo descartan como router previo a la llamada en esta máquina. Los ~280 ms de Jev son la cifra que hace aceptable la latencia.
- El análisis conjunto de los tres motores por identificador de prompt compartido sigue pendiente, y los reintentos de Kev no están reconciliados en el informe publicado.

## Dónde está

El trabajo vive en un fork de [Crush](https://github.com/charmbracelet/crush) como [pull request #3969](https://github.com/charmbracelet/crush/pull/3969), con una [discusión](https://github.com/charmbracelet/crush/discussions/3968) abierta para las preguntas de diseño que no puedo responder solo, empezando por si una decisión HTTP previa es aceptable en un CLI que cuida la latencia o si necesita delante una heurística local barata. La CLA está firmada y todavía no hay revisión de los mantenedores.

El arnés, los JSONL crudos de cada corrida y los informes son públicos en **[valdepeace.github.io/jev-labs](https://valdepeace.github.io/jev-labs/)**, con el código en [valdepeace/jev-labs](https://github.com/valdepeace/jev-labs). Cualquier cifra de esta entrada se puede recalcular desde las corridas versionadas. El siguiente paso que defendería no es activar el cambio de modelo, sino ejecutar el router en shadow mode con un recibo por turno y medir el resultado que se suponía que debía mejorar.
