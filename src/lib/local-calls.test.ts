import assert from "node:assert/strict";
import test from "node:test";
import { getLocalSelection, localCallCards, localCallHref, localCallId, localCalls, localTowns } from "../data/local-calls";
import { visitorOutings } from "../data/visitor-outings";
import { fieldGuideForLanguage, homeForLanguage, languageLink, languageOfPath, visitorLanguages } from "./visitor-language";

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

test("language links preserve an outing without altering English-only routes", () => {
  assert.equal(languageOfPath("/pt-br"), "pt-br");
  assert.equal(languageOfPath("/today"), null);
  assert.equal(languageLink("es", "/de", "?town=pigeon-forge&weather=rain", "#local-picks"), "/es?town=pigeon-forge&weather=rain#local-picks");
  assert.equal(languageLink("en", "/es", "?town=townsend", "#local-picks"), "/?town=townsend#local-picks");
  assert.equal(languageLink("de", "/today", "?unrelated=1", "#road"), "/de");
});

test("all translated outings have complete copy and can be shared in their selected language", () => {
  for (const { id } of visitorLanguages) {
    if (id === "en") continue;
    for (const { id: town } of localTowns) {
      for (const weather of ["outside", "rain"] as const) {
        const strings = visitorOutings[id][town][weather];
        assert.equal(strings.length, 8);
        assert.ok(strings.every((item) => item.trim().length > 0));
        const url = new URL(localCallHref(town, weather, homeForLanguage(id)), "https://www.smokyinsider.com");
        assert.equal(languageOfPath(url.pathname), id);
        assert.deepEqual(getLocalSelection(url.search), { town, weather });
      }
    }
  }
});

test("all five field guides keep the guide route and selected town when changing languages", () => {
  for (const { id } of visitorLanguages) {
    for (const { id: other } of visitorLanguages) {
      const from = fieldGuideForLanguage(id);
      assert.equal(languageOfPath(from), id);
      assert.equal(languageLink(other, from, "?visit=today", "#townsend"), fieldGuideForLanguage(other) + "?visit=today#townsend");
    }
  }
  assert.equal(languageOfPath("/fr/unknown"), null);
});
