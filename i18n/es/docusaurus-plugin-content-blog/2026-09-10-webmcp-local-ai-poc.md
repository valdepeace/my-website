---
title: "Un experimento pequeño con WebMCP e IA local de Chrome"
description: "Una PoC con Vite que combina la Prompt API de Chrome con herramientas WebMCP para resumir y clasificar incidencias localmente."
authors: ["valdepeace"]
date: "2026-09-10"
tags: [ai-agents, webmcp, javascript, proof-of-concept]
---

Quería probar una idea concreta: ¿puede una aplicación web exponer capacidades útiles a un agente sin añadir backend ni un servicio de inferencia? El resultado es una [PoC de WebMCP e IA local](https://github.com/valdepeace/poc-webmpc-model) que gestiona incidencias de ejemplo, las resume y propone una clasificación.

<!--truncate-->

## El experimento

La aplicación funciona en el navegador. La interfaz muestra incidencias y permite pedir un resumen o una clasificación. Esa misma lógica de negocio se registra además como tres herramientas WebMCP:

- `listar_incidencias`
- `resumir_incidencia`
- `clasificar_incidencia`

El trabajo del modelo se ejecuta mediante la [Prompt API de Chrome](https://developer.chrome.com/docs/ai/prompt-api), usando la interfaz `LanguageModel` y el modelo local que Chrome documenta actualmente como Gemini Nano. WebMCP tiene otra responsabilidad: `document.modelContext` describe y expone funciones que un agente externo compatible o un inspector puede descubrir e invocar. Registrar una herramienta no convierte al modelo local en un agente autónomo; el consumidor sigue decidiendo qué herramienta llamar y cuándo.

## Un camino de lógica, dos tipos de llamada

La decisión técnica importante es que la interfaz y WebMCP usan la misma implementación:

```mermaid
flowchart LR
    UI["Interfaz del navegador"] --> Logic["Lógica compartida de incidencias"]
    Tool["execute de WebMCP"] --> Logic
    Logic --> Model["Prompt API de Chrome"]
    Agent["Agente externo o inspector"] --> Tool
```

Así la PoC sirve como una pequeña prueba de integración, no como dos demostraciones independientes. Pulsar un botón prueba el camino de la interfaz; llamar a `document.modelContext.executeTool(...)` prueba el camino WebMCP. Ambos terminan usando el mismo prompt y la misma validación de salida.

## Lo que queda deliberadamente fuera

No hay backend, autenticación, persistencia, API key, fallback a un modelo cloud ni bucle autónomo de planificación. Las incidencias viven en memoria dentro de la pestaña. La aplicación puede garantizar que su resumen y clasificación se ejecutan mediante la Prompt API local del navegador, pero no puede controlar qué hace un consumidor externo de WebMCP con el texto devuelto.

La clasificación se solicita con un esquema JSON y después se valida otra vez en la aplicación. El texto introducido por el usuario se trata como dato no confiable, se renderiza con `textContent` y se delimita explícitamente en el prompt. Son mitigaciones útiles, no una afirmación de que el prompt injection esté resuelto.

## Qué comprobé

El README del repositorio recoge la verificación realizada en Windows 11 con Node 24 y Chrome 152: la compilación de producción terminó correctamente, la interfaz invocó el modelo local, la clasificación estructurada devolvió datos válidos, el HTML inseguro se mostró como texto y las herramientas se descubrieron e invocaron mediante `document.modelContext` desde DevTools.

Quedan como seguimientos manuales probar la extensión WebMCP Tool Inspector y una descarga inicial real del modelo, de varios gigabytes. Las APIs del navegador son experimentales, así que conviene revisar de nuevo sus requisitos y flags antes de tratar esto como una receta de producción.

El código completo, los comandos de instalación y las limitaciones están en el [repositorio de GitHub](https://github.com/valdepeace/poc-webmpc-model).
