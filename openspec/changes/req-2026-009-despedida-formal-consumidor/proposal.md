# Propuesta: Despedida formal en el consumidor

## Why

`beta-consumidor` ya tiene `despedir(nombre)` (DEF-2026-008), que devuelve
`"Hasta pronto, <nombre>"`. Este cambio implementa la línea base DEF-2026-009
v1.0.0: una nueva función `despedirFormal(nombre)` que arma un texto de
despedida más formal, `"Adiós, <nombre>"`, también de forma local — igual que
`despedir`, no depende de `saludo-api` ni de ningún otro contrato.

## What Changes

- Añade `despedirFormal(nombre)` a `src/despedida.mjs` (junto a `despedir`,
  sin modificarla):
  - Devuelve el string `` `Adiós, ${nombre}` ``.
  - No hace ninguna llamada HTTP ni depende de `saludo-api` ni de ningún
    otro contrato.
- Añade una prueba unitaria con `node:test` que ejercita `despedirFormal`
  con un nombre válido y verifica el texto devuelto.

## Capabilities

- **ADDED**: `despedida-formal-consumidor` — capacidad del consumidor para
  generar un texto de despedida formal local para un nombre dado.

## Acceptance Criteria (trazadas al DERCAS)

- AC-01.01.1 → Scenario "Despedida formal con nombre válido" en
  `specs/despedida-formal-consumidor/spec.md`.

## Impact

Un único PR de construcción (sin series adicionales, ver `tasks.md`):

- INCR-01: Función y prueba mergeadas en `main` · épicas: EPIC-01 (Despedida
  formal en el consumidor).

Afecta solo al sistema `beta-consumidor` de este repositorio, añadiendo una
función nueva al archivo existente `src/despedida.mjs`. No publica ni
consume ningún contrato.

## Non-goals

- No incluye interfaz gráfica: esta solicitud no tiene pantallas (ver
  `design.md`, sección "Interfaz").
- No llama a `saludo-api` ni a ningún otro proveedor: `despedirFormal` es
  una función puramente local.
- No modifica `despedir` (DEF-2026-008) ni `obtenerSaludo` (DEF-2026-002):
  son capacidades independientes.
