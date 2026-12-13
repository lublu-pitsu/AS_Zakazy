import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createHttpServer } from "../dist/http/server.js";

let server;
let baseUrl;

before(async () => {
  server = createHttpServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  if (server?.listening) await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
});

test("health endpoint responds with 200 over HTTP", async () => {
  const response = await fetch(`${baseUrl}/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok" });
});

test("malformed query returns a stable 400 error listing fields", async () => {
  const response = await fetch(`${baseUrl}/health?verbose=perhaps`);
  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    error: { code: "INVALID_REQUEST", message: "Request format is invalid", fields: ["verbose"] },
  });
});

test("unsupported methods and paths preserve HTTP status semantics", async () => {
  const wrongMethod = await fetch(`${baseUrl}/health`, { method: "POST" });
  assert.equal(wrongMethod.status, 405);
  assert.equal(wrongMethod.headers.get("allow"), "GET");
  assert.deepEqual(await wrongMethod.json(), {
    error: { code: "METHOD_NOT_ALLOWED", message: "Method is not allowed for this path", fields: ["method"] },
  });

  const missingPath = await fetch(`${baseUrl}/missing`);
  assert.equal(missingPath.status, 404);
  assert.deepEqual(await missingPath.json(), {
    error: { code: "NOT_FOUND", message: "Route was not found", fields: ["path"] },
  });
});

test("unexpected route failures return a safe common error envelope", async () => {
  const failingServer = (await import("../dist/http/server.js")).createHttpServer([
    { method: "GET", path: "/explode", handle() { throw new Error("secret detail"); } },
  ]);
  await new Promise((resolve) => failingServer.listen(0, "127.0.0.1", resolve));
  try {
    const address = failingServer.address();
    const response = await fetch(`http://127.0.0.1:${address.port}/explode`);
    assert.equal(response.status, 500);
    assert.deepEqual(await response.json(), {
      error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred", fields: [] },
    });
  } finally {
    await new Promise((resolve, reject) => failingServer.close((error) => error ? reject(error) : resolve()));
  }
});
