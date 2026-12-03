# Diseño: Despedida formal en el consumidor

## Arquitectura

```
módulo consumidor → despedirFormal(nombre) → "Adiós, <nombre>"
```

`despedirFormal` es una función pura añadida a `src/despedida.mjs`, junto a
`despedir` (DEF-2026-008) existente. No hay capa de red ni dependencia de
ningún contrato: igual que `despedir`, arma el texto enteramente en
`beta-consumidor`.

## Sistemas afectados

- `beta-consumidor` (este repositorio) · cambio: función `despedirFormal`
  nueva en `src/despedida.mjs`.

## Decisiones (ADR)

- **ADR-01 · Función pura, sin llamar al proveedor** — motivo (DERCAS): "función
  despedirFormal(nombre) en beta-consumidor que devuelve «Adiós, <nombre>»,
  con prueba unitaria y sin llamar al proveedor." `despedirFormal(nombre)`
  solo interpola `nombre` en un template string; no hace `fetch` ni depende
  de `.ai-stack/contracts/`. Esto se sigue tal cual: no se agrega ningún
  cliente HTTP ni se publica o consume ningún contrato en este cambio.
- **ADR-02 · Coexiste con `despedir` sin modificarla** — `despedirFormal` se
  añade como una función nueva en `src/despedida.mjs`; `despedir`
  (DEF-2026-008) queda intacta. Ambas son exports independientes del mismo
  módulo.

## Contratos

No aplica. Esta solicitud no publica ni consume contratos: `despedirFormal`
no llama a ningún proveedor (ADR-01).

## Interfaz

Esta solicitud no tiene interfaz gráfica (así lo indica la instrucción). No
se incluye sección UI ni `mockup.html`.

## Calidad

- **NFR-01 [Rendimiento] `despedirFormal` resuelve de forma síncrona e
  inmediata** — se verifica con la prueba unitaria: `despedirFormal(nombre)`
  no devuelve una `Promise` ni requiere `await`, y se puede invocar y leer
  su resultado en la misma línea.
- Estrategia de validación: `npm test`, que corre `node --test` sobre
  `test/`. No se necesita mock-server ni ningún contrato: `despedirFormal`
  no hace I/O.

## Entorno de ejecución y plan de pruebas

El Qubipod que ejecuta este paquete trae Node 22, sin Docker.
`despedirFormal` es una función pura sin I/O (sin HTTP, sin base de datos),
así que el plan de pruebas no necesita PostgreSQL, Docker ni RollForward de
ningún runtime: corre íntegro en el Qubipod con `node --test`, tal como
declara el entorno del equipo (Node 22).

1. La prueba (`node:test`) llama `despedirFormal("Ana")` directamente, sin
   levantar ningún servidor.
2. Verifica que el resultado sea exactamente `"Adiós, Ana"`.
3. `npm test` ejecuta `node --test` sobre el directorio de pruebas.

## Riesgos

- Ninguno relevante: `despedirFormal` no tiene dependencias externas ni de
  red. Comparte archivo con `despedir` (DEF-2026-008) pero no su
  implementación, así que no hay riesgo de interferencia entre ambas
  funciones.

## Verificación

| Acceptance Criteria | Verificación |
|---|---|
| AC-01.01.1 | `specs/despedida-formal-consumidor/spec.md` → Scenario "Despedida formal con nombre válido"; prueba `node:test` que llama `despedirFormal("Ana")` y verifica `"Adiós, Ana"`. |
