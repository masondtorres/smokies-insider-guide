import { createNewsletterContact, getNewsletterConfig, signupEmail } from "@/lib/newsletter";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return Response.json({ ok: false }, { status: 403 });
  const config = getNewsletterConfig();
  if (!config) return Response.json({ ok: false }, { status: 503 });
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return Response.json({ ok: false }, { status: 415 });
  }
  try {
    const raw = await request.text();
    if (raw.length > 2048) return Response.json({ ok: false }, { status: 413 });
    let data: unknown;
    try { data = JSON.parse(raw); } catch { return Response.json({ ok: false }, { status: 400 }); }
    const email = signupEmail(data);
    if (!email) return Response.json({ ok: false }, { status: 400 });
    if (!await createNewsletterContact(email, config)) return Response.json({ ok: false }, { status: 502 });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false }, { status: 502 });
  }
}
