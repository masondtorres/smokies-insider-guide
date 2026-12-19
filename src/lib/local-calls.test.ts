import assert from "node:assert/strict";
import test from "node:test";
import { getLocalSelection, localCallCards, localCallId, localCalls, localTowns } from "../data/local-calls";

test("missing or unsupported settings choose Gatlinburg outdoors", () => {
  assert.deepEqual(getLocalSelection(""), { town: "gatlinburg", weather: "outside" });
  assert.deepEqual(getLocalSelection("?town=elsewhere&weather=gusts"), { town: "gatlinburg", weather: "outside" });
});

test("all eight saved outings reopen the exact town and weather choice", () => {
  assert.equal(new Set(localCallCards.map((card) => card.id)).size, 8);
  for (const { id } of localTowns) {
    for (const weather of ["outside", "rain"] as const) {
      const card = localCallCards.find((candidate) => candidate.id === localCallId(id, weather));
      assert.ok(card?.href);
      const url = new URL(card.href, "https://www.smokyinsider.com");
      assert.equal(url.hash, "#local-picks");
      assert.deepEqual(getLocalSelection(url.search), { town: id, weather });
      assert.equal(card.title, localCalls[id][weather].do.title);
    }
  }
});
