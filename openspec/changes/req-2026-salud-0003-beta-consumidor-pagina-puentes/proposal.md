# Propuesta: Página de puentes en el consumidor

## Why

`beta-consumidor` todavía no tiene la página `puentes.html`. Este cambio
implementa, para este repositorio, la línea base DEF-2026-SALUD-0003 v1.0.0
(Página de puentes): al abrir `puentes.html` en `beta-consumidor` se lee el
encabezado "Cruza los puentes". La solicitud toca un único repositorio
(`beta-consumidor`); ver sección "Plan multi-repo" más abajo.

## What Changes

- Añade la página estática `puentes.html` en la raíz de `beta-consumidor`
  con un encabezado (`<h1>`) cuyo texto es exactamente "Cruza los puentes".
- Sin hojas de estilo, sin JavaScript y sin ningún otro elemento de
  contenido: la página solo trae el encabezado (ver `Non-goals`).
- Añade una prueba automatizada (`node:test`) que lee `puentes.html` desde el
  disco y verifica que el documento contiene un encabezado con el texto
  exacto "Cruza los puentes".

## Capabilities

- **ADDED**: `pagina-puentes` — capacidad del consumidor de servir una página
  estática `puentes.html` con el encabezado "Cruza los puentes".

## Acceptance Criteria (trazadas al DERCAS)

- AC-01.01.1 → Scenario "Ver el encabezado de la página de puentes" en
  `specs/pagina-puentes/spec.md`.

## Impact

Un único PR de construcción (sin series adicionales, ver `tasks.md`):

- INCR-01: `puentes.html` publicada con su encabezado y su prueba mergeadas
  en `main` · épicas: EPIC-01 (Página de puentes).

Afecta solo al sistema `beta-consumidor` de este repositorio, en un archivo
nuevo (`puentes.html`) y su prueba. No publica ni consume ningún contrato.

## Plan multi-repo

Esta solicitud (REQ-2026-SALUD-0003) toca 1 repositorio. Este paquete cubre
**solo `beta-consumidor`**:

- Este repo (`beta-consumidor`): página `puentes.html` con el encabezado
  "Cruza los puentes" (ver `What Changes`).

No hay otro repositorio involucrado en esta solicitud.

## Non-goals

- No incluye hojas de estilo ni ninguna regla de presentación para
  `puentes.html` (fuera de alcance explícito del DERCAS).
- No incluye código más allá del encabezado: sin scripts, sin navegación,
  sin formularios, sin enlaces a otras páginas.
- No toca ninguna otra página ni sistema, en particular `beta-proveedor`
  queda fuera de alcance.
