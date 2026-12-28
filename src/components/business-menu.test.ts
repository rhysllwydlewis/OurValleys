import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import type { Translator } from "@/lib/i18n/translate";
import { BusinessMenu } from "./business-menu";

const t = ((key: string) => key) as unknown as Translator;

function menu(featured: boolean[]) {
  return renderToStaticMarkup(
    createElement(BusinessMenu, {
      t,
      groups: [
        {
          id: "group-one",
          name: "Mains",
          description: null,
          status: "published",
          items: featured.map((isFeatured, index) => ({
            id: `item-${index}`,
            name: `Dish ${index}`,
            description: null,
            priceDisplay: null,
            dietaryLabels: [],
            available: true,
            featured: isFeatured,
          })),
        },
      ],
    }),
  );
}

describe("BusinessMenu favourites strip", () => {
  it("picks favourites out of a longer menu", () => {
    expect(menu([true, false])).toContain("data-menu-favourites");
  });

  it("is left out when it would repeat the whole menu", () => {
    expect(menu([true])).not.toContain("data-menu-favourites");
    expect(menu([true, true])).not.toContain("data-menu-favourites");
  });
});
