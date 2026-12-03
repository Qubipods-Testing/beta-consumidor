# Propuesta: Despedida en el consumidor

## Why

`beta-consumidor` todavía no tiene ninguna función para despedirse de un
usuario por su nombre. Este cambio implementa la línea base DEF-2026-008
v1.0.0: una función `despedir(nombre)` que arma el texto de despedida
localmente, sin llamar a ningún proveedor — a diferencia de `obtenerSaludo`
(DEF-2026-002), que sí depende de `saludo-api`, aquí el texto se construye
enteramente en `beta-consumidor`.

## What Changes

- Añade `despedir(nombre)` a `src/despedida.mjs`:
  - Devuelve el string `` `Hasta pronto, ${nombre}` ``.
  - No hace ninguna llamada HTTP ni depende de `saludo-api` ni de ningún
    otro contrato.
- Añade una prueba unitaria con `node:test` que ejercita `despedir` con un
  nombre válido y verifica el texto devuelto.

## Capabilities

- **ADDED**: `despedida-consumidor` — capacidad del consumidor para generar
  un texto de despedida local para un nombre dado.

## Acceptance Criteria (trazadas al DERCAS)

- AC-01.01.1 → Scenario "Despedida con nombre válido" en
  `specs/despedida-consumidor/spec.md`.

## Impact

Un único PR de construcción (sin series adicionales, ver `tasks.md`):

- INCR-01: Función y prueba mergeadas en `main` · épicas: EPIC-01 (Despedida
  en el consumidor).

Afecta solo al sistema `beta-consumidor` de este repositorio, en un archivo
nuevo (`src/despedida.mjs`). No publica ni consume ningún contrato.

## Non-goals

- No incluye interfaz gráfica: esta solicitud no tiene pantallas (ver
  `design.md`, sección "Interfaz").
- No llama a `saludo-api` ni a ningún otro proveedor: `despedir` es una
  función puramente local.
- No reutiliza ni modifica `obtenerSaludo` (DEF-2026-002): son capacidades
  independientes.
