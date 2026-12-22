import test from "node:test";
import assert from "node:assert/strict";
import { anakeestaHolidayHours, holidayHoursActive, holidayHoursSource } from "./place-visits";

test("holiday hours expire at midnight in Gatlinburg after New Year's Day", () => {
  assert.equal(holidayHoursActive(new Date("2027-01-02T04:59:59Z")), true);
  assert.equal(holidayHoursActive(new Date("2027-01-02T05:00:00Z")), false);
});

test("all five language versions include the same five holiday dates and an official calendar", () => {
  assert.deepEqual(Object.keys(anakeestaHolidayHours), ["en", "es", "de", "pt-br", "fr"]);
  for (const copy of Object.values(anakeestaHolidayHours)) {
    assert.equal(copy.rows.length, 5);
    assert.ok(copy.note && copy.calendar && copy.faq);
  }
  assert.equal(holidayHoursSource, "https://anakeesta.com/events/month/2026-12/");
});
