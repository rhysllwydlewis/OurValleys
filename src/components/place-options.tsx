import type { Translator } from "@/lib/i18n/translate";

type PlaceChoice = {
  id: string;
  slug: string;
  name: string;
  coverageStatus: string;
};

/**
 * The `<option>`s of a place filter or picker. `listActivePlaces` puts the places
 * we cover now ahead of the planned council areas, each run alphabetical, so
 * the two are labelled: without that the list reads as mis-sorted. A list that
 * is all one kind stays flat.
 */
export function PlaceOptions({
  places,
  t,
  valueKey = "slug",
}: {
  places: ReadonlyArray<PlaceChoice>;
  t: Translator;
  /** Filters put the slug in the URL; business forms store the id. */
  valueKey?: "slug" | "id";
}) {
  const option = (place: PlaceChoice) => (
    <option key={place.id} value={place[valueKey]}>
      {place.name}
    </option>
  );
  const current = places.filter((place) => place.coverageStatus !== "planned");
  const planned = places.filter((place) => place.coverageStatus === "planned");
  if (current.length === 0 || planned.length === 0) {
    return <>{places.map(option)}</>;
  }
  return (
    <>
      <optgroup label={t("place.group.current")}>
        {current.map(option)}
      </optgroup>
      <optgroup label={t("place.coverage.planned")}>
        {planned.map(option)}
      </optgroup>
    </>
  );
}
