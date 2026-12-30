/**
 * Strings for the owner Share kit (`/dashboard/business/[id]/share`) and the
 * printable sheets it opens. The caption and sheet strings are also read in
 * the language the owner picks for the message or sheet, which may differ from
 * their own. Spread into the main catalogues. Welsh is first-draft and needs
 * review by a fluent Welsh speaker before launch.
 */
export const shareKitEn = {
  "hub.tab.share": "Share",
  "hub.manage.share.title": "Share kit",
  "hub.manage.share.body":
    "Links, QR codes, posters and pictures to tell people about your page.",

  "share.metaTitle": "Share kit",
  "share.back": "Back to your dashboard",
  "share.eyebrow": "Tell people you are here",
  "share.title": "Share kit",
  "share.lead":
    "Links, a QR code, printable sheets and pictures that point people to your page. Each way of sharing is labelled, so you can see which one brings visitors.",
  "share.demo":
    "This is a public demonstration account, so the share kit can be looked at here but not used.",
  "share.pageUnavailable":
    "Your page could not be checked just now. Try again soon.",
  "share.notLive.title": "Publish your page first",
  "share.notLive.body":
    "Links and QR codes only work once your page is live. Until then they would lead visitors to a page that is not there.",
  "share.notLive.cta": "Go to your dashboard",

  "share.links.title": "Links to share",
  "share.links.lead":
    "Copy a link for the place you will use it. Visitors never see the label; it only tells you where they came from.",
  "share.link.plain.name": "Plain link",
  "share.link.plain.hint":
    "The ordinary address of your page. Visits are counted as direct.",
  "share.channel.whatsapp.name": "WhatsApp and messages",
  "share.channel.whatsapp.hint": "For chats, groups and text messages.",
  "share.channel.facebook.name": "Facebook",
  "share.channel.facebook.hint": "For your page, groups and posts.",
  "share.channel.instagram.name": "Instagram",
  "share.channel.instagram.hint":
    "For the link in your profile. Instagram posts cannot hold a link.",
  "share.channel.email.name": "Email",
  "share.channel.email.hint": "For newsletters and your email signature.",
  "share.channel.print.name": "Print",
  "share.channel.print.hint":
    "The address behind the codes on the printable sheets below.",
  "share.link.label": "Link for {channel}",
  "share.copy": "Copy link",
  "share.copyNamed": "Copy the {channel} link",
  "share.link.copied": "Copied",
  "share.copyFailed": "Could not copy. Select the link and copy it by hand.",
  "share.message.label": "Message to go with it",
  "share.message.copy": "Copy message",
  "share.message.copied": "Message copied",
  "share.message.language": "Message language",
  "share.lang.en": "English",
  "share.lang.cy": "Welsh",
  "share.open.whatsapp": "Open in WhatsApp",
  "share.open.facebook": "Open Facebook sharing",
  "share.open.email": "Start an email",
  "share.open.hint":
    "This opens the app with your message filled in. Nothing is sent until you press send there.",

  "share.caption.plain": "Find {business} in {place} on OurValleys.",
  "share.caption.whatsapp": "Find {business} in {place} on OurValleys:",
  "share.caption.facebook":
    "We are on OurValleys, the local guide to businesses across the valleys. Find {business} in {place}.",
  "share.caption.instagram":
    "Find {business} in {place} on OurValleys. Link in our profile.",
  "share.caption.email":
    "You can find {business} in {place} on OurValleys, with our opening hours, news and ways to get in touch.",
  "share.caption.print": "Find {business} in {place} on OurValleys.",
  "share.subject": "{business} on OurValleys",

  "share.print.title": "Printable sheets",
  "share.print.lead":
    "Each sheet has a QR code that opens your page. Choose English or Welsh, open the sheet and use your browser's print command.",
  "share.print.language": "Sheet language",
  "share.print.poster.name": "A4 poster",
  "share.print.poster.body": "For a notice board, a wall or a shop counter.",
  "share.print.window.name": "A5 window sticker sheet",
  "share.print.window.body": "For a door or window. Print on sticker paper.",
  "share.print.table.name": "Table card",
  "share.print.table.body":
    "Two cards to an A4 sheet for tables and counters. Cut along the dashed line.",
  "share.print.cards.name": "Business cards",
  "share.print.cards.body": "Eight to an A4 sheet. Cut along the faint lines.",
  "share.print.open": "Open {sheet}",
  "share.print.opensNew": "opens in a new tab",

  "share.image.title": "Share pictures",
  "share.image.lead":
    "A picture with your name, place and colour. Download one for a post or story. It also appears as the preview when your link is shared and you have no cover photo.",
  "share.image.wide": "Wide post",
  "share.image.square": "Square post",
  "share.image.story": "Story",
  "share.image.download": "Download {shape}",
  "share.image.alt": "Preview of the {shape} picture for {business}",

  "share.qr.title": "Your QR code",
  "share.qr.lead": "Opens your page and counts as a QR visit in your results.",
  "share.qr.tooLong":
    "Your page address is too long to fit in a QR code. Share the links above instead, or shorten your business name.",
  "share.qr.alt": "QR code linking to {business} on OurValleys",
  "share.qr.download": "Download the QR code (SVG)",

  "share.results.title": "What sharing has brought",
  "share.results.lead":
    "Visits to your page in the last 30 days, by the way you shared it. Counts are a guide: anyone holding a link can open it more than once.",
  "share.results.demo":
    "Results are switched off for the public demo accounts. Sign in with your own account to see your figures.",
  "share.results.denied":
    "Your role does not include results. Ask the owner if you need to see them.",
  "share.results.unavailable":
    "Results could not be loaded just now. Try again soon.",
  "share.results.empty":
    "Nothing yet. Visits appear here once someone opens a link or scans a code from this kit.",
  "share.results.summary":
    "{shared} of {total} visits in the last 30 days came through your share kit.",
  "share.results.best": "Your best channel so far: {channel}.",
  "share.results.table": "Visits by sharing channel, last 30 days",
  "share.results.channel": "Channel",
  "share.results.visits": "Visits",
  "share.results.insights": "See all your results",

  "share.sheet.back": "Back to the share kit",
  "share.sheet.print": "Print this sheet",
  "share.sheet.hint":
    "Use the actual size setting in your print window, and turn headers and footers off.",
  "share.sheet.scan": "Scan to visit our page",
  "share.sheet.find": "Find us on OurValleys",
  "share.sheet.search": "Search for {business}",
  "share.sheet.local": "The local guide to businesses across the valleys",
  "share.sheet.qrAlt": "QR code linking to {business} on OurValleys",
  "share.sheet.metaTitle": "{sheet}: {business}",

  "insights.source.print": "Printed posters, cards and stickers",
  "insights.source.whatsapp": "Your WhatsApp and message links",
  "insights.source.facebook": "Your Facebook link",
  "insights.source.instagram": "Your Instagram link",
  "insights.source.email": "Your email link",
};

