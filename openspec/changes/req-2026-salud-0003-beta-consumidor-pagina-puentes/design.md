# Diseño: Página de puentes en el consumidor

## Arquitectura

```
navegador → GET puentes.html (beta-consumidor) → <h1>Cruza los puentes</h1>
```

`puentes.html` es un archivo HTML estático en la raíz del repositorio. No hay
servidor de aplicación, ni backend, ni llamada a ningún contrato: el
navegador abre el archivo directamente (o un servidor estático lo sirve tal
cual, sin procesarlo).

## Sistemas afectados

- `beta-consumidor` (este repositorio) · cambio: página estática nueva
  `puentes.html` con el encabezado "Cruza los puentes". · estado: existente
  (repo ya creado, página nueva).

## Decisiones (ADR)

- **ADR-01 · Página HTML estática sin estilos ni script** — motivo (DERCAS):
  "Agregar la página estática puentes.html en beta-consumidor con el
  encabezado 'Cruza los puentes'. [...] Fuera de alcance: estilos y código.
  Solo la página con su encabezado." Se implementa `puentes.html` como
  documento HTML mínimo: `<!DOCTYPE html>`, `<html>`, `<head>` con solo
  `<meta charset>` y `<title>`, y `<body>` con un único `<h1>Cruza los
  puentes</h1>`. No se añade `<link rel="stylesheet">`, ni `<style>`, ni
  `<script>`, ni ningún otro elemento de contenido.
- **ADR-02 · Encabezado semántico `<h1>`** — motivo (DERCAS): el criterio de
  aceptación AC-01.01.1 exige que "al abrir puentes.html se lee el
  encabezado 'Cruza los puentes'". Un `<h1>` es el encabezado semántico de
  nivel superior y es lo único que el NFR-01 pide poder leer al abrir la
  página en un navegador actual.

## Contratos

Sin contrato compartido ni publicado. El DERCAS no declara ninguna sección
"Contratos que publica esta solicitud" ni "Contratos que consume". No se
crea ni modifica ningún archivo bajo `.ai-stack/contracts/`.

## UI

Plataforma: Web. Se construye en `beta-consumidor`. No hay referencia de
Figma ni diseño enlazado en la "Interfaz solicitada" del DERCAS, y el
repositorio no tiene reglas de `.ai-stack/design/` (no existe ese
directorio): el DERCAS indica explícitamente que esta pantalla no lleva
estilos ni componentes de design system ("Sin estilos ni código. Solo el
encabezado."), así que no se usa ni se inventa ningún token o componente.

- **SCR-01 · Página de puentes** (nueva)
  - Contenido: un único encabezado `<h1>` con el texto exacto "Cruza los
    puentes". Sin navegación, sin imágenes, sin otros textos.
  - Estado vacío: no aplica — la página no lista datos, siempre muestra el
    mismo encabezado estático.
  - Estado de carga: no aplica — documento estático servido directamente,
    sin llamadas asíncronas ni datos remotos.
  - Estado de error: no aplica — no hay operación que pueda fallar en
    tiempo de ejecución; un error de red al cargar el archivo (p. ej. 404)
    lo maneja el servidor/navegador, no la página.

Ver `mockup.html` en este paquete: reproduce exactamente el documento que
construye `puentes.html` (mismo encabezado, sin estilos), porque no hay
Figma que lo reemplace.

## Calidad

- **NFR-01 [Compatibilidad] `puentes.html` abre en un navegador web actual
  sin errores** — se verifica abriendo la página y leyendo el encabezado
  "Cruza los puentes"; adicionalmente, la prueba automatizada parsea el
  HTML y confirma que es un documento bien formado con ese encabezado.
- Estrategia de validación: abrir `puentes.html` en `beta-consumidor` y
  comprobar que se lee "Cruza los puentes" (DERCAS). En CI/Qubipod esto se
  automatiza con una prueba `node:test` que lee el archivo del disco y
  verifica el texto del encabezado, sin necesidad de un navegador real.

## Entorno de ejecución y plan de pruebas

El Qubipod que ejecuta este paquete trae Node 22, sin Docker. El entorno
declarado por el equipo (Node 22, PostgreSQL 16, Docker) no aplica aquí:
`puentes.html` es un archivo estático sin servidor de aplicación, sin base
de datos y sin I/O de red, así que el plan de pruebas no necesita
PostgreSQL, Docker ni RollForward de ningún runtime: corre íntegro en el
Qubipod con `node --test`.

1. La prueba (`node:test`) lee `puentes.html` del disco con
   `fs.readFileSync` (sin levantar servidor ni navegador).
2. Verifica, con una expresión regular sobre el HTML, que existe un
   encabezado (`<h1>`) cuyo texto es exactamente "Cruza los puentes".
3. `npm test` ejecuta `node --test` sobre el directorio de pruebas.

## Riesgos

- Ninguno relevante: `puentes.html` no tiene dependencias externas, de red
  ni de otros sistemas; no comparte código con ninguna otra página de este
  repositorio.

## Verificación

| Acceptance Criteria | Verificación |
|---|---|
| AC-01.01.1 | `specs/pagina-puentes/spec.md` → Scenario "Ver el encabezado de la página de puentes"; prueba `node:test` que lee `puentes.html` y verifica el encabezado "Cruza los puentes". |
