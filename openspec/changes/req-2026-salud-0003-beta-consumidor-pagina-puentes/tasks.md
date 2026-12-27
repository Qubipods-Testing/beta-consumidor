# Tasks

## Mockup

- [x] `mockup.html` reproduce `puentes.html` tal cual se construirá: mismo
      encabezado, sin estilos.

## Serie A — Página de puentes y prueba (INCR-01)

Rojo primero: escribir la prueba antes que la página.

- [ ] 1. `package.json` con `"type": "module"`, script `"test": "node --test"`
      y sin `dependencies` (sin dependencias externas de npm). Si ya existe,
      no duplicar: verificar que cumple lo mismo.
- [ ] 2. Prueba `node:test` (`test/puentes.test.mjs`) que:
      - lee `puentes.html` del disco con `fs.readFileSync`;
      - verifica, con una expresión regular, que el documento contiene un
        `<h1>` (u otro encabezado) cuyo texto exacto es "Cruza los puentes"
        (AC-01.01.1);
      - en este punto falla porque `puentes.html` no existe.
- [ ] 3. `puentes.html` en la raíz del repositorio: documento HTML mínimo
      (`<!DOCTYPE html>`, `<html>`, `<head>` con `<meta charset>` y
      `<title>`, `<body>` con un único `<h1>Cruza los puentes</h1>`). Sin
      `<style>`, sin `<link rel="stylesheet">`, sin `<script>` y sin ningún
      otro elemento de contenido.
- [ ] 4. `npm test` pasa en verde.
