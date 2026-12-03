import { test } from "node:test";
import assert from "node:assert/strict";
import { despedirFormal } from "../src/despedida.mjs";

test("despedirFormal devuelve 'Adiós, <nombre>' para un nombre válido", () => {
  assert.equal(despedirFormal("Ana"), "Adiós, Ana");
});
