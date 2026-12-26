import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { translatorFor } from "@/lib/i18n/translate";
import { PlaceOptions } from "./place-options";

const t = translatorFor("en");

const place = (slug: string, coverageStatus: string) => ({
  id: slug,
  slug,
  name: slug,
  coverageStatus,
});

function render(places: ReturnType<typeof place>[]) {
  return renderToStaticMarkup(createElement(PlaceOptions, { places, t }));
}

describe("PlaceOptions", () => {
  it("labels current and planned coverage, keeping the order given", () => {
    expect(
      render([
        place("porth", "seeding"),
        place("treorchy", "active"),
        place("aberfan", "planned"),
      ]),
    ).toBe(
      '<optgroup label="Current coverage"><option value="porth">porth</option><option value="treorchy">treorchy</option></optgroup>' +
        '<optgroup label="Planned coverage"><option value="aberfan">aberfan</option></optgroup>',
    );
  });

  it("stays a flat list when there is only one kind of place", () => {
    expect(render([place("porth", "seeding")])).toBe(
      '<option value="porth">porth</option>',
    );
    expect(render([place("aberfan", "planned")])).toBe(
      '<option value="aberfan">aberfan</option>',
    );
    expect(render([])).toBe("");
  });
});

describe("PlaceOptions for business forms", () => {
  it("can submit the place id instead of the slug", () => {
    const chosen = { ...place("porth", "seeding"), id: "place-1" };
    expect(
      renderToStaticMarkup(
        createElement(PlaceOptions, { places: [chosen], t, valueKey: "id" }),
      ),
    ).toBe('<option value="place-1">porth</option>');
  });
});
