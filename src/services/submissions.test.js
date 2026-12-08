import assert from "node:assert/strict";
import test from "node:test";
import { runWithSubmissionLock, submitInquiry, submitQuoteRequest } from "./submissions.js";

const inquiry = {
  name: "Customer Name",
  email: "customer@example.com",
  phone: "+1 555 123 4567",
  subject: "Door estimate",
  message: "Please contact me.",
  ignored: "not part of the API contract",
};

const quote = {
  name: "Customer Name",
  email: "customer@example.com",
  phone: "+1 555 123 4567",
  category: "aluminum-glass",
  service: "sliding-door",
  customService: "",
  unitNumber: "2A",
  streetName: "Main Street",
  barangay: "Central",
  municipality: "Paranaque",
  province: "Metro Manila",
  postalCode: "1700",
  description: "A sliding door for a new home.",
};

function mockFetch(t, implementation) {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = implementation;
  t.after(() => {
    globalThis.fetch = originalFetch;
  });
}

test("submits inquiry fields as JSON and accepts a 201 identifier", async (t) => {
  mockFetch(t, async (url, options) => {
    assert.equal(url, "/api/inquiries");
    assert.equal(options.method, "POST");
    assert.equal(options.headers["Content-Type"], "application/json");
    assert.deepEqual(JSON.parse(options.body), {
      name: inquiry.name,
      email: inquiry.email,
      phone: inquiry.phone,
      subject: inquiry.subject,
      message: inquiry.message,
    });
    return new Response(JSON.stringify({ id: 12 }), { status: 201 });
  });

  assert.deepEqual(await submitInquiry(inquiry), { id: 12 });
});

test("submits quote fields as multipart FormData and omits an optional photo", async (t) => {
  mockFetch(t, async (url, options) => {
    assert.equal(url, "/api/quote-requests");
    assert.equal(options.method, "POST");
    assert.equal(options.headers, undefined);
    assert.ok(options.body instanceof FormData);
    assert.deepEqual([...options.body.keys()], Object.keys(quote));
    for (const [key, value] of Object.entries(quote)) {
      assert.equal(options.body.get(key), value);
    }
    assert.equal(options.body.has("photo"), false);
    return new Response(JSON.stringify({ id: 34 }), { status: 201 });
  });

  assert.deepEqual(await submitQuoteRequest(quote), { id: 34 });
});

test("includes an optional image in the quote multipart body", async (t) => {
  const photo = new File(["image bytes"], "project.webp", { type: "image/webp" });
  mockFetch(t, async (_url, options) => {
    assert.equal(options.body.get("photo").name, "project.webp");
    assert.equal(options.body.get("photo").type, "image/webp");
    return new Response(JSON.stringify({ id: 35 }), { status: 201 });
  });

  await submitQuoteRequest({ ...quote, photo });
});

test("surfaces API errors and rejects success responses that violate the contract", async (t) => {
  mockFetch(t, async () => new Response(JSON.stringify({ error: "Email address is already registered." }), { status: 409 }));
  await assert.rejects(submitInquiry(inquiry), /Email address is already registered/);

  globalThis.fetch = async () => new Response("not JSON", { status: 200 });
  await assert.rejects(submitInquiry(inquiry), /HTTP 200; expected HTTP 201/);

  globalThis.fetch = async () => new Response(JSON.stringify({}), { status: 201 });
  await assert.rejects(submitInquiry(inquiry), /must include an id/);
});

test("reports when the management API cannot be reached", async (t) => {
  mockFetch(t, async () => {
    throw new TypeError("fetch failed");
  });
  await assert.rejects(submitInquiry(inquiry), /Could not reach the management API/);
});

test("allows only one submission while the current request is pending", async () => {
  const lock = { current: false };
  let release;
  let calls = 0;
  const pending = new Promise((resolve) => {
    release = resolve;
  });
  const first = runWithSubmissionLock(lock, async () => {
    calls += 1;
    await pending;
  });
  const duplicate = await runWithSubmissionLock(lock, async () => {
    calls += 1;
  });

  assert.equal(duplicate, false);
  assert.equal(lock.current, true);
  assert.equal(calls, 1);
  release();
  assert.equal(await first, true);
  assert.equal(lock.current, false);
});
