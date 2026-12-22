import { NextResponse } from "next/server";
import { z } from "zod";
import { getServerSupabase } from "@/lib/supabase-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const statusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["new", "replied", "archived"]),
});

function isAuthorized(request: Request): boolean {
  const secret = process.env.ADMIN_SECRET?.trim();
  if (!secret) return false;
  const auth = request.headers.get("authorization");
  if (!auth?.startsWith("Bearer ")) return false;
  return auth.slice(7).trim() === secret;
}

export async function GET(request: Request) {
  if (!process.env.ADMIN_SECRET?.trim()) {
    return NextResponse.json({ ok: false, error: "Admin dashboard is not configured." }, { status: 503 });
  }
  if (!isAuthorized(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }
  const db = getServerSupabase();
  if (!db) {
    return NextResponse.json({ ok: false, error: "Database not configured." }, { status: 503 });
  }

  const { data, error } = await db
    .from("inquiries")
    .select("id, name, email, phone, business_name, project_type, budget, timeline, existing_website, requirements, status, created_at")
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    return NextResponse.json({ ok: false, error: "Could not load inquiries." }, { status: 500 });
  }

  return NextResponse.json({ ok: true, inquiries: data ?? [] }, { headers: { "Cache-Control": "no-store" } });
}

export async function PATCH(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }
  const db = getServerSupabase();
  if (!db) {
    return NextResponse.json({ ok: false, error: "Database not configured." }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const parsed = statusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid status payload." }, { status: 422 });
  }

  const { error } = await db.from("inquiries").update({ status: parsed.data.status }).eq("id", parsed.data.id);
  if (error) {
    return NextResponse.json({ ok: false, error: "Failed to update inquiry." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
