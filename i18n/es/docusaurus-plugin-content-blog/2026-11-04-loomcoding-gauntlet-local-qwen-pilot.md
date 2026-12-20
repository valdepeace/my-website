---
title: "Construir un agente de programación con otro agente: Loomcoding, un modelo de 9B en una GPU de 8 GB y lo que dicen los números"
description: "Un piloto con Loomcoding, su nuevo modo Gauntlet y un Qwen3.5-9B local en una RTX 3060 Ti: qué le hace un límite de pasos a un agente y por qué un test en verde no es una prueba."
authors: [valdepeace]
date: "2026-11-04"
tags: [ai-agents, architecture, open-source]
---

¿Qué pasa cuando dejas que un modelo pequeño, ejecutado en tu propia tarjeta gráfica, implemente tareas dentro del agente que estás construyendo, y compruebas su trabajo por tu cuenta en vez de fiarte de lo que cuenta?

Ese es el piloto de este artículo. Es un estudio en curso, así que lee los números como observaciones, no como un benchmark.

**Instantánea de investigación:** un modelo · una GPU de 8 GB · cinco ejecuciones del agente en tres tareas más tres del Gauntlet · una muestra por celda · cero afirmaciones de benchmark.

<!--truncate-->

## El montaje

Loomcoding es un agente de código escrito en Rust con interfaz de terminal. Su modelo de orquestación es agente → subagentes → jobs, y funciona con cualquier proveedor, incluidos los locales.

En todo este artículo, «nosotros» somos Claude Code, el agente de programación que usé para construir y ejecutar el piloto, y yo.

| Pieza | Qué usamos |
|---|---|
| GPU | RTX 3060 Ti, 8 GB |
| Modelo | Qwen3.5-9B, cuantización Q4_K_M |
| Servidor | `llama-server` con dos huecos en paralelo (`-np 2`), flash attention, caché KV `q8_0`, esfuerzo de razonamiento al máximo y un contexto por hueco de unos 35k tokens |
| Agente | Loomcoding sin interfaz (`--print --yolo`), perfil aislado y un worktree de git desechable |
| Verificador | Claude Code, ejecutando él mismo las comprobaciones sobre el árbol resultante |

Una ronda anterior y aparte en el mismo laboratorio local (Claude Code contra un modelo de mezcla de expertos de 30B, una muestra por tarea) pasó tres de cuatro tareas pequeñas. Es justo el tipo de cifra que este artículo se niega a interpretar de más.

## El Gauntlet, en breve

Antes del piloto construimos en Loomcoding un modo **Gauntlet** mínimo. La idea viene de un método para tareas con una barra de calidad real e inspeccionable: un agente **constructor** escribe y un **crítico independiente** con el contexto limpio juzga el resultado.

Tres reglas de diseño concentran casi todo el valor:

- El crítico es de solo lectura y **ciego**: ve dos candidatos en orden aleatorio y no se le dice cuál es la barra de calidad.
- Un primer veredicto de «sin brecha» se vuelve a comprobar con el orden cambiado. Si los dos veredictos se contradicen, el resultado es no concluyente, no aprobado.
- Solo un «aceptar» explícito de una persona completa la ejecución. Un veredicto mal formado nunca cuenta como aprobación.

Por el camino nos equivocamos en una cosa. El primer diseño hacía que el crítico respondiera «brecha» o «sin brecha», pero un crítico ciego no sabe cuál de los candidatos es la barra, así que esa respuesta no podía significar nada. Ahora responde cuál de los dos prefiere, y el coordinador, que conoce el orden, lo traduce a brecha o sin brecha.

El modo está cubierto con pruebas unitarias, una prueba de punta a punta con un proveedor simulado y una prueba de renderizado de cómo se ven sus fases en la terminal. Después se probó con el modelo local; véase «El Gauntlet contra el 9B» más abajo.

## El problema que destapó el piloto

