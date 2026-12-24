import test from "node:test";
import assert from "node:assert/strict";
import { eventCalendars, upcomingVisitorEvents, visitorEvents } from "./visitor-events";
import { languageLink, languageOfPath } from "../lib/visitor-language";

test("winter visitor picks have bilingual copy, unique IDs and direct first-party HTTPS sources", () => {
  assert.equal(new Set(visitorEvents.map(e => e.id)).size, visitorEvents.length);
  for (const event of visitorEvents) {
    assert.ok(event.title.en && event.title.es && event.body.en && event.body.es);
    assert.ok(Number.isFinite(Date.parse(event.end)));
    assert.equal(new URL(event.href).protocol, "https:");
  }
  assert.equal(eventCalendars.length, 4);
});

test("New Year's Eve picks expire in Eastern time, winter light guides expire on their own dates", () => {
  assert.equal(upcomingVisitorEvents(new Date("2026-12-24T00:00:00-05:00")).length, 5);
  assert.equal(upcomingVisitorEvents(new Date("2026-12-31T13:00:00-05:00")).length, 4);
  assert.equal(upcomingVisitorEvents(new Date("2027-01-01T00:30:00-05:00")).length, 4);
  assert.deepEqual(upcomingVisitorEvents(new Date("2027-01-01T01:00:00-05:00")).map(e => e.id), ["pigeon-winterfest", "sevierville-winterfest"]);
  assert.deepEqual(upcomingVisitorEvents(new Date("2027-02-01T00:00:00-05:00")).map(e => e.id), ["sevierville-winterfest"]);
  assert.equal(upcomingVisitorEvents(new Date("2027-02-16T00:00:00-05:00")).length, 0);
});

test("English and Spanish switch retains the event route, and legacy languages go to their existing homepage", () => {
  assert.equal(languageOfPath("/events/"), "en");
  assert.equal(languageOfPath("/es/events"), "es");
  assert.equal(languageLink("es", "/events/", "", "#next"), "/es/events#next");
  assert.equal(languageLink("en", "/es/events", "", ""), "/events");
  assert.equal(languageLink("de", "/es/events", "", "#next"), "/de");
});
