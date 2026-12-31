import { describe, expect, it } from "vitest";
import { selectCategories } from "./category-directory-model";
import { categoryDisplayName } from "./category-name";

const entry = (name: string, welshLabel: string | null) => ({
  slug: name,
  name,
  welshLabel,
  description: "",
  businesses: 0,
});

describe("categoryDisplayName", () => {
  it("uses the Welsh label for Welsh visitors only", () => {
    const takeaways = entry("Takeaways", "Bwyd i fynd");
    expect(categoryDisplayName(takeaways, "cy")).toBe("Bwyd i fynd");
    expect(categoryDisplayName(takeaways, "en")).toBe("Takeaways");
  });

  it("falls back to the English name when there is no Welsh label", () => {
    expect(categoryDisplayName(entry("Takeaways", null), "cy")).toBe(
      "Takeaways",
    );
  });

  it("sorts A to Z by the name on screen", () => {
    const entries = [
      entry("Electrical", "Trydanol"),
      entry("Takeaways", "Bwyd i fynd"),
    ];
    const filters = { q: "", listed: false, sort: "az" as const };
    const names = (locale: string) =>
      selectCategories(entries, filters, locale).map((item) => item.name);
    expect(names("en")).toEqual(["Electrical", "Takeaways"]);
    expect(names("cy")).toEqual(["Takeaways", "Electrical"]);
  });
});
