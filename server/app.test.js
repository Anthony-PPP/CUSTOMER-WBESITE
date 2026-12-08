import assert from "node:assert/strict";
import test from "node:test";
import { createApp } from "./app.js";

function createFakePool({ migrationComplete = true } = {}) {
  const queries = [];
  const connection = {
    beginTransaction: async () => {},
    execute: async (sql, values) => {
      queries.push({ sql, values });
      if (sql.startsWith("SELECT setting_key")) {
        return [[
          { setting_key: "idb_migration_v1", setting_value: migrationComplete ? "complete" : "pending" },
          { setting_key: "state_revision", setting_value: "4" },
        ], []];
      }
      return [{ insertId: 91 }, []];
    },
    commit: async () => {},
    rollback: async () => {},
    release: () => {},
  };
  return { queries, pool: { getConnection: async () => connection } };
}

async function startTestServer(t, pool) {
  const server = createApp({ pool }).listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  }));
  return `http://127.0.0.1:${server.address().port}`;
}

test("saves a validated inquiry and returns its database identifier", async (t) => {
  const { pool, queries } = createFakePool();
  const baseUrl = await startTestServer(t, pool);
  const response = await fetch(`${baseUrl}/api/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "  Customer Name ",
      email: " CUSTOMER@example.com ",
      phone: "+1 555 123 4567",
      subject: "Door estimate",
      message: "Please contact me.",
    }),
  });

  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { id: 91 });
  const insert = queries.find(({ sql }) => sql.startsWith("INSERT INTO customer_inquiries"));
  assert.ok(insert);
  assert.deepEqual(insert.values, [
    "Customer Name",
    "+1 555 123 4567",
    "customer@example.com",
    "Door estimate",
    "Please contact me.",
  ]);
  assert.ok(queries.some(({ sql }) => sql.includes("setting_value = CAST(CAST(setting_value AS UNSIGNED) + 1 AS CHAR)")));
});

test("rejects invalid inquiries without opening a database connection", async (t) => {
  let connectionRequested = false;
  const pool = { getConnection: async () => { connectionRequested = true; throw new Error("unexpected connection"); } };
  const baseUrl = await startTestServer(t, pool);
  const response = await fetch(`${baseUrl}/api/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Customer",
      email: "not-an-email",
      phone: "+1 555 123 4567",
      subject: "Help",
      message: "I have a question.",
    }),
  });

  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /valid email/i);
  assert.equal(connectionRequested, false);
});

test("stores the validated quote details and image in the shared inquiry row", async (t) => {
  const { pool, queries } = createFakePool();
  const baseUrl = await startTestServer(t, pool);
  const form = new FormData();
  Object.entries({
    name: "Customer Name",
    phone: "+1 555 123 4567",
    email: "customer@example.com",
    category: "aluminum-glass",
    service: "sliding-door",
    streetName: "Main Street",
    barangay: "Central",
    municipality: "Paranaque",
    province: "Metro Manila",
    description: "A sliding door for a new home.",
  }).forEach(([key, value]) => form.append(key, value));
  const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x01]);
  form.append("photo", new Blob([png], { type: "image/png" }), "project.png");

  const response = await fetch(`${baseUrl}/api/quote-requests`, { method: "POST", body: form });
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { id: 91 });

  const quoteQuery = queries.find(({ sql }) => sql.startsWith("INSERT INTO customer_inquiries"));
  assert.ok(quoteQuery);
  assert.match(quoteQuery.sql, /'quotation', 'New'/);
  assert.equal(quoteQuery.values[5], "Aluminum and Glass Works");
  assert.equal(quoteQuery.values[6], "Sliding Door");
  assert.equal(quoteQuery.values[7], null);
  assert.deepEqual(quoteQuery.values.at(-2), png);
  assert.equal(quoteQuery.values.at(-1), "image/png");
});

test("rejects uploads that do not contain a supported image signature", async (t) => {
  let connectionRequested = false;
  const pool = { getConnection: async () => { connectionRequested = true; throw new Error("unexpected connection"); } };
  const baseUrl = await startTestServer(t, pool);
  const form = new FormData();
  Object.entries({
    name: "Customer Name",
    phone: "+1 555 123 4567",
    email: "customer@example.com",
    category: "aluminum-glass",
    service: "sliding-door",
    streetName: "Main Street",
    barangay: "Central",
    municipality: "Paranaque",
    province: "Metro Manila",
    description: "A sliding door for a new home.",
  }).forEach(([key, value]) => form.append(key, value));
  form.append("photo", new Blob(["not an image"], { type: "image/png" }), "project.png");

  const response = await fetch(`${baseUrl}/api/quote-requests`, { method: "POST", body: form });
  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /valid JPG, PNG, or WEBP/i);
  assert.equal(connectionRequested, false);
});

test("does not accept customer submissions until the management app import is complete", async (t) => {
  const { pool } = createFakePool({ migrationComplete: false });
  const baseUrl = await startTestServer(t, pool);
  const response = await fetch(`${baseUrl}/api/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Customer Name",
      email: "customer@example.com",
      phone: "+1 555 123 4567",
      subject: "Door estimate",
      message: "Please contact me.",
    }),
  });

  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /finish its database import/i);
});

test("rejects quote images larger than 5 MB", async (t) => {
  let connectionRequested = false;
  const pool = { getConnection: async () => { connectionRequested = true; throw new Error("unexpected connection"); } };
  const baseUrl = await startTestServer(t, pool);
  const form = new FormData();
  Object.entries({
    name: "Customer Name",
    phone: "+1 555 123 4567",
    email: "customer@example.com",
    category: "aluminum-glass",
    service: "sliding-door",
    streetName: "Main Street",
    barangay: "Central",
    municipality: "Paranaque",
    province: "Metro Manila",
    description: "A sliding door for a new home.",
  }).forEach(([key, value]) => form.append(key, value));
  form.append("photo", new Blob([Buffer.alloc(5 * 1024 * 1024 + 1)], { type: "image/png" }), "large.png");

  const response = await fetch(`${baseUrl}/api/quote-requests`, { method: "POST", body: form });
  assert.equal(response.status, 413);
  assert.match((await response.json()).error, /5 MB or smaller/i);
  assert.equal(connectionRequested, false);
});
