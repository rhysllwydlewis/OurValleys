import { describe, expect, it } from "vitest";
import { translatorFor } from "@/lib/i18n/translate";
import { localiseContactLabels } from "./contact-labels";
import type { PublicContactAction } from "./contacts-and-enquiries";

const contact = (label: string): PublicContactAction => ({
  id: label,
  type: "enquiry",
  label,
  href: null,
  formKind: "enquiry",
  isPrimary: true,
});

describe("localiseContactLabels", () => {
  const contacts = [contact("Send an enquiry"), contact("Ask Siân")];

  it("translates stock labels for Welsh readers and keeps the owner's own", () => {
    expect(
      localiseContactLabels(contacts, "cy", translatorFor("cy")).map(
        (item) => item.label,
      ),
    ).toEqual(["Anfon ymholiad", "Ask Siân"]);
  });

  it("leaves English untouched", () => {
    expect(localiseContactLabels(contacts, "en", translatorFor("en"))).toBe(
      contacts,
    );
  });
});
