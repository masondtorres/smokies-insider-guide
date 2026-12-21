import assert from "node:assert/strict";
import test from "node:test";
import { createNewsletterContact, getNewsletterConfig, signupEmail } from "./newsletter";

const segment = "479e3145-dd38-476b-932c-529ceb705947";
const config = { segment, apiKey: "test-only" };

test("does not enable capture without a dedicated key and valid segment", () => {
  assert.equal(getNewsletterConfig({ NODE_ENV: "test" }), null);
  assert.equal(getNewsletterConfig({ NODE_ENV: "test", SI_NEWSLETTER_RESEND_API_KEY: "test-only", SI_NEWSLETTER_SEGMENT_ID: "x" }), null);
  assert.deepEqual(getNewsletterConfig({ NODE_ENV: "test", SI_NEWSLETTER_RESEND_API_KEY: "test-only", SI_NEWSLETTER_SEGMENT_ID: segment }), config);
});

test("requires consent, a valid address and an empty spam field", () => {
  assert.equal(signupEmail({ email: " M@example.com ", consent: true }), "m@example.com");
  assert.equal(signupEmail({ email: "m@example.com" }), null);
  assert.equal(signupEmail({ email: "m@example.com", consent: true, website: "spam" }), null);
  assert.equal(signupEmail({ email: "not an email", consent: true }), null);
});

test("confirms the contact ID and does not override unsubscribe status", async () => {
  const success: typeof fetch = async (url, options) => {
    assert.equal(url, "https://api.resend.com/contacts");
    assert.deepEqual(JSON.parse(String(options?.body)), { email: "m@example.com", segments: [{ id: segment }] });
    return Response.json({ id: "saved" }, { status: 201 });
  };
  assert.equal(await createNewsletterContact("m@example.com", config, success), true);
  assert.equal(await createNewsletterContact("m@example.com", config, async () => Response.json({}, { status: 409 })), false);
  assert.equal(await createNewsletterContact("m@example.com", config, async () => Response.json({})), false);
});
