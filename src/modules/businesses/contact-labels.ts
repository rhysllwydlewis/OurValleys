import type { Locale } from "@/lib/i18n/config";
import { en } from "@/lib/i18n/messages/en";
import type { Translator } from "@/lib/i18n/translator";
import type { PublicContactAction } from "./contacts-and-enquiries";

/**
 * Contact buttons start with a stock English label. A Welsh reader sees the
 * Welsh stock label instead; wording the owner has changed is left alone.
 */
export function localiseContactLabels(
  contacts: PublicContactAction[],
  locale: Locale,
  t: Translator,
): PublicContactAction[] {
  if (locale !== "cy") return contacts;
  return contacts.map((contact) => {
    const key = `ops.contacts.type.${contact.type}` as const;
    return contact.label === en[key] ? { ...contact, label: t(key) } : contact;
  });
}
