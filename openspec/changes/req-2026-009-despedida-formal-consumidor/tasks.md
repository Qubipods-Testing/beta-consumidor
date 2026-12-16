# Tasks

## Serie A — Despedida formal y prueba (INCR-01)

Rojo primero: escribir la prueba antes que la implementación.

- [x] 1. `package.json` con `"type": "module"`, script `"test": "node --test"`
      y sin `dependencies` (sin dependencias externas de npm). Si ya existe,
      no duplicar: verificar que cumple lo mismo.
- [x] 2. Prueba `node:test` (`test/despedida-formal.test.mjs`) que:
      - llama `despedirFormal("Ana")` importado de `src/despedida.mjs`;
      - verifica que el resultado sea exactamente `"Adiós, Ana"`
        (AC-01.01.1);
      - en este punto falla porque `despedirFormal` no existe en
        `src/despedida.mjs`.
- [x] 3. `despedirFormal(nombre)` en `src/despedida.mjs`: devuelve
      `` `Adiós, ${nombre}` ``, sin ninguna llamada HTTP ni dependencia de
      `.ai-stack/contracts/`. Si `src/despedida.mjs` ya existe (por ejemplo
      con `despedir` de DEF-2026-008), añadir `despedirFormal` como export
      adicional sin tocar `despedir`; si no existe, crear el archivo con
      solo `despedirFormal`.
- [x] 4. `npm test` pasa en verde (incluye la prueba de `despedir` si ya
      existía, sin regresiones).
