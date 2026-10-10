import { beforeEach, describe, expect, it, vi } from "vitest";

const getServerSupabase = vi.fn();
const getHashSalt = vi.fn();

vi.mock("@/lib/supabase-server", () => ({
  getServerSupabase: () => getServerSupabase(),
  getHashSalt: () => getHashSalt(),
}));

import { POST } from "@/app/api/inquiries/route";

const validBody = {
  name: "Test Person",
  email: "test.person@example.com",
  phone: "",
  businessName: "",
  projectType: "web-app",
  requirements: "We need an internal booking tool for our team.",
  budget: "",
  timeline: "",
  existingWebsite: "",
  privacyAccepted: true,
  faxNumber: "",
};

function makeRequest(body: unknown, headers: Record<string, string> = {}, rawBody?: string) {
  return new Request("http://localhost/api/inquiries", {
    method: "POST",
    headers: { "content-type": "application/json", host: "localhost", "x-forwarded-for": "203.0.113.9", ...headers },
    body: rawBody ?? JSON.stringify(body),
  });
}

function makeDb({ count = 0, countError = null, insertError = null }: { count?: number; countError?: unknown; insertError?: unknown } = {}) {
  const insert = vi.fn().mockResolvedValue({ error: insertError });
  const gte = vi.fn().mockResolvedValue({ count, error: countError });
  const eq = vi.fn(() => ({ gte }));
  const select = vi.fn(() => ({ eq }));
  const from = vi.fn(() => ({ select, insert }));
  return { db: { from }, insert, from };
}

beforeEach(() => {
  getServerSupabase.mockReset();
  getHashSalt.mockReset();
  getHashSalt.mockReturnValue("test-salt-test-salt-test-salt");
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("POST /api/inquiries", () => {
  it("persists a valid inquiry and returns 201", async () => {
    const { db, insert } = makeDb();
    getServerSupabase.mockReturnValue(db);

    const res = await POST(makeRequest(validBody));
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual({ ok: true });

    expect(insert).toHaveBeenCalledTimes(1);
    const row = insert.mock.calls[0][0];
    expect(row).toMatchObject({
      name: "Test Person",
      email: "test.person@example.com",
      project_type: "web-app",
      phone: null,
      budget: null,
    });
    expect(row.ip_hash).toMatch(/^[0-9a-f]{64}$/);
    expect(JSON.stringify(row)).not.toContain("203.0.113.9");
  });

  it("returns 422 with field errors and does not touch the database for invalid input", async () => {
    const { db, insert, from } = makeDb();
    getServerSupabase.mockReturnValue(db);

    const res = await POST(makeRequest({ ...validBody, email: "bad", privacyAccepted: false }));
    expect(res.status).toBe(422);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(json.fieldErrors.email).toBeDefined();
    expect(json.fieldErrors.privacyAccepted).toBeDefined();
    expect(from).not.toHaveBeenCalled();
    expect(insert).not.toHaveBeenCalled();
  });

  it("never reports success when the database insert fails", async () => {
    const { db } = makeDb({ insertError: { code: "XX000", message: "boom" } });
    getServerSupabase.mockReturnValue(db);

    const res = await POST(makeRequest(validBody));
    expect(res.status).toBe(503);
    expect((await res.json()).ok).toBe(false);
  });

  it("never reports success when the rate-limit lookup fails", async () => {
    const { db, insert } = makeDb({ countError: { code: "XX000" } });
    getServerSupabase.mockReturnValue(db);

    const res = await POST(makeRequest(validBody));
    expect(res.status).toBe(503);
    expect(insert).not.toHaveBeenCalled();
  });

  it("returns 503 when the backend is not configured", async () => {
    getServerSupabase.mockReturnValue(null);
    const res = await POST(makeRequest(validBody));
    expect(res.status).toBe(503);
    expect((await res.json()).ok).toBe(false);
  });

  it("returns 503 when the hash salt is missing", async () => {
    const { db, insert } = makeDb();
    getServerSupabase.mockReturnValue(db);
    getHashSalt.mockReturnValue(null);
    const res = await POST(makeRequest(validBody));
    expect(res.status).toBe(503);
    expect(insert).not.toHaveBeenCalled();
  });

  it("rate limits repeated submissions with 429", async () => {
    const { db, insert } = makeDb({ count: 5 });
    getServerSupabase.mockReturnValue(db);
    const res = await POST(makeRequest(validBody));
    expect(res.status).toBe(429);
    expect(insert).not.toHaveBeenCalled();
  });

  it("silently drops honeypot submissions without storing them", async () => {
    const { db, insert } = makeDb();
    getServerSupabase.mockReturnValue(db);
    const res = await POST(makeRequest({ ...validBody, faxNumber: "555-0100" }));
    expect(res.status).toBe(200);
    expect(insert).not.toHaveBeenCalled();
  });

  it("rejects oversized bodies and malformed JSON", async () => {
    const { db } = makeDb();
    getServerSupabase.mockReturnValue(db);
    const big = await POST(makeRequest(null, {}, JSON.stringify({ ...validBody, requirements: "x".repeat(20000) })));
    expect(big.status).toBe(413);
    const bad = await POST(makeRequest(null, {}, "{not json"));
    expect(bad.status).toBe(400);
  });

  it("rejects cross-origin browser requests", async () => {
    const { db, insert } = makeDb();
    getServerSupabase.mockReturnValue(db);
    const res = await POST(makeRequest(validBody, { origin: "https://evil.example" }));
    expect(res.status).toBe(403);
    expect(insert).not.toHaveBeenCalled();
  });

  it("does not log inquiry contents when an insert fails", async () => {
    const { db } = makeDb({ insertError: { code: "23514", message: "violates check", details: "secret@example.com" } });
    getServerSupabase.mockReturnValue(db);
    await POST(makeRequest(validBody));
    const logged = JSON.stringify((console.error as unknown as ReturnType<typeof vi.fn>).mock.calls);
    expect(logged).not.toContain("test.person@example.com");
    expect(logged).not.toContain("internal booking tool");
    expect(logged).not.toContain("secret@example.com");
  });
});
