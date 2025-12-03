const test = require("node:test");
const assert = require("node:assert");
const { app } = require("./server");

const startServer = () =>
  new Promise((resolve) => {
    const server = app.listen(0, () => {
      const { port } = server.address();
      resolve({ server, port });
    });
  });

test("GET /api/message returns the expected payload", async (t) => {
  const { server, port } = await startServer();
  t.after(() => server.close());

  const res = await fetch(`http://localhost:${port}/api/message`);
  assert.strictEqual(res.status, 200);
  const body = await res.json();
  assert.deepStrictEqual(body, { message: "Hello from the backend 👋" });
});

test("GET / serves the static index page", async (t) => {
  const { server, port } = await startServer();
  t.after(() => server.close());

  const res = await fetch(`http://localhost:${port}/`);
  assert.strictEqual(res.status, 200);
  const text = await res.text();
  assert.match(text, /<!doctype html>/i);
});
