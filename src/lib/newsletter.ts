export function getNewsletterConfig(env: NodeJS.ProcessEnv = process.env) {
  const apiKey = env.SI_NEWSLETTER_RESEND_API_KEY?.trim();
  const segment = env.SI_NEWSLETTER_SEGMENT_ID?.trim();
  return apiKey && segment && /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(segment) ? { apiKey, segment } : null;
}

export function signupEmail(value: unknown): string | null {
  if (!value || typeof value !== "object") return null;
  const { email, website, consent } = value as Record<string, unknown>;
  if (website || consent !== true || typeof email !== "string") return null;
  const normalized = email.trim().toLowerCase();
  return normalized.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized) ? normalized : null;
}

export async function createNewsletterContact(
  email: string,
  { apiKey, segment }: NonNullable<ReturnType<typeof getNewsletterConfig>>,
  request: typeof fetch = fetch,
) {
  const response = await request("https://api.resend.com/contacts", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ email, segments: [{ id: segment }] }),
    signal: AbortSignal.timeout(8000),
    cache: "no-store",
  });
  // Never update or re-subscribe an existing contact automatically.
  if (!response.ok) return false;
  const result: unknown = await response.json();
  return Boolean(result && typeof result === "object" && "id" in result &&
    typeof result.id === "string" && result.id);
}
