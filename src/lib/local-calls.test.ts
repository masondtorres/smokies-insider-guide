import { visitSources } from "../data/place-visits";
import assert from "node:assert/strict";
import test from "node:test";
import { getLocalSelection, localCallCards, localCallHref, localCallId, localCalls, localTowns, parkingDirections } from "../data/local-calls";
import { visitorOutings } from "../data/visitor-outings";
import { fieldGuideForLanguage, homeForLanguage, languageLink, languageOfPath, placeVisitAlternates, placeVisitPath, placeVisitSlugs, visitorLanguages } from "./visitor-language";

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
        const strings: readonly string[] = visitorOutings[id][town][weather];
        assert.equal(strings.length, 8);
        assert.ok(strings.every((item) => item.trim().length > 0));
        const url: URL = new URL(localCallHref(town, weather, homeForLanguage(id)), "https://www.smokyinsider.com");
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

test("every visitor page has a distinct canonical and reciprocal same-place language links", () => {
  for (const slug of placeVisitSlugs) {
    const alternates = placeVisitAlternates(slug);
    assert.equal(new Set(Object.values(alternates)).size, 5);
    assert.equal(alternates["x-default"], placeVisitPath("en", slug));
    for (const { id, tag } of visitorLanguages) {
      const path = placeVisitPath(id, slug);
      assert.equal(alternates[tag], path);
      assert.equal(languageOfPath(path), id);
      for (const { id: other } of visitorLanguages) {
        assert.equal(languageLink(other, path, "?from=guide", "#top"), placeVisitPath(other, slug) + "?from=guide#top");
      }
    }
  }
  assert.equal(languageOfPath("/fr/places/untranslated"), null);
});


test("only the six outings with a verified parking destination offer driving directions", () => {
  const actual: Record<string, string> = {};
  for (const { id } of localTowns) {
    for (const weather of ["outside", "rain"] as const) {
      const address = localCalls[id][weather].park.parkingAddress;
      if (!address) continue;
      const url = new URL(parkingDirections(address));
      assert.equal(url.origin + url.pathname, "https://www.google.com/maps/dir/");
      assert.equal(url.searchParams.get("api"), "1");
      assert.equal(url.searchParams.get("travelmode"), "driving");
      assert.equal(url.searchParams.has("origin"), false);
      actual[localCallId(id, weather)] = url.searchParams.get("destination") ?? "";
    }
  }
  assert.deepEqual(actual, {
    "local-call-gatlinburg-outside": "161 Greystone Heights Road, Gatlinburg, TN 37738",
    "local-call-gatlinburg-rain": "161 Greystone Heights Road, Gatlinburg, TN 37738",
    "local-call-pigeon-forge-outside": "186 Old Mill Avenue, Pigeon Forge, TN 37863",
    "local-call-pigeon-forge-rain": "100 Music Road, Pigeon Forge, TN 37863",
    "local-call-sevierville-rain": "135 Air Museum Way, Sevierville, TN 37862",
    "local-call-townsend-rain": "123 Cromwell Drive, Townsend, TN 37882",
  });
});

test("Dancing Bear has a Townsend address and separate booking destinations in every language", () => {
  const venue = visitSources["dancing-bear-lodge"];
  assert.equal(venue.street, "7140 E. Lamar Alexander Pkwy");
  assert.match(venue.primary, /dining\/reservations/);
  assert.match(venue.secondary, /lodging\/bookings/);
  for (const { id } of visitorLanguages) {
    assert.ok(venue.copy[id].every((value) => value.trim().length > 0));
    assert.match(venue.copy[id][0], /Townsend/);
    assert.doesNotMatch(venue.copy[id].join(" "), /Gatlinburg/);
  }
});
