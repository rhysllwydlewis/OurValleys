import type { Route } from "next";
import Link from "next/link";
import { Fragment } from "react";
import type { ElementType, ReactNode } from "react";
import {
  BusinessSiteFooter,
  BusinessSiteHeader,
  type BusinessSiteSection,
} from "@/components/business-site-chrome";
import {
  resolveCategoryVariant,
  resolveVisibleSections,
  sectionCopyView,
  type BusinessAppearanceConfig,
  type BusinessOperationSectionId,
  type BusinessSectionId,
} from "@/modules/businesses/appearance";
import { BusinessGallery } from "@/components/business-gallery";
import { resolvePhotoText } from "@/modules/businesses/media-text";
import {
  galleryLabels,
  galleryLayoutKey,
  galleryViews,
} from "@/components/business-gallery-view";
import { galleryPreview } from "@/modules/businesses/gallery-model";
import { MobileActionBar } from "@/components/business-site-shell";
import { businessSiteTheme } from "@/components/business-site-theme";
import { LOCALE_DETAILS } from "@/lib/i18n/config";
import { getTranslator } from "@/lib/i18n/server";
import { sectionLabel, weekdayLabel } from "@/lib/i18n/business-copy";
import type { OperationSectionRenderers } from "@/components/business-operations-sections";
import type { BusinessMediaCollection } from "@/modules/businesses/media";
import { LiveHoursList, OpenStatusChip } from "@/components/live-opening-hours";
import type { OpeningSchedule } from "@/modules/businesses/opening-status";
import type { BusinessSiteProjection } from "@/modules/businesses/site-projection";
import type { WelshFlags } from "@/modules/businesses/translation-model";
import type { PublicVerificationCheck } from "@/modules/businesses/verification";
import { framingStyle } from "@/modules/businesses/photo-studio-model";
import styles from "./generated-business-website.module.css";

export type GeneratedBusinessWebsiteProps = {
  projection: BusinessSiteProjection;
  description: string | null;
  category: { name: string; slug: string };
  /** The category's name in the visitor's language, where one is stored. */
  categoryLabel?: string;
  placeName: string | null;
  appearance: BusinessAppearanceConfig;
  media: BusinessMediaCollection;
  isDemo?: boolean;
  verificationStatus?: "verified" | "unverified";
  verificationChecks?: PublicVerificationCheck[];
  updatedLabel?: string | null;
  confirmedLabel?: string | null;
  detailsStale?: boolean;
  reportHref?: string | null;
  embedded?: boolean;
  primaryActionOverride?: { href: string; label: string } | null;
  additionalSections?: BusinessSiteSection[];
  additionalContent?: ReactNode;
  /**
   * Content for the operation-driven sections (contact, offers, events, menu,
   * accessibility). A section with no renderer has nothing to show and is left
   * out of both the page and its navigation.
   */
  operationSections?: OperationSectionRenderers;
  /** Notices that must show above everything else, such as a closure. */
  notice?: ReactNode;
  /**
   * Which fields of `projection` and `description` are the owner's Welsh text
   * rather than their English, so each is tagged with the language it is in.
   */
  welsh?: WelshFlags | null;
  /**
   * Structured hours for the live "open now" status. Left out for drafts and
   * for a business that is closed or paused, which show the plain list.
   */
  openingSchedule?: OpeningSchedule | null;
  /**
   * The published business's `/gallery` page. When set and the business has
   * more photos than the section previews, a "See all" link leads there.
   */
  galleryHref?: string | null;
  /** The published business's slug; links the footer to its `/follow` page. */
  followSlug?: string | null;
};

