import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { name?: string; value?: number; rating?: string };
    if (body?.name && typeof body.value === "number") {
      console.info("web_vital", { name: body.name, value: body.value, rating: body.rating ?? "unknown" });
    }
  } catch {
    // Ignore malformed beacons
  }
  return new NextResponse(null, { status: 204 });
}
