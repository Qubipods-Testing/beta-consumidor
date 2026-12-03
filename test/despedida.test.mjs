import { test } from "node:test";
import assert from "node:assert/strict";
import { despedir } from "../src/despedida.mjs";

test("despedir devuelve el texto de despedida con el nombre (AC-01.01.1)", () => {
  assert.equal(despedir("Ana"), "Hasta pronto, Ana");
});
