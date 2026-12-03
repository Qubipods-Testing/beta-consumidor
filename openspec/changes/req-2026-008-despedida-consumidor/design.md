# Diseño: Despedida en el consumidor

## Arquitectura

```
módulo consumidor → despedir(nombre) → "Hasta pronto, <nombre>"
```

`despedir` es una función pura añadida a `src/despedida.mjs`. No hay capa de
red ni dependencia de ningún contrato: a diferencia de `obtenerSaludo`
(DEF-2026-002), que llama a `saludo-api` por HTTP, `despedir` arma el texto
enteramente en `beta-consumidor`.

## Sistemas afectados

- `beta-consumidor` (este repositorio) · cambio: función `despedir` nueva en
  `src/despedida.mjs`.

## Decisiones (ADR)

- **ADR-01 · Función pura, sin llamar al proveedor** — motivo (DERCAS): "función
  despedir(nombre) en beta-consumidor que devuelve «Hasta pronto, <nombre>»,
  con prueba unitaria y sin llamar al proveedor." `despedir(nombre)` solo
  interpola `nombre` en un template string; no hace `fetch` ni depende de
  `.ai-stack/contracts/`. Esto se sigue tal cual: no se agrega ningún cliente
  HTTP ni se publica o consume ningún contrato en este cambio.

## Contratos

No aplica. Esta solicitud no publica ni consume contratos: `despedir` no
llama a ningún proveedor (ADR-01).

## Interfaz

Esta solicitud no tiene interfaz gráfica (así lo indica la instrucción). No
se incluye sección UI ni `mockup.html`.

## Calidad

- **NFR-01 [Rendimiento] `despedir` resuelve de forma síncrona e inmediata**
  — se verifica con la prueba unitaria: `despedir(nombre)` no devuelve una
  `Promise` ni requiere `await`, y se puede invocar y leer su resultado en la
  misma línea.
- Estrategia de validación: `npm test`, que corre `node --test` sobre
  `test/despedida.test.mjs`. No se necesita mock-server ni ningún contrato:
  `despedir` no hace I/O.

## Entorno de ejecución y plan de pruebas

El Qubipod que ejecuta este paquete trae Node 22, sin Docker. `despedir` es
una función pura sin I/O (sin HTTP, sin base de datos), así que el plan de
pruebas no necesita PostgreSQL, Docker ni RollForward de ningún runtime:
corre íntegro en el Qubipod con `node --test`, tal como declara el entorno
del equipo (Node 22).

1. La prueba (`node:test`) llama `despedir("Ana")` directamente, sin levantar
   ningún servidor.
2. Verifica que el resultado sea exactamente `"Hasta pronto, Ana"`.
3. `npm test` ejecuta `node --test` sobre el directorio de pruebas.

## Riesgos

- Ninguno relevante: `despedir` no tiene dependencias externas ni de red, y
  no comparte código con `obtenerSaludo` (DEF-2026-002), así que no hay
  riesgo de interferencia entre ambos cambios.

## Verificación

| Acceptance Criteria | Verificación |
|---|---|
| AC-01.01.1 | `specs/despedida-consumidor/spec.md` → Scenario "Despedida con nombre válido"; prueba `node:test` que llama `despedir("Ana")` y verifica `"Hasta pronto, Ana"`. |
