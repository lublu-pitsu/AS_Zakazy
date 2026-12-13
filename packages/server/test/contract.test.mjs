import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { assertOpenApiContract } from "../dist/http/contract.js";
import { routes } from "../dist/http/routes.js";

const document = JSON.parse(await readFile(new URL("../openapi.json", import.meta.url), "utf8"));

test("registered HTTP routes match OpenAPI", () => {
  assert.doesNotThrow(() => assertOpenApiContract(routes, document));
});

test("route missing from OpenAPI fails the contract check", () => {
  assert.throws(
    () => assertOpenApiContract([...routes, { method: "GET", path: "/unlisted" }], document),
    /GET \/unlisted/,
  );
});

test("OpenAPI operation missing from server fails the contract check", () => {
  const driftedDocument = { paths: { ...document.paths, "/orphan": { get: { responses: { "200": {} } } } } };
  assert.throws(() => assertOpenApiContract(routes, driftedDocument), /GET \/orphan/);
});