export const shareKitCy: Record<keyof typeof shareKitEn, string> = {
  "hub.tab.share": "Rhannu",
  "hub.manage.share.title": "Pecyn rhannu",
  "hub.manage.share.body":
    "Dolenni, codau QR, posteri a lluniau i ddweud wrth bobl am eich tudalen.",

  "share.metaTitle": "Pecyn rhannu",
  "share.back": "Yn ôl i’ch dangosfwrdd",
  "share.eyebrow": "Dywedwch wrth bobl eich bod yma",
  "share.title": "Pecyn rhannu",
  "share.lead":
    "Dolenni, cod QR, taflenni argraffadwy a lluniau sy’n anfon pobl i’ch tudalen. Mae pob ffordd o rannu wedi’i labelu, felly gallwch weld pa un sy’n dod ag ymwelwyr.",
  "share.demo":
    "Cyfrif arddangos cyhoeddus yw hwn, felly gellir edrych ar y pecyn rhannu yma ond nid ei ddefnyddio.",
  "share.pageUnavailable":
    "Nid oedd modd gwirio eich tudalen ar hyn o bryd. Rhowch gynnig arall arni cyn bo hir.",
  "share.notLive.title": "Cyhoeddwch eich tudalen yn gyntaf",
  "share.notLive.body":
    "Dim ond pan fydd eich tudalen yn fyw y bydd dolenni a chodau QR yn gweithio. Tan hynny byddent yn arwain ymwelwyr at dudalen nad yw yno.",
  "share.notLive.cta": "Ewch i’ch dangosfwrdd",

  "share.links.title": "Dolenni i’w rhannu",
  "share.links.lead":
    "Copïwch ddolen ar gyfer y lle y byddwch yn ei defnyddio. Ni fydd ymwelwyr byth yn gweld y label; mae ond yn dweud wrthych o ble y daethant.",
  "share.link.plain.name": "Dolen blaen",
  "share.link.plain.hint":
    "Cyfeiriad arferol eich tudalen. Cyfrifir ymweliadau fel rhai uniongyrchol.",
  "share.channel.whatsapp.name": "WhatsApp a negeseuon",
  "share.channel.whatsapp.hint":
    "Ar gyfer sgyrsiau, grwpiau a negeseuon testun.",
  "share.channel.facebook.name": "Facebook",
  "share.channel.facebook.hint": "Ar gyfer eich tudalen, grwpiau a negeseuon.",
  "share.channel.instagram.name": "Instagram",
  "share.channel.instagram.hint":
    "Ar gyfer y ddolen yn eich proffil. Ni all postiadau Instagram gynnwys dolen.",
  "share.channel.email.name": "E-bost",
  "share.channel.email.hint": "Ar gyfer cylchlythyrau a’ch llofnod e-bost.",
  "share.channel.print.name": "Argraffu",
  "share.channel.print.hint":
    "Y cyfeiriad y tu ôl i’r codau ar y taflenni argraffadwy isod.",
  "share.link.label": "Dolen ar gyfer {channel}",
  "share.copy": "Copïo’r ddolen",
  "share.copyNamed": "Copïo’r ddolen ar gyfer {channel}",
  "share.link.copied": "Wedi copïo",
  "share.copyFailed":
    "Nid oedd modd copïo. Dewiswch y ddolen a’i chopïo â llaw.",
  "share.message.label": "Neges i fynd gyda hi",
  "share.message.copy": "Copïo’r neges",
  "share.message.copied": "Wedi copïo’r neges",
  "share.message.language": "Iaith y neges",
  "share.lang.en": "Saesneg",
  "share.lang.cy": "Cymraeg",
  "share.open.whatsapp": "Agor yn WhatsApp",
  "share.open.facebook": "Agor rhannu Facebook",
  "share.open.email": "Dechrau e-bost",
  "share.open.hint":
    "Mae hyn yn agor yr ap gyda’ch neges wedi’i llenwi. Ni anfonir dim nes i chi wasgu anfon yno.",

  "share.caption.plain": "Dewch o hyd i {business} yn {place} ar OurValleys.",
  "share.caption.whatsapp":
    "Dewch o hyd i {business} yn {place} ar OurValleys:",
  "share.caption.facebook":
    "Rydym ar OurValleys, y canllaw lleol i fusnesau ar draws y cymoedd. Dewch o hyd i {business} yn {place}.",
  "share.caption.instagram":
    "Dewch o hyd i {business} yn {place} ar OurValleys. Dolen yn ein proffil.",
  "share.caption.email":
    "Gallwch ddod o hyd i {business} yn {place} ar OurValleys, gyda’n horiau agor, ein newyddion a ffyrdd o gysylltu.",
  "share.caption.print": "Dewch o hyd i {business} yn {place} ar OurValleys.",
  "share.subject": "{business} ar OurValleys",

  "share.print.title": "Taflenni argraffadwy",
  "share.print.lead":
    "Mae gan bob taflen god QR sy’n agor eich tudalen. Dewiswch Gymraeg neu Saesneg, agorwch y daflen a defnyddiwch orchymyn argraffu eich porwr.",
  "share.print.language": "Iaith y daflen",
  "share.print.poster.name": "Poster A4",
  "share.print.poster.body": "Ar gyfer hysbysfwrdd, wal neu gownter siop.",
  "share.print.window.name": "Taflen sticer ffenest A5",
  "share.print.window.body":
    "Ar gyfer drws neu ffenest. Argraffwch ar bapur sticer.",
  "share.print.table.name": "Cerdyn bwrdd",
  "share.print.table.body":
    "Dau gerdyn ar daflen A4 ar gyfer byrddau a chowntereri. Torrwch ar hyd y llinell doredig.",
  "share.print.cards.name": "Cardiau busnes",
  "share.print.cards.body":
    "Wyth ar daflen A4. Torrwch ar hyd y llinellau gwan.",
  "share.print.open": "Agor {sheet}",
  "share.print.opensNew": "yn agor mewn tab newydd",

  "share.image.title": "Lluniau rhannu",
  "share.image.lead":
    "Llun gyda’ch enw, eich lle a’ch lliw. Lawrlwythwch un ar gyfer postiad neu stori. Mae hefyd yn ymddangos fel y rhagolwg pan rennir eich dolen ac nad oes gennych lun clawr.",
  "share.image.wide": "Postiad llydan",
  "share.image.square": "Postiad sgwâr",
  "share.image.story": "Stori",
  "share.image.download": "Lawrlwytho: {shape}",
  "share.image.alt": "Rhagolwg o’r llun {shape} ar gyfer {business}",

  "share.qr.title": "Eich cod QR",
  "share.qr.lead":
    "Yn agor eich tudalen ac yn cyfrif fel ymweliad QR yn eich canlyniadau.",
  "share.qr.tooLong":
    "Mae cyfeiriad eich tudalen yn rhy hir i ffitio mewn cod QR. Rhannwch y dolenni uchod yn lle hynny, neu byrhewch enw eich busnes.",
  "share.qr.alt": "Cod QR yn cysylltu â {business} ar OurValleys",
  "share.qr.download": "Lawrlwytho’r cod QR (SVG)",

  "share.results.title": "Canlyniadau rhannu",
  "share.results.lead":
    "Ymweliadau â’ch tudalen yn ystod y 30 diwrnod diwethaf, yn ôl y ffordd y rhannwyd hi. Mae’r niferoedd yn ganllaw: gall unrhyw un sydd â dolen ei hagor fwy nag unwaith.",
  "share.results.demo":
    "Mae’r canlyniadau wedi’u diffodd ar gyfer y cyfrifon arddangos cyhoeddus. Mewngofnodwch â’ch cyfrif eich hun i weld eich ffigurau.",
  "share.results.denied":
    "Nid yw canlyniadau’n rhan o’ch rôl. Gofynnwch i’r perchennog os oes angen i chi eu gweld.",
  "share.results.unavailable":
    "Nid oedd modd llwytho’r canlyniadau ar hyn o bryd. Rhowch gynnig arall arni cyn bo hir.",
  "share.results.empty":
    "Dim eto. Mae ymweliadau’n ymddangos yma unwaith y bydd rhywun yn agor dolen neu’n sganio cod o’r pecyn hwn.",
  "share.results.summary":
    "Daeth {shared} o {total} ymweliad yn ystod y 30 diwrnod diwethaf drwy eich pecyn rhannu.",
  "share.results.best": "Eich sianel orau hyd yma: {channel}.",
  "share.results.table": "Ymweliadau yn ôl sianel rannu, y 30 diwrnod diwethaf",
  "share.results.channel": "Sianel",
  "share.results.visits": "Ymweliadau",
  "share.results.insights": "Gweld eich holl ganlyniadau",

  "share.sheet.back": "Yn ôl i’r pecyn rhannu",
  "share.sheet.print": "Argraffu’r daflen hon",
  "share.sheet.hint":
    "Defnyddiwch y gosodiad maint gwirioneddol yn eich ffenest argraffu, a diffoddwch benawdau a throedynnau.",
  "share.sheet.scan": "Sganiwch i ymweld â’n tudalen",
  "share.sheet.find": "Dewch o hyd i ni ar OurValleys",
  "share.sheet.search": "Chwiliwch am {business}",
  "share.sheet.local": "Y canllaw lleol i fusnesau ar draws y cymoedd",
  "share.sheet.qrAlt": "Cod QR yn cysylltu â {business} ar OurValleys",
  "share.sheet.metaTitle": "{sheet}: {business}",

  "insights.source.print": "Posteri, cardiau a sticeri printiedig",
  "insights.source.whatsapp": "Eich dolenni WhatsApp a negeseuon",
  "insights.source.facebook": "Eich dolen Facebook",
  "insights.source.instagram": "Eich dolen Instagram",
  "insights.source.email": "Eich dolen e-bost",
};
