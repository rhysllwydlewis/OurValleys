/**
 * A category's name in the visitor's language: the stored Welsh label for
 * Welsh visitors, and the canonical English name otherwise or where no Welsh
 * label is stored.
 */
export function categoryDisplayName(
  category: { name: string; welshLabel: string | null },
  locale: string,
): string {
  return (locale === "cy" && category.welshLabel) || category.name;
}
