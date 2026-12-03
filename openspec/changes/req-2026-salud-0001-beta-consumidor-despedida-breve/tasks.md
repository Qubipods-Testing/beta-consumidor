# Tasks

## Serie A — Despedida breve y prueba (INCR-01)

Rojo primero: escribir la prueba antes que la implementación.

- [ ] 1. `package.json` con `"type": "module"`, script `"test": "node --test"`
      y sin `dependencies` (sin dependencias externas de npm). Si ya existe,
      no duplicar: verificar que cumple lo mismo.
- [ ] 2. Prueba `node:test` (`test/despedidaBreve.test.mjs`) que:
      - llama `despedidaBreve("Ana")` importado de
        `src/despedidaBreve.mjs`;
      - verifica que el resultado sea exactamente `"Chao, Ana"`
        (AC-01.01.1);
      - en este punto falla porque `src/despedidaBreve.mjs` no existe.
- [ ] 3. `despedidaBreve(nombre)` en `src/despedidaBreve.mjs`: devuelve
      `` `Chao, ${nombre}` ``, sin ninguna llamada HTTP ni dependencia de
      `.ai-stack/contracts/` ni de `saludoBreve`.
- [ ] 4. `npm test` pasa en verde.
