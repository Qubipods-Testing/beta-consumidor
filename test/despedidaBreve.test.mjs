import test from "node:test";
import assert from "node:assert/strict";
import { despedidaBreve } from "../src/despedidaBreve.mjs";

test("despedidaBreve con nombre válido devuelve 'Chao, <nombre>'", () => {
  assert.equal(despedidaBreve("Ana"), "Chao, Ana");
});
