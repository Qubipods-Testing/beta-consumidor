# Tasks

## Serie A — Despedida y prueba (INCR-01)

Rojo primero: escribir la prueba antes que la implementación.

- [x] 1. `package.json` con `"type": "module"`, script `"test": "node --test"`
      y sin `dependencies` (sin dependencias externas de npm). Si ya existe,
      no duplicar: verificar que cumple lo mismo.
- [x] 2. Prueba `node:test` (`test/despedida.test.mjs`) que:
      - llama `despedir("Ana")` importado de `src/despedida.mjs`;
      - verifica que el resultado sea exactamente `"Hasta pronto, Ana"`
        (AC-01.01.1);
      - en este punto falla porque `src/despedida.mjs` no existe.
- [x] 3. `despedir(nombre)` en `src/despedida.mjs`: devuelve
      `` `Hasta pronto, ${nombre}` ``, sin ninguna llamada HTTP ni
      dependencia de `.ai-stack/contracts/`.
- [x] 4. `npm test` pasa en verde.
