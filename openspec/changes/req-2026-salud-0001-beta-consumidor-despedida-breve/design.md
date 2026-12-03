# Diseño: Despedida breve en el consumidor

## Arquitectura

```
módulo consumidor → despedidaBreve(nombre) → "Chao, <nombre>"
```

`despedidaBreve` es una función pura añadida a `src/despedidaBreve.mjs`. No
hay capa de red ni dependencia de ningún contrato: no llama a `saludoBreve`
(beta-proveedor) ni a ningún otro sistema; arma el texto enteramente en
`beta-consumidor`.

## Sistemas afectados

- `beta-consumidor` (este repositorio) · cambio: función `despedidaBreve`
  nueva en `src/despedidaBreve.mjs`.
- `beta-proveedor` (otro repositorio, fuera de este paquete) · cambio:
  función `saludoBreve` nueva. Se referencia aquí solo porque forma parte de
  la misma solicitud (REQ-2026-SALUD-0001); su implementación y pruebas se
  especifican en el paquete OpenSpec de ese repositorio.

## Decisiones (ADR)

- **ADR-01 · Función pura, sin llamar al proveedor** — motivo (DERCAS):
  "Agregar función despedidaBreve(nombre) que retorna «Chao, <nombre>», con
  su prueba unitaria. No llama al proveedor." `despedidaBreve(nombre)` solo
  interpola `nombre` en un template string; no hace `fetch` ni depende de
  `.ai-stack/contracts/`. Esto se sigue tal cual: no se agrega ningún cliente
  HTTP ni se publica o consume ningún contrato en este cambio.

## Contratos

Sin contrato compartido. Cita del DERCAS: "saludoBreve (beta-proveedor) y
despedidaBreve (beta-consumidor) son funciones independientes, cada una con
su propia prueba unitaria, y el DERCAS indica explícitamente que no se
llaman entre sí." Este paquete no publica ni consume ningún contrato
(ADR-01).

## Interfaz

Esta solicitud no tiene interfaz gráfica (así lo indica la instrucción). No
se incluye sección UI ni `mockup.html`.

## Calidad

- **NFR-01 [Rendimiento] `despedidaBreve` resuelve de forma síncrona e
  inmediata** — se verifica con la prueba unitaria: `despedidaBreve(nombre)`
  no devuelve una `Promise` ni requiere `await`, y se puede invocar y leer su
  resultado en la misma línea.
- Estrategia de validación: `npm test`, que corre `node --test` sobre
  `test/despedidaBreve.test.mjs`. No se necesita mock-server ni ningún
  contrato: `despedidaBreve` no hace I/O.

## Entorno de ejecución y plan de pruebas

El Qubipod que ejecuta este paquete trae Node 22, sin Docker. El entorno
declarado por el equipo (Node 22, PostgreSQL 16, Docker) no aplica aquí:
`despedidaBreve` es una función pura sin I/O (sin HTTP, sin base de datos),
así que el plan de pruebas no necesita PostgreSQL, Docker ni RollForward de
ningún runtime: corre íntegro en el Qubipod con `node --test`.

1. La prueba (`node:test`) llama `despedidaBreve("Ana")` directamente, sin
   levantar ningún servidor ni base de datos.
2. Verifica que el resultado sea exactamente `"Chao, Ana"`.
3. `npm test` ejecuta `node --test` sobre el directorio de pruebas.

## Riesgos

- Ninguno relevante: `despedidaBreve` no tiene dependencias externas ni de
  red, y no comparte código con `despedir` (DEF-2026-008) ni con
  `obtenerSaludo` (DEF-2026-002), así que no hay riesgo de interferencia
  entre capacidades.
- Dependencia inter-repo: el trabajo de `beta-proveedor` (`saludoBreve`) es
  independiente de este paquete — no bloquea su construcción ni verificación,
  porque ambas funciones no se llaman entre sí.

## Verificación

| Acceptance Criteria | Verificación |
|---|---|
| AC-01.01.1 | `specs/despedida-breve/spec.md` → Scenario "Despedida breve con nombre válido"; prueba `node:test` que llama `despedidaBreve("Ana")` y verifica `"Chao, Ana"`. |
