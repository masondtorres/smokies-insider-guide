import assert from "node:assert/strict";
import test from "node:test";
import { blogAlternates, blogPageOfPath, blogPages, blogPath } from "./blog-routes";
import { languageLink, languageOfPath } from "./visitor-language";

test("all four blog paths have exact recognized locales and reciprocal alternates", () => {
  const paths = new Set<string>();
  for (const page of blogPages) {
    assert.deepEqual(blogAlternates(page), { en: blogPath("en", page), es: blogPath("es", page), "x-default": blogPath("en", page) });
    for (const locale of ["en", "es"] as const) {
      const path = blogPath(locale, page);
      paths.add(path);
      assert.deepEqual(blogPageOfPath(path), { locale, page });
      assert.deepEqual(blogPageOfPath(path + "/"), { locale, page });
      assert.equal(languageOfPath(path), locale);
      const other = locale === "en" ? "es" : "en";
      assert.equal(languageLink(other, path, "?ref=post", "#hidden-gem-sources"), blogPath(other, page) + "?ref=post#hidden-gem-sources");
      assert.equal(languageLink("fr", path, "?ref=post", "#hidden-gem-sources"), "/fr");
    }
  }
  assert.equal(paths.size, 4);
});

test("untranslated and unknown blog paths are not mistaken for available pages", () => {
  for (const path of ["/fr/blog", "/en/blog", "/es/blog/unknown", "/blog/metcalf-bottoms/extra", "/blogging"]) assert.equal(blogPageOfPath(path), null);
});

test("existing home, field guide, current conditions, events, and place switches are unchanged", () => {
  assert.equal(languageLink("es", "/", "", ""), "/es");
  assert.equal(languageLink("en", "/es/field-guide", "", "#map"), "/field-guide#map");
  assert.equal(languageLink("es", "/today", "", ""), "/es/today");
  assert.equal(languageLink("en", "/es/events", "", ""), "/events");
  assert.equal(languageLink("es", "/places/anakeesta", "", ""), "/es/places/anakeesta");
});
