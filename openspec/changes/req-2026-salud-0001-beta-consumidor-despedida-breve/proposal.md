# Propuesta: Despedida breve en el consumidor

## Why

`beta-consumidor` todavía no tiene ninguna función de despedida breve. Este
cambio implementa, para este repositorio, la línea base DEF-2026-SALUD-0001
v1.0.0 (Ronda 12-03: saludo y despedida breves): una función
`despedidaBreve(nombre)` que devuelve `"Chao, <nombre>"` construido
localmente. La solicitud también agrega `saludoBreve(nombre)` en
`beta-proveedor`, pero ese trabajo queda fuera de este paquete (ver sección
"Plan multi-repo" más abajo y `design.md`).

## What Changes

- Añade `despedidaBreve(nombre)` a `src/despedidaBreve.mjs`:
  - Devuelve el string `` `Chao, ${nombre}` ``.
  - No hace ninguna llamada HTTP ni depende de `saludoBreve` (beta-proveedor)
    ni de ningún contrato.
- Añade una prueba unitaria con `node:test` que ejercita `despedidaBreve` con
  un nombre válido y verifica el texto devuelto.

## Capabilities

- **ADDED**: `despedida-breve` — capacidad del consumidor para generar un
  texto de despedida breve local para un nombre dado.

## Acceptance Criteria (trazadas al DERCAS)

- AC-01.01.1 → Scenario "Despedida breve con nombre válido" en
  `specs/despedida-breve/spec.md`.

## Impact

Un único PR de construcción (sin series adicionales, ver `tasks.md`):

- INCR-01: Función y prueba mergeadas en `main` · épicas: EPIC-01 (saludo y
  despedida breves).

Afecta solo al sistema `beta-consumidor` de este repositorio, en un archivo
nuevo (`src/despedidaBreve.mjs`). No publica ni consume ningún contrato.

## Plan multi-repo

Esta solicitud (REQ-2026-SALUD-0001) toca 2 repositorios. Este paquete cubre
**solo `beta-consumidor`**:

- Este repo (`beta-consumidor`): `despedidaBreve(nombre)` → `"Chao, <nombre>"`
  y su prueba unitaria (ver `What Changes`).
- `beta-proveedor` (fuera de este repo, paquete OpenSpec separado):
  `saludoBreve(nombre)` → `"Hola, <nombre>"` y su prueba unitaria.

No hay contrato compartido entre ambos repos: `saludoBreve` y
`despedidaBreve` son funciones independientes que no se llaman entre sí (ver
`design.md`).

## Non-goals

- No incluye interfaz gráfica: esta solicitud no tiene pantallas (ver
  `design.md`, sección "Interfaz").
- No llama a `saludoBreve` ni a ningún endpoint de `beta-proveedor`:
  `despedidaBreve` es una función puramente local.
- No especifica ni implementa el trabajo de `beta-proveedor`: eso vive en su
  propio paquete OpenSpec en ese repositorio.
- No reutiliza ni modifica `despedir` (DEF-2026-008/REQ-2026-008) ni
  `obtenerSaludo` (DEF-2026-002): `despedidaBreve` es una capacidad nueva e
  independiente.
