import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getContactConfig, validateContactInput } from "./contact";
import { CONTACT_EMAIL, createEmailDraft } from "./email-draft";
import { createListingContact, listingEmailDraft } from "./listing-request";

describe("validateContactInput", () => {
  it("rejects missing required fields", () => {
    const result = validateContactInput({
      name: "",
      email: "a@b.com",
      reason: "General question",
      message: "Hello",
    });
    assert.equal(result.ok, false);
    if (!result.ok) assert.equal(result.code, "INVALID_INPUT");
  });

  it("rejects invalid email", () => {
    const result = validateContactInput({
      name: "Alex",
      email: "not-an-email",
      reason: "General question",
      message: "Hello there",
    });
    assert.equal(result.ok, false);
    if (!result.ok) assert.equal(result.code, "INVALID_INPUT");
  });

  it("rejects invalid optional URL", () => {
    const result = validateContactInput({
      name: "Alex",
      email: "alex@example.com",
      reason: "General question",
      message: "Hello there",
      pageUrl: "ftp://bad",
    });
    assert.equal(result.ok, false);
  });

  it("rejects honeypot spam", () => {
    const result = validateContactInput({
      name: "Alex",
      email: "alex@example.com",
      reason: "General question",
      message: "Hello there",
      website: "http://spam.example",
    });
    assert.equal(result.ok, false);
    if (!result.ok) assert.equal(result.code, "SPAM");
  });

  it("accepts valid payload", () => {
    const result = validateContactInput({
      name: "Alex Rivera",
      email: "alex@example.com",
      reason: "Correction or factual update",
      message: "The trolley note on the parking page needs a recheck.",
      businessName: "",
      pageUrl: "https://www.smokyinsider.com/smokies-parking-trolley-guide",
    });
    assert.equal(result.ok, true);
  });

  it("rejects oversized message", () => {
    const result = validateContactInput({
      name: "Alex",
      email: "alex@example.com",
      reason: "General question",
      message: "x".repeat(5001),
    });
    assert.equal(result.ok, false);
  });
});

describe("getContactConfig", () => {
  it("reports not configured when env is empty", () => {
    const prev = {
      RESEND_API_KEY: process.env.RESEND_API_KEY,
      CONTACT_EMAIL: process.env.CONTACT_EMAIL,
      EMAIL_FROM: process.env.EMAIL_FROM,
    };
    delete process.env.RESEND_API_KEY;
    delete process.env.CONTACT_EMAIL;
    delete process.env.EMAIL_FROM;

    const config = getContactConfig();
    assert.equal(config.configured, false);

    process.env.RESEND_API_KEY = prev.RESEND_API_KEY;
    process.env.CONTACT_EMAIL = prev.CONTACT_EMAIL;
    process.env.EMAIL_FROM = prev.EMAIL_FROM;
  });
});

describe("manual email fallback", () => {
  it("keeps visible text and mailto fields equivalent, including special characters", () => {
    const subject = "Inquiry: café / cabin?";
    const body = "Name: Alex\nMessage: A & B + 100%\nhttps://example.test/?a=1&b=2";
    const draft = createEmailDraft(subject, body);
    const url = new URL(draft.href);
    assert.equal(url.pathname, CONTACT_EMAIL);
    assert.equal(url.searchParams.get("subject"), subject);
    assert.equal(url.searchParams.get("body"), body);
    assert.equal(draft.text, "Subject: " + subject + "\n\n" + body);
  });

  it("preserves the verified listing request, including authority and optional photo credit", () => {
    const result = createListingContact({
      name: "Test Representative", email: "sample@example.test", businessName: "Example Café",
      category: "Restaurant or food business", town: "Townsend", website: "https://example.test",
      role: "Representante", description: "Actividades para visitantes", photoCredit: "Photo: Sample",
      permission: true, hpWebsite: "",
    });
    assert.equal(result.ok, true);
    if (!result.ok) return;
    const draft = listingEmailDraft(result.payload);
    for (const value of ["Test Representative", "sample@example.test", "Example Café", "Townsend", "Representante", "Actividades para visitantes", "Photo: Sample", "Requester confirmed authority"]) {
      assert.ok(draft.text.includes(value));
      assert.ok(decodeURIComponent(draft.href).includes(value));
    }
  });
});
