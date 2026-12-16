import { test } from 'node:test';
import assert from 'node:assert/strict';
import { despedirFormal } from '../src/despedida.mjs';

// AC-01.01.1 — Scenario "Despedida formal con nombre válido"
test('despedirFormal("Ana") devuelve "Adiós, Ana"', () => {
  assert.equal(despedirFormal('Ana'), 'Adiós, Ana');
});

// NFR-01 — resuelve de forma síncrona: no devuelve una Promise
test('despedirFormal resuelve de forma síncrona', () => {
  const resultado = despedirFormal('Ana');
  assert.equal(typeof resultado, 'string');
  assert.ok(!(resultado instanceof Promise));
});
