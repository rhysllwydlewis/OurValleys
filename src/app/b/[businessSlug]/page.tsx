import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { cache } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import { BusinessPageView } from "@/components/business-activity";
import {
  BusinessCategoryFeatureSections,
  BusinessLifecycleBanner,
  BusinessSiteTools,
  buildOperationSectionRenderers,
} from "@/components/business-operations-sections";
import { BusinessReviews } from "@/components/business-reviews";
import { BusinessUpdatesSection } from "@/components/business-updates";
import { RelatedBusinesses } from "@/components/related-businesses";
import { JsonLd } from "@/components/json-ld";
import { GeneratedBusinessWebsite } from "@/components/generated-business-website";
import { ShareControl } from "@/components/share-control";
import { SavedBusinessControl } from "@/components/saved-business-control";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getAuth } from "@/lib/auth";
import { LOCALE_DETAILS } from "@/lib/i18n/config";
import { getTranslator } from "@/lib/i18n/server";
import { areReviewsEnabled } from "@/lib/reviews-flag";
import { getSiteUrl } from "@/lib/site";
import {
  buildBreadcrumbJsonLd,
  buildBusinessJsonLd,
  buildFaqJsonLd,
} from "@/lib/structured-data";
import { isPublicDemoEmail } from "@/lib/public-demo-policy";
import { getBusinessAppearance } from "@/modules/businesses/appearance-repository";
import {
  faqPairs,
  publicExtraSections,
} from "@/modules/businesses/extra-sections-model";
import { localiseContactLabels } from "@/modules/businesses/contact-labels";
import { listBusinessMedia } from "@/modules/businesses/media";
import { listActiveCategories } from "@/modules/reference-data/categories";
import { listBusinessUpdates } from "@/modules/businesses/public-updates";
import { updateLimits } from "@/modules/businesses/updates-model";
import { getPublicOpeningSchedule } from "@/modules/businesses/public-opening-schedule";
import {
  getPublishedBusinessBySlug,
  listRelatedBusinesses,
} from "@/modules/businesses/public";
import {
  getPublicBusinessOperations,
  resolvePublishedBusinessRedirect,
} from "@/modules/businesses/public-operations";
import {
  getBusinessRatingSummary,
  getOwnReviewForBusiness,
  listPublishedReviewsForBusiness,
} from "@/modules/businesses/reviews";
import { getPublicDetailsFreshness } from "@/modules/businesses/lifecycle-automation";
import { listPublicVerificationChecks } from "@/modules/businesses/verification";
import { projectPublishedBusinessSite } from "@/modules/businesses/site-projection";
import { readCampaignSource } from "@/modules/businesses/traffic-source";
import {
  applyEventWelshOverlay,
  applyMenuWelshOverlay,
  applyOfferWelshOverlay,
  applyWelshOverlay,
} from "@/modules/businesses/translation-model";
import { readPublicWelshContent } from "@/modules/businesses/translations";

type BusinessPageParams = Promise<{ businessSlug: string }>;

export const dynamic = "force-dynamic";

// Shared by the metadata and the page so a Welsh request reads the Welsh text once.
const readWelshOnce = cache(readPublicWelshContent);

export async function generateMetadata({
  params,
}: {
  params: BusinessPageParams;
}): Promise<Metadata> {
  const { businessSlug } = await params;
  const [result, { locale, t }] = await Promise.all([
    getPublishedBusinessBySlug(businessSlug),
    getTranslator(),
  ]);

  if (result.state !== "ready") {
    return {
      title: t("site.page.metaUnavailable"),
      robots: { index: false, follow: false },
    };
  }

  const [media, welshContent] = await Promise.all([
    listBusinessMedia(result.business.id),
    locale === "cy" ? readWelshOnce(result.business.id) : null,
  ]);
  const summary = welshContent?.translation.summary ?? result.business.summary;
  return {
    title: result.business.tradingName,
    description: summary,
    alternates: {
      canonical: result.business.site.platformPath,
      // Feed autodiscovery: readers and browsers can offer to subscribe.
      types: {
        "application/atom+xml": [
          {
            url: `/b/${result.business.slug}/updates/feed.xml`,
            title: `Updates from ${result.business.tradingName}`,
          },
          {
            url: `/b/${result.business.slug}/offers/feed.xml`,
            title: `Offers from ${result.business.tradingName}`,
          },
          {
            url: `/b/${result.business.slug}/events/feed.xml`,
            title: `Events from ${result.business.tradingName}`,
          },
        ],
        "text/calendar": [
          {
            url: `/b/${result.business.slug}/events/feed.ics`,
            title: `${result.business.tradingName} events`,
          },
        ],
      },
    },
    robots: result.business.isDemo
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: result.business.tradingName,
      description: summary,
      type: "website",
      url: result.business.site.platformPath,
      // Without a cover photo the business still gets its own branded
      // preview instead of the site-wide image.
      images: media.hero
        ? [{ url: media.hero.url, alt: media.hero.altText }]
        : [
            {
              url: `/b/${result.business.slug}/share-image`,
              width: 1200,
              height: 630,
              alt: result.business.tradingName,
            },
          ],
    },
    twitter: {
      card: "summary_large_image",
      title: result.business.tradingName,
      description: summary,
      images: [media.hero?.url ?? `/b/${result.business.slug}/share-image`],
    },
  };
}

