import { describe, expect, it } from "vitest";
import { isIndexable } from "./seo";

describe("isIndexable", () => {
  it("lascia passare le pagine pubbliche", () => {
    for (const path of ["/", "/catalogue", "/info/", "/items/abc123"]) {
      expect(isIndexable(path)).toBe(true);
    }
  });

  it("tiene fuori accesso, profilo, richieste e pannello", () => {
    for (const path of ["/signin", "/account", "/requests/1", "/admin", "/h/X", "/items"]) {
      expect(isIndexable(path)).toBe(false);
    }
  });
});