function joinClasses(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export async function GeneratedBusinessWebsite({
  projection,
  description,
  category,
  categoryLabel,
  placeName,
  appearance,
  media,
  isDemo = false,
  verificationStatus = "unverified",
  verificationChecks = [],
  updatedLabel = null,
  confirmedLabel = null,
  detailsStale = false,
  reportHref = null,
  embedded = false,
  primaryActionOverride = null,
  additionalSections = [],
  additionalContent = null,
  operationSections = {},
  notice = null,
  welsh = null,
  openingSchedule = null,
  galleryHref = null,
  followSlug = null,
}: GeneratedBusinessWebsiteProps) {
  const renderedAt = new Date().toISOString();
  const { locale, t } = await getTranslator();
  // Text the business typed is data, not translated wording: while the page
  // is Welsh it is marked as the English it is written in.
  const authoredLang = locale === "cy" ? "en-GB" : undefined;
  const heroText = media.hero
    ? resolvePhotoText(media.hero, locale)
    : { alt: "", altLang: "en-GB" as const };
  // ...unless the owner wrote that field in Welsh, which is then the page's own language.
  const langOf = (isWelsh: boolean | undefined) =>
    isWelsh ? "cy-GB" : authoredLang;
  const categoryVariant = resolveCategoryVariant(category.name, category.slug);
  const categoryCopy = {
    eyebrow: t(`site.cat.${categoryVariant}.eyebrow`),
    placeholder: t(`site.cat.${categoryVariant}.placeholder`),
  };
  const configuredSections = resolveVisibleSections(appearance);
  const visibleSections = configuredSections.filter((section) => {
    switch (section.id) {
      case "contact":
      case "offers":
      case "events":
      case "menu":
      case "accessibility":
        return Boolean(operationSections[section.id]);
      default:
        return embedded || hasProfileContent(section.id);
    }
  });
  function hasProfileContent(
    id: "about" | "services" | "gallery" | "location" | "hours",
  ) {
    switch (id) {
      case "about":
        return Boolean(description?.trim() || projection.summary?.trim());
      case "services":
        return projection.services.length > 0;
      case "gallery":
        return media.gallery.length > 0;
      case "location":
        return Boolean(projection.locationDisplay);
      case "hours":
        return (
          projection.openingHours.length > 0 ||
          projection.openingExceptions.length > 0
        );
    }
  }
  // In a preview (embedded) every profile section is drawn, with a
  // placeholder where it has nothing yet; the mark lets the designer tell the
  // owner which ones visitors will not see. The public page never has it,
  // because there an empty section is not drawn at all.
  const emptyMark = (
    id: "about" | "services" | "gallery" | "location" | "hours",
  ) => (hasProfileContent(id) ? undefined : true);
  const primaryAction =
    primaryActionOverride ??
    (projection.publicEmail
      ? { href: `mailto:${projection.publicEmail}`, label: t("site.emailUs") }
      : projection.publicPhone
        ? { href: `tel:${projection.publicPhone}`, label: t("site.callUs") }
        : null);
  const theme = businessSiteTheme(appearance);
  const ContentTag: ElementType = embedded ? "div" : "main";

  const renderOperationSection = (
    id: BusinessOperationSectionId,
    layout: string,
  ): ReactNode => {
    const render = operationSections[id];
    return render ? <Fragment key={id}>{render(layout)}</Fragment> : null;
  };

  const renderSection = (
    section: (typeof visibleSections)[number],
  ): ReactNode => {
    const copy = sectionCopyView(appearance.sectionCopy, section.id, locale);
    switch (section.id satisfies BusinessSectionId) {
      case "about":
        return (
          <section
            className={joinClasses(
              styles.section,
              section.layout === "stacked"
                ? styles.aboutStacked
                : styles.aboutSplit,
            )}
            id="about"
            key="about"
            data-empty={emptyMark("about")}
          >
            <div>
              <p className={styles.eyebrow}>{t("site.about.eyebrow")}</p>
              <h2 lang={copy.heading?.lang}>
                {copy.heading?.text ??
                  t("site.about.title", { business: projection.tradingName })}
              </h2>
              {copy.intro ? (
                <p className={styles.sectionLead} lang={copy.intro.lang}>
                  {copy.intro.text}
                </p>
              ) : null}
            </div>
            <p
              className={styles.bodyCopy}
              lang={
                description
                  ? langOf(welsh?.description)
                  : projection.summary
                    ? langOf(welsh?.summary)
                    : undefined
              }
            >
              {description ?? projection.summary ?? t("site.about.empty")}
            </p>
          </section>
        );

      case "services":
        return (
          <section
            className={styles.section}
            id="services"
            key="services"
            data-empty={emptyMark("services")}
          >
            <div className={styles.sectionHeading}>
              <div>
                <p className={styles.eyebrow}>{t("site.services.eyebrow")}</p>
                <h2 lang={copy.heading?.lang}>
                  {copy.heading?.text ?? t("site.services.title")}
                </h2>
              </div>
              <p className={styles.sectionLead} lang={copy.intro?.lang}>
                {copy.intro?.text ?? t("site.services.lead")}
              </p>
            </div>
            {projection.services.length > 0 ? (
              <div
                className={
                  section.layout === "list"
                    ? styles.servicesList
                    : styles.servicesCards
                }
              >
                {projection.services.map((service, index) => (
                  <article
                    className={styles.serviceCard}
                    key={`${service.name}-${index}`}
                  >
                    <span className={styles.serviceNumber} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 lang={langOf(welsh?.serviceNames[index])}>
                      {service.name}
                    </h3>
                    <p
                      lang={
                        service.description
                          ? langOf(welsh?.serviceDescriptions[index])
                          : undefined
                      }
                    >
                      {service.description ?? t("site.services.noDescription")}
                    </p>
                    <strong
                      lang={service.priceDisplay ? authoredLang : undefined}
                    >
                      {service.priceDisplay ?? t("site.services.noPrice")}
                    </strong>
                  </article>
                ))}
              </div>
            ) : (
              <p className={styles.emptyState}>{t("site.services.empty")}</p>
            )}
          </section>
        );

      case "gallery":
        return (
          <section
            className={styles.section}
            id="gallery"
            key="gallery"
            data-empty={emptyMark("gallery")}
          >
            <div className={styles.sectionHeading}>
              <div>
                <p className={styles.eyebrow}>{t("site.gallery.eyebrow")}</p>
                <h2 lang={copy.heading?.lang}>
                  {copy.heading?.text ?? t("site.gallery.title")}
                </h2>
              </div>
              {copy.intro ? (
                <p className={styles.sectionLead} lang={copy.intro.lang}>
                  {copy.intro.text}
                </p>
              ) : null}
            </div>
            {media.gallery.length > 0 ? (
              <>
                <BusinessGallery
                  photos={galleryViews(
                    galleryPreview(media.gallery).shown,
                    media.gallery.length,
                    t,
                    locale,
                  )}
                  layout={galleryLayoutKey(section.layout)}
                  labels={galleryLabels(t)}
                />
                {galleryHref && !embedded ? (
                  <p className={styles.galleryMore}>
                    <Link href={galleryHref as Route}>
                      {media.gallery.length >
                      galleryPreview(media.gallery).shown.length
                        ? t("site.gallery.seeAll", {
                            count: media.gallery.length,
                          })
                        : t("site.gallery.openPage")}
                    </Link>
                  </p>
                ) : null}
              </>
            ) : (
              <p className={styles.emptyState}>{t("site.gallery.empty")}</p>
            )}
          </section>
        );

      case "location":
        return (
          <section
            className={joinClasses(
              styles.section,
              section.layout === "statement"
                ? styles.locationStatement
                : styles.locationPanel,
            )}
            id="location"
            key="location"
            data-empty={emptyMark("location")}
          >
            <div className={styles.detailPanel}>
              <p className={styles.eyebrow} lang={copy.heading?.lang}>
                {copy.heading?.text ?? t("site.location.eyebrow")}
              </p>
              <h2 lang={projection.locationDisplay ? authoredLang : undefined}>
                {projection.locationDisplay ?? t("site.location.fallback")}
              </h2>
              <p lang={copy.intro?.lang}>
                {copy.intro?.text ?? t("site.location.note")}
              </p>
            </div>
            {section.layout === "panel" ? (
              <div className={styles.detailPanel}>
                <p className={styles.eyebrow}>
                  {t("site.location.contactEyebrow")}
                </p>
                <h2>{t("site.location.contactTitle")}</h2>
                <p>
                  {t("site.location.contactBody", {
                    business: projection.tradingName,
                  })}
                </p>
                {primaryAction ? (
                  <a className={styles.primaryAction} href={primaryAction.href}>
                    {primaryAction.label}
                  </a>
                ) : null}
              </div>
            ) : null}
          </section>
        );

      case "hours":
        return (
          <section
            className={joinClasses(
              styles.section,
              section.layout === "compact"
                ? styles.hoursCompact
                : styles.hoursList,
            )}
            id="hours"
            key="hours"
            data-empty={emptyMark("hours")}
          >
            <div>
              <p className={styles.eyebrow}>{t("site.hours.eyebrow")}</p>
              <h2 lang={copy.heading?.lang}>
                {copy.heading?.text ?? t("site.hours.title")}
              </h2>
              {copy.intro ? (
                <p className={styles.sectionLead} lang={copy.intro.lang}>
                  {copy.intro.text}
                </p>
              ) : null}
            </div>
            {projection.openingHours.length > 0 ||
            projection.openingExceptions.length > 0 ? (
              <div>
                {openingSchedule && projection.openingHours.length > 0 ? (
                  <LiveHoursList
                    schedule={openingSchedule}
                    initialNow={renderedAt}
                  />
                ) : projection.openingHours.length > 0 ? (
                  <dl>
                    {projection.openingHours.map((hour) => (
                      <div key={hour.day}>
                        <dt>{weekdayLabel(t, hour.day.toLowerCase())}</dt>
                        <dd>
                          {hour.display === "Closed"
                            ? t("site.hours.closed")
                            : hour.display}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                {projection.openingExceptions.length > 0 ? (
                  <div className={styles.hoursNotice}>
                    <h3>{t("site.hours.changes")}</h3>
                    <dl lang={authoredLang}>
                      {projection.openingExceptions.map((exception) => (
                        <div key={exception.date}>
                          <dt>
                            <time dateTime={exception.date}>
                              {exception.label}
                            </time>
                          </dt>
                          <dd>
                            {exception.display}
                            {exception.note ? ` (${exception.note})` : ""}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ) : null}
              </div>
            ) : (
              <p className={styles.emptyState}>{t("site.hours.empty")}</p>
            )}
          </section>
        );

      case "contact":
      case "offers":
      case "events":
      case "menu":
      case "accessibility":
        return renderOperationSection(
          section.id as BusinessOperationSectionId,
          section.layout,
        );
    }
  };

  return (
    <div
      className={joinClasses(
        styles.site,
        embedded && styles.embedded,
        !embedded && styles.withActionBar,
      )}
      {...theme.attributes}
      data-category={categoryVariant}
      style={theme.style}
      lang={LOCALE_DETAILS[locale].htmlLang}
    >
      <BusinessSiteHeader
        tradingName={projection.tradingName}
        logo={media.logo}
        sections={[
          ...visibleSections.map(({ id }) => ({
            id,
            label: sectionLabel(t, id),
          })),
          ...additionalSections,
        ]}
        primaryAction={primaryAction}
      />

      <ContentTag className={styles.content} id="business-content">
        {notice}

        {isDemo ? (
          <div className={styles.demoBanner} role="note">
            <strong>{t("site.demo.title")}</strong>
            <span>{t("site.demo.body")}</span>
          </div>
        ) : null}

        <section className={styles.hero} aria-labelledby="business-title">
          <div className={styles.heroCopy}>
            <div className={styles.tagRow}>
              <span
                className={styles.tag}
                lang={categoryLabel ? undefined : authoredLang}
              >
                {categoryLabel ?? category.name}
              </span>
              {placeName ? (
                <span className={joinClasses(styles.tag, styles.tagQuiet)}>
                  {placeName}
                </span>
              ) : null}
            </div>
            <p className={styles.eyebrow}>{categoryCopy.eyebrow}</p>
            <h1
              className={styles.title}
              id="business-title"
              lang={authoredLang}
            >
              {projection.tradingName}
            </h1>
            {projection.welshName &&
            projection.welshName !== projection.tradingName ? (
              <p className={styles.welshName} lang="cy">
                {projection.welshName}
              </p>
            ) : null}
            <p
              className={styles.lead}
              lang={projection.summary ? langOf(welsh?.summary) : undefined}
            >
              {projection.summary ?? t("site.lead.empty")}
            </p>
            {openingSchedule &&
            visibleSections.some((section) => section.id === "hours") ? (
              <OpenStatusChip
                schedule={openingSchedule}
                initialNow={renderedAt}
              />
            ) : null}
            <div className={styles.actions}>
              {projection.publicEmail ? (
                <a
                  className={styles.primaryAction}
                  href={`mailto:${projection.publicEmail}`}
                >
                  {t("site.emailThis")}
                </a>
              ) : null}
              {projection.publicPhone ? (
                <a
                  className={styles.secondaryAction}
                  href={`tel:${projection.publicPhone}`}
                >
                  {t("site.callThis")}
                </a>
              ) : null}
            </div>
            <p className={styles.trustNote}>
              {verificationStatus === "verified"
                ? verificationChecks.length > 0
                  ? t("site.trust.checks")
                  : t("site.trust.verified")
                : t("site.trust.unverified")}
            </p>
          </div>
          <div className={styles.heroMedia}>
            {media.hero ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className={styles.heroImage}
                src={media.hero.url}
                alt={heroText.alt}
                lang={heroText.alt ? heroText.altLang : undefined}
                style={framingStyle(media.hero)}
              />
            ) : (
              <div className={styles.heroPlaceholder} aria-hidden="true">
                <span className={styles.placeholderMark}>
                  {projection.tradingName.slice(0, 1).toUpperCase()}
                </span>
                <p>{categoryCopy.placeholder}</p>
              </div>
            )}
          </div>
        </section>

        {visibleSections.map(renderSection)}

        {additionalContent}

        {updatedLabel || confirmedLabel || detailsStale || reportHref ? (
          <section
            className={styles.disclosure}
            aria-label={t("site.info.label")}
          >
            <div>
              <p className={styles.eyebrow}>{t("site.info.eyebrow")}</p>
              <h2>{t("site.info.title")}</h2>
            </div>
            <dl className={styles.compactFacts}>
              {updatedLabel ? (
                <div>
                  <dt>{t("site.info.updated")}</dt>
                  <dd>{updatedLabel}</dd>
                </div>
              ) : null}
              {detailsStale ? (
                <div>
                  <dt>{t("site.info.confirmation")}</dt>
                  <dd>{t("site.info.stale")}</dd>
                </div>
              ) : confirmedLabel ? (
                <div>
                  <dt>{t("site.info.confirmed")}</dt>
                  <dd>{confirmedLabel}</dd>
                </div>
              ) : null}
              <div>
                <dt>{t("site.info.hostedBy")}</dt>
                <dd>OurValleys</dd>
              </div>
              <div>
                <dt>{t("site.info.verification")}</dt>
                <dd>
                  {verificationStatus !== "verified"
                    ? t("site.info.notVerified")
                    : verificationChecks.length > 0
                      ? t("site.info.checksOnly")
                      : t("site.info.verifiedAvailable")}
                </dd>
              </div>
            </dl>
            {verificationStatus === "verified" &&
            verificationChecks.length > 0 ? (
              <div className={styles.verificationChecks}>
                <h3>{t("site.info.checkedTitle")}</h3>
                <ul>
                  {verificationChecks.map((check) => (
                    <li key={check.checkType}>
                      {check.label}, {check.checkedLabel}
                    </li>
                  ))}
                </ul>
                <p>{t("site.info.checkedNote")}</p>
              </div>
            ) : null}
            {reportHref ? (
              <a className={styles.reportLink} href={reportHref}>
                {t("site.info.report")}
                <span aria-hidden="true"> →</span>
              </a>
            ) : null}
          </section>
        ) : null}
      </ContentTag>

      <BusinessSiteFooter
        tradingName={projection.tradingName}
        businessSlug={embedded ? undefined : (followSlug ?? undefined)}
      />

      {!embedded ? (
        <MobileActionBar
          phoneHref={
            projection.publicPhone ? `tel:${projection.publicPhone}` : null
          }
          primaryAction={primaryAction}
          title={projection.tradingName}
        />
      ) : null}
    </div>
  );
}