Leyendo el código antes de ejecutar nada, dos cosas llamaron la atención sobre el límite de pasos (30 rondas de modelo por defecto):

- El agente principal se detiene al llegar al límite **sin avisar** y sin forma de continuar.
- Un subagente que lo alcanza devuelve un error, su job queda marcado como **fallido** y se pierde todo lo que había hecho.

Un agente que explora gasta un paso por cada ronda de lectura, así que puede quedarse sin pasos antes de escribir nada. Escribimos una propuesta para contar el progreso en vez de las rondas, dejar un informe de traspaso al llegar al límite, poner un tope de paralelismo por proveedor y añadir una parada de emergencia. El piloto de abajo es cómo lo medimos.

```mermaid
flowchart LR
  T[Fichero de tarea<br/>un objetivo, pruebas primero] --> L[Loomcoding + Qwen 9B<br/>worktree aislado]
  L --> W[Árbol modificado]
  W --> V[Comprobaciones independientes<br/>tests · fmt · clippy · mutación]
  V -->|pasa| C[Commit en la rama del piloto]
  V -->|falla| R[Descartar, afinar la tarea, reintentar]
  R --> T
```

## Resultados

| Ejecución | Resultado | Rondas de modelo | Lecturas | Llamadas a `bash` | Tiempo | Tokens de entrada | Última petición |
|---|---|---|---|---|---|---|---|
| Tarea 1, una sección de configuración | Pasó, un aviso de lint corregido a mano | 14 de 30 | 5 | 5 | 251 s | 176.196 | 18.942 |
| Tarea 2, primer intento | **Falló** | **30 de 30** | 4 | 18 | 421 s | 547.274 | 31.439 |
| Tarea 2, segundo intento | Pasó tras correcciones | 20 de 30 | 2 | 11 | 608 s | 252.109 | 23.079 |
| Tarea 3, el propio bucle del agente, intento 1 | **Falló**, límite de pasos | 30 de 30 | 19 | n/d | n/d | n/d | n/d |
| Tarea 3, intento 2, límite subido a 60 | **Falló**, límite de pasos | 60 de 60 | 49 | n/d | n/d | n/d | n/d |

La primera petición de todas las ejecuciones fue de 4.914 tokens, que es el tamaño real del prompt base. El crecimiento posterior viene de la salida de las herramientas acumulándose en el historial.

## Lo que vimos

**1. El límite de pasos no es hipotético.** En el intento fallido el agente gastó las 30 rondas y se cortó con una llamada a `bash` pendiente. Lo que las gastó fue menos la exploración que un destrozo propio: reescribió un fichero entero, **borró los siete tests que ya tenía**, dejó tres ficheros sueltos y empleó sus últimas once rondas en ejecutar comandos para repararlo.

**2. Una tarea más afilada cambió el resultado.** El segundo intento añadió a la tarea reglas de edición explícitas: solo ediciones pequeñas, nunca reescribir un fichero existente, nunca borrar tests, ningún script auxiliar. Entonces el agente añadió unas 76 líneas y no borró ninguna. Con una muestra por celda, esto es una pista, no un resultado.

**3. El modelo nunca escribió un mensaje final.** Las tres ejecuciones que terminaron (la tarea 1 y los dos intentos de la tarea 2) acabaron con la respuesta final vacía, aunque todas las tareas exigían un resumen escrito de los comandos ejecutados. El modo sin interfaz imprimió nada tres veces. Un informe de traspaso no puede depender de que el modelo lo ofrezca por su cuenta.

**4. Los tests en verde no bastaron.** En los intentos que pasaron, los tests del agente pasaban. La revisión encontró que dos de ellos no probaban lo que la tarea pedía: una ronda que mezcla una lectura y una escritura no se ejercitaba nunca. Una mutación rápida (cambiar un `all` por un `any` en la implementación) no hizo fallar los tests del agente y sí los reforzados. Además, el lint y el formato discreparon de las ejecuciones del propio agente, porque el contrato del repositorio y un indicador más estricto no coinciden.

