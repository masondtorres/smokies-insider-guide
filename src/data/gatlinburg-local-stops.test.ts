import test from "node:test";
import assert from "node:assert/strict";
import { craftStops, parkStops, craftMap, craftPlan, craftMembers, trolleyOverview, trolleyPolicies, cityParks, localStopDirections } from "./gatlinburg-local-stops";

test("craft and park choices use unique names, real source links, and localized descriptions", () => {
  const all = [...craftStops, ...parkStops];
  assert.equal(craftStops.length, 4);
  assert.equal(parkStops.length, 3);
  assert.equal(new Set(all.map(stop => stop.name)).size, all.length);
  for (const stop of all) {
    assert.ok(stop.location.en && stop.location.es && stop.reason.en && stop.reason.es);
    const source = new URL(stop.source);
    assert.equal(source.protocol, "https:");
    assert.ok(["greatsmokyartsandcrafts.com", "www.gatlinburgtn.gov", "www.gatlinburg.com"].includes(source.hostname));
    const directions = new URL(localStopDirections(stop.destination));
    assert.equal(directions.searchParams.get("destination"), stop.destination);
    assert.ok(!directions.searchParams.has("origin"));
    assert.ok(stop.destination.includes("Gatlinburg, TN"));
  }
});

test("member listings and corrected Glades Road addresses match verified local labels", () => {
  assert.ok(craftStops.find(stop => stop.name === "Ogle Broom Shop")?.destination.includes("670 Glades Rd"));
  assert.ok(craftStops.find(stop => stop.name === "Ownby’s Woodcrafts")?.destination.includes("704 Glades Rd"));
  assert.ok(craftStops.find(stop => stop.name === "Glades Soda Fountain")?.destination.includes("601 Glades Rd #20"));
  for (const href of [craftMap, craftPlan, craftMembers, trolleyOverview, trolleyPolicies, cityParks]) assert.equal(new URL(href).protocol, "https:");
});
