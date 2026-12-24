import { createEmailDraft } from "./email-draft";

export const listingCategories = [
  ["Restaurant or food business", "Restaurante o negocio de comida"],
  ["Lodging or cabin", "Alojamiento o cabaña"],
  ["Attraction or activity", "Atracción o actividad"],
  ["Shop or visitor service", "Tienda o servicio turístico"],
  ["Guide or photographer", "Guía o fotógrafo"],
  ["Venue or local service", "Lugar para eventos o servicio local"],
  ["Other", "Otro"],
] as const;

export type ListingRequest = {
  name: string;
  email: string;
  businessName: string;
  category: string;
  town: string;
  website: string;
  role: string;
  description: string;
  photoCredit: string;
  permission: boolean;
  hpWebsite: string;
};

const MAX = { name: 120, email: 254, businessName: 160, town: 120, website: 500, role: 120, description: 2000, photoCredit: 1000 } as const;
export type ListingError = "required" | "email" | "website" | "category" | "permission" | "length";

export function createListingContact(raw: ListingRequest):
  | { ok: false; error: ListingError }
  | { ok: true; payload: { name: string; email: string; businessName: string; reason: string; message: string; hpWebsite: string } } {
  const fields = Object.fromEntries(Object.keys(MAX).map(k => [k, String(raw[k as keyof typeof MAX] || "").trim()])) as Record<keyof typeof MAX, string>;
  const { name, email, businessName, town, website, role, description, photoCredit } = fields;
  if (!name || !email || !businessName || !town || !website || !role || !description) return { ok: false, error: "required" };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "email" };
  try { const url = new URL(website); if (!["https:", "http:"].includes(url.protocol) || !url.hostname || url.username || url.password) return {ok:false,error:"website"}; }
  catch { return { ok: false, error: "website" }; }
  const category = raw.category.trim();
  if (!listingCategories.some(([value]) => value === category)) return { ok: false, error: "category" };
  if (!raw.permission) return { ok: false, error: "permission" };
  if (Object.entries(MAX).some(([key, max]) => fields[key as keyof typeof MAX].length > max)) return { ok: false, error: "length" };
  const message = [
    "Requested placement: Verified basic directory listing (not advertising or automatic publication)",
    "Business category: " + category,
    "Town or area: " + town,
    "Official public link: " + website,
    "Representative role: " + role,
    "Factual visitor description: " + description,
    photoCredit ? "Optional photo link and credit: " + photoCredit : "",
    "Requester confirmed authority and permission to publish supplied public business facts after verification. Photos require separate rights verification.",
  ].filter(Boolean).join("\n\n");
  if (message.length > 5000) return { ok: false, error: "length" };
  return { ok: true, payload: { name, email, businessName, reason: "Business listing request", message, hpWebsite: raw.hpWebsite.trim() } };
}

export function listingEmailDraft(payload: { name: string; email: string; businessName: string; message: string }) {
  const subject = "Smoky Insider basic listing request";
  const body = ["Name: " + payload.name, "Reply email: " + payload.email, "Business name: " + payload.businessName, payload.message].join("\n\n");
  return createEmailDraft(subject, body);
}

export function listingDraft(payload: Parameters<typeof listingEmailDraft>[0]) {
  return listingEmailDraft(payload).href;
}