export default async function BusinessPage({
  params,
  searchParams,
}: {
  params: BusinessPageParams;
  searchParams: Promise<{ source?: string | string[] }>;
}) {
  const { businessSlug } = await params;
  const [result, { locale, t }] = await Promise.all([
    getPublishedBusinessBySlug(businessSlug),
    getTranslator(),
  ]);
  const lang = LOCALE_DETAILS[locale].htmlLang;

  if (result.state === "missing") {
    const redirectSlug = await resolvePublishedBusinessRedirect(businessSlug);
    if (redirectSlug) permanentRedirect(`/b/${redirectSlug}`);
    notFound();
  }

  if (result.state === "unavailable") {
    return (
      <>
        <SiteHeader />
        <main className="business-site-shell" lang={lang}>
          <section className="state-panel">
            <p className="eyebrow">{t("site.page.problemEyebrow")}</p>
            <h1>{t("site.page.problemTitle")}</h1>
            <p>{t("site.page.problemBody")}</p>
            <Link className="button primary" href="/businesses">
              {t("site.page.browse")}
            </Link>
          </section>
        </main>
        <SiteFooter />
      </>
    );
  }

  const { business } = result;
  const session = await getAuth()
    .api.getSession({ headers: await headers() })
    .catch(() => null);
  const viewerState: "anonymous" | "eligible" | "forbidden" = !session
    ? "anonymous"
    : isPublicDemoEmail(session.user.email)
      ? "forbidden"
      : "eligible";

  const reviewsEnabled = areReviewsEnabled();
  const [
    appearance,
    media,
    operations,
    ratingSummary,
    reviewsResult,
    ownReview,
    relatedBusinesses,
    verificationChecks,
    detailsFreshness,
    openingSchedule,
    latestUpdates,
  ] = await Promise.all([
    getBusinessAppearance(business.id),
    listBusinessMedia(business.id),
    getPublicBusinessOperations(business.id),
    reviewsEnabled
      ? getBusinessRatingSummary(business.id)
      : Promise.resolve({ average: null, count: 0 }),
    reviewsEnabled
      ? listPublishedReviewsForBusiness(business.id)
      : Promise.resolve({ state: "ready" as const, reviews: [] }),
    reviewsEnabled && viewerState === "eligible" && session
      ? getOwnReviewForBusiness(session.user.id, business.id)
      : Promise.resolve(null),
    listRelatedBusinesses(business),
    business.verificationStatus === "verified"
      ? listPublicVerificationChecks(business.id)
      : Promise.resolve([]),
    getPublicDetailsFreshness(business.id),
    getPublicOpeningSchedule(business.id),
    listBusinessUpdates({
      businessId: business.id,
      locale,
      limit: updateLimits.siteLatest,
    }),
  ]);
  const reviewDateFormatter = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeZone: "Europe/London",
  });
  const reviews =
    reviewsResult.state === "ready"
      ? reviewsResult.reviews.map((review) => ({
          id: review.id,
          rating: review.rating,
          body: review.body,
          reviewerName: review.reviewerName,
          dateLabel: reviewDateFormatter.format(review.createdAt),
          ownerResponseBody: review.ownerResponseBody,
        }))
      : [];
  const englishProjection = projectPublishedBusinessSite(business);
  // A Welsh reader sees the owner's Welsh text where there is some; the rest
  // stays English and is tagged as such.
  const welshContent =
    locale === "cy" ? await readWelshOnce(business.id) : null;
  const overlaid = welshContent
    ? applyWelshOverlay(
        {
          summary: englishProjection.summary,
          description: business.description,
          services: englishProjection.services,
        },
        welshContent.translation,
        welshContent.serviceIdsByName,
      )
    : null;
  const projection = overlaid
    ? {
        ...englishProjection,
        summary: overlaid.value.summary,
        services: overlaid.value.services,
      }
    : englishProjection;
  const dateLabelFormatter = new Intl.DateTimeFormat(lang, {
    dateStyle: "long",
    timeZone: "Europe/London",
  });
  const updatedLabel = dateLabelFormatter.format(business.updatedAt);
  const confirmedLabel = detailsFreshness.confirmedAt
    ? dateLabelFormatter.format(detailsFreshness.confirmedAt)
    : null;
  const contacts = localiseContactLabels(operations.contacts, locale, t);
  const primaryContact =
    contacts.find((contact) => contact.isPrimary) ?? contacts[0];
  // Only Welsh needs the stored category label; the projection carries English.
  const categoryLabel =
    locale === "cy"
      ? (await listActiveCategories()).find(
          (option) => option.slug === business.category.slug,
        )?.welshLabel || undefined
      : undefined;
  const primaryAction = primaryContact
    ? {
        label: primaryContact.label,
        href: primaryContact.formKind
          ? `/b/${business.slug}/contact?kind=${primaryContact.formKind}`
          : primaryContact.href!,
      }
    : null;
  const operationSections = buildOperationSectionRenderers({
    businessId: business.id,
    businessSlug: business.slug,
    businessName: business.tradingName,
    operations: welshContent
      ? {
          ...operations,
          contacts,
          offers: applyOfferWelshOverlay(
            operations.offers,
            welshContent.translation,
          ),
          events: applyEventWelshOverlay(
            operations.events,
            welshContent.translation,
          ),
          menu: applyMenuWelshOverlay(
            operations.menu,
            welshContent.translation,
          ),
        }
      : { ...operations, contacts },
    attributes: business.attributes,
    locale,
    t,
    sectionCopy: appearance.sectionCopy,
  });
  const additionalSections = [
    ...(latestUpdates.updates.length > 0
      ? [{ id: "updates", label: t("upd.site.nav") }]
      : []),
    ...publicExtraSections(operations.categorySections).map((section) => ({
      id: `feature-${section.id}`,
      label: section.title,
    })),
    ...(reviewsEnabled ? [{ id: "reviews", label: "Reviews" }] : []),
  ];
  const campaign = readCampaignSource((await searchParams).source);

  return (
    <GeneratedBusinessWebsite
      projection={projection}
      description={overlaid ? overlaid.value.description : business.description}
      welsh={overlaid?.welsh ?? null}
      category={business.category}
      categoryLabel={categoryLabel}
      placeName={business.place.name}
      appearance={appearance}
      galleryHref={`/b/${business.slug}/gallery`}
      followSlug={business.slug}
      media={media}
      isDemo={business.isDemo}
      verificationStatus={business.verificationStatus}
      verificationChecks={verificationChecks}
      updatedLabel={updatedLabel}
      confirmedLabel={confirmedLabel}
      detailsStale={detailsFreshness.stale}
      reportHref={`/report/${business.id}`}
      primaryActionOverride={primaryAction}
      additionalSections={additionalSections}
      operationSections={operationSections}
      openingSchedule={
        operations.lifecycleState === "active" ? openingSchedule : null
      }
      notice={
        <>
          <nav
            className="business-breadcrumb"
            aria-label={t("formsCommon.breadcrumb")}
          >
            <ol className="business-breadcrumb-list">
              <li>
                <Link href="/">{t("breadcrumb.home")}</Link>
              </li>
              <li>
                <Link href="/places">{t("breadcrumb.places")}</Link>
              </li>
              <li>
                <Link href={`/places/${business.place.slug}`}>
                  {business.place.name}
                </Link>
              </li>
              <li aria-current="page">{business.tradingName}</li>
            </ol>
          </nav>
          <BusinessLifecycleBanner
            businessName={business.tradingName}
            operations={operations}
          />
        </>
      }
      additionalContent={
        <>
          <JsonLd data={buildBusinessJsonLd(business, getSiteUrl().origin)} />
          <JsonLd
            data={buildFaqJsonLd(faqPairs(operations.categorySections), {
              demo: business.isDemo,
            })}
          />
          <JsonLd
            data={buildBreadcrumbJsonLd(
              [
                { name: t("breadcrumb.home"), path: "/" },
                { name: t("breadcrumb.places"), path: "/places" },
                {
                  name: business.place.name,
                  path: `/places/${business.place.slug}`,
                },
                { name: business.tradingName, path: `/b/${business.slug}` },
              ],
              getSiteUrl().origin,
              { demo: business.isDemo },
            )}
          />
          <BusinessPageView
            businessId={business.id}
            source={campaign ?? "direct"}
          />
          {campaign === "qr" || campaign === "print" ? (
            <BusinessPageView
              businessId={business.id}
              source={campaign}
              eventType="qr_visit"
            />
          ) : null}
          <BusinessUpdatesSection
            updates={latestUpdates.updates}
            total={latestUpdates.total}
            slug={business.slug}
            locale={locale}
            t={t}
          />
          <BusinessCategoryFeatureSections
            operations={operations}
            businessSlug={business.slug}
          />
          {reviewsEnabled ? (
            <BusinessReviews
              businessId={business.id}
              reviews={reviews}
              ratingAverage={ratingSummary.average}
              ratingCount={ratingSummary.count}
              viewerState={viewerState}
              ownReview={ownReview}
              loginHref={`/login?next=${encodeURIComponent(`/b/${business.slug}#reviews`)}`}
            />
          ) : null}
          <BusinessSiteTools>
            <ShareControl
              title={business.tradingName}
              url={new URL(`/b/${business.slug}`, getSiteUrl()).toString()}
              label={t("site.tools.share")}
              welshLabel={t("share.inWelsh")}
              messages={{
                shared: t("share.shared"),
                copied: t("share.copied"),
                cancelled: "",
                unavailable: t("share.unavailable"),
              }}
            />
            <SavedBusinessControl
              businessId={business.id}
              returnTo={`/b/${business.slug}`}
              compact
            />
          </BusinessSiteTools>
          <RelatedBusinesses
            categoryName={categoryLabel ?? business.category.name}
            businesses={relatedBusinesses}
          />
        </>
      }
    />
  );
}
