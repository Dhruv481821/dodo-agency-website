import { createHmac } from "node:crypto";
import { NextResponse } from "next/server";
import { firstFieldErrors, inquirySchema, type InquiryInput } from "@/lib/inquiry-schema";
import { sendInquiryNotification } from "@/lib/notify-email";
import { getHashSalt, getServerSupabase } from "@/lib/supabase-server";
import { verifyTurnstileToken } from "@/lib/turnstile";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_MAX = 5; // accepted inquiries per IP per window
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;

function json(body: Record<string, unknown>, status: number) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip")?.trim() || "unknown";
}

function hashIp(ip: string, salt: string): string {
  return createHmac("sha256", salt).update(ip).digest("hex");
}

/** Browsers send Origin on cross-site POSTs. If present, it must match this site's host. */
function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

function toRow(data: InquiryInput, ipHash: string) {
  return {
    name: data.name,
    email: data.email,
    phone: data.phone ?? null,
    business_name: data.businessName ?? null,
    project_type: data.projectType,
    budget: data.budget ?? null,
    timeline: data.timeline ?? null,
    existing_website: data.existingWebsite ?? null,
    requirements: data.requirements,
    ip_hash: ipHash,
    // id, status, created_at and privacy_accepted_at are set by the database.
  };
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return json({ ok: false, error: "Request origin not allowed." }, 403);
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_BODY_BYTES) {
    return json({ ok: false, error: "Request is too large." }, 413);
  }

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return json({ ok: false, error: "Could not read the request." }, 400);
  }
  if (raw.length > MAX_BODY_BYTES) {
    return json({ ok: false, error: "Request is too large." }, 413);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "Invalid request format." }, 400);
  }

  const parsed = inquirySchema.safeParse(payload);
  if (!parsed.success) {
    return json(
      { ok: false, error: "Please check the highlighted fields.", fieldErrors: firstFieldErrors(parsed.error) },
      422,
    );
  }
  const data = parsed.data;

  // Honeypot: bots fill hidden fields. Acknowledge without storing anything.
  if (data.faxNumber && data.faxNumber.trim() !== "") {
    return json({ ok: true }, 200);
  }

  const turnstileToken =
    typeof payload === "object" && payload !== null && "turnstileToken" in payload
      ? String((payload as { turnstileToken?: unknown }).turnstileToken ?? "")
      : undefined;
  const turnstileOk = await verifyTurnstileToken(turnstileToken, getClientIp(request));
  if (!turnstileOk) {
    return json({ ok: false, error: "Bot verification failed. Please try again." }, 403);
  }

  const db = getServerSupabase();
  const salt = getHashSalt();
  if (!db || !salt) {
    console.error("inquiry_backend_not_configured");
    return json(
      { ok: false, error: "The inquiry form is temporarily unavailable. Please contact us directly instead." },
      503,
    );
  }

  const ipHash = hashIp(getClientIp(request), salt);

  const since = new Date(Date.now() - RATE_LIMIT_WINDOW_MS).toISOString();
  const { count, error: countError } = await db
    .from("inquiries")
    .select("id", { count: "exact", head: true })
    .eq("ip_hash", ipHash)
    .gte("created_at", since);

  if (countError) {
    console.error("inquiry_rate_check_failed", { code: countError.code });
    return json({ ok: false, error: "We could not save your inquiry. Please try again later." }, 503);
  }
  if ((count ?? 0) >= RATE_LIMIT_MAX) {
    return json({ ok: false, error: "Too many inquiries from your network. Please try again later." }, 429);
  }

  const { error: insertError } = await db.from("inquiries").insert(toRow(data, ipHash));
  if (insertError) {
    // Log only the error code, never the inquiry contents.
    console.error("inquiry_insert_failed", { code: insertError.code });
    return json({ ok: false, error: "We could not save your inquiry. Please try again later." }, 503);
  }

  await sendInquiryNotification(data);

  return json({ ok: true }, 201);
}