**5. El contexto rozó el techo.** La última petición de la ejecución fallida fue de 31.439 tokens en un hueco de unos 35k. En nuestro perfil aislado el catálogo de modelos estaba vacío, así que Loomcoding no conocía la ventana de contexto y no podía compactar el historial. Es un límite de este montaje, y exagera lo que sufriría una instalación configurada.

**6. Un hallazgo extra en el propio repositorio.** Al verificar, un test que ya estaba en la rama principal falló aproximadamente una de cada tres ejecuciones, porque varios tests cambian variables de entorno a la vez. No tenía nada que ver con el piloto, y habría seguido achacándose a quien tocara el código después.

**7. Más presupuesto no arregló la exploración.** La tarea 3 toca el bucle del agente, un fichero de más de 600 líneas. El modelo siguió leyendo sin converger: 19 de 30 rondas fueron lecturas y, con el límite duplicado a 60, hizo 49 lecturas y se quedó sin pasos igualmente. Es justo el fallo que ataca la propuesta, y demuestra que subir el presupuesto solo lo aplaza; el agente además necesita notar que está atascado y entregar lo que lleva.

## El Gauntlet contra el 9B

El modo sin interfaz no puede completar un Gauntlet (la aceptación final exige a una persona), así que lo manejamos desde un test de integración ignorado que hace de padre determinista y nunca acepta. La tarea: implementar un pequeño envoltorio de proveedor cuyo esqueleto y cinco tests en rojo ya existían, con la implementación real como barra de calidad oculta.

- **El constructor copió la barra.** En una ejecución la barra era un fichero que el constructor podía leer y el candidato salió idéntico byte a byte. Es un defecto de nuestro método, no del modelo: para código la barra no puede ser legible por el constructor.
- **El crítico nunca dio un veredicto.** En tres ejecuciones, o se quedó sin pasos (28 `grep` en una) o terminó sin texto final (tres lecturas y «no produjo respuesta final»). Con un perfil estricto (dos lecturas, sin `grep`, JSON obligatorio) también terminó vacío.
- **Los finales vacíos son sistemáticos.** En estas ejecuciones el último mensaje declaraba tokens de salida pero no traía parte de texto. Una petición directa al mismo servidor sin herramientas sí devolvió contenido, así que la causa está en la combinación herramientas más razonamiento y aún no está aislada.

Así que la respuesta a «¿ayuda un crítico ciego a un constructor de 9B?» es, por ahora, que no logramos sacar un veredicto de un crítico de 9B, lo cual es un resultado sobre el crítico y no sobre la idea.

## Lo que esto no demuestra

- Tres ejecuciones en dos tareas, una muestra por celda. Aquí no hay una tasa de éxito.
- Un modelo en una GPU. Modelos más grandes, otras cuantizaciones y otros proveedores pueden comportarse de forma muy distinta.
- Las tareas las escribimos nosotros, con la prueba y los criterios de aceptación ya dentro.
- El verificador también es un modelo de lenguaje. Redujimos ese riesgo ejecutando comandos reales y una mutación, no pidiéndole su opinión.
- El Gauntlet se ejecutó tres veces con un solo modelo y sin ningún veredicto completo, así que nada de lo anterior dice si un crítico ciego ayuda a un constructor en general.

## Qué cambia y qué viene ahora

El piloto respalda la propuesta pero no la demuestra. El plan son diez tareas pequeñas, cada una con su prueba primero. Dos están hechas y verificadas; la tercera falló dos veces con el 9B. La propuesta gana tres enmiendas a partir de la evidencia: una guarda contra la exploración atascada, una respuesta final forzada o informe de traspaso (el crítico también lo necesita) y una barra de calidad que el constructor no pueda leer.

Si quieres reproducir el método y no los números: un objetivo por fichero de tarea, pruebas escritas primero, un worktree desechable con perfil aislado y una verificación que ejecutes tú mismo.
