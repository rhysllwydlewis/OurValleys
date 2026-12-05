/**
 * Strings for the generated business website (`/b/[slug]`), its contact and QR
 * routes. Only the site's own wording lives here: text the business typed
 * (name, summary, services, offers, menu) is data and is never translated.
 * Kept in its own module and spread into the main catalogues. Welsh is
 * first-draft and needs review by a fluent Welsh speaker before launch.
 */
export const websiteEn = {
  "site.skip": "Skip to main content",
  "site.sectionsNav": "Business page sections",
  "site.openMenu": "Open navigation menu",
  "site.quickActions": "Quick actions",
  "site.share": "Share",
  "site.share.copied": "Link copied to the clipboard",
  "site.share.failed": "Sorry, the link could not be shared",
  "site.mainBegins": "Main business content begins",
  "site.footerNote":
    "Business information supplied and maintained through OurValleys.",
  "site.poweredBefore": "Powered by ",
  "site.findMore": "Find more local businesses",

  "site.cat.hospitality.eyebrow": "A warm local welcome",
  "site.cat.hospitality.placeholder": "A place worth discovering",
  "site.cat.trades.eyebrow": "Trusted local expertise",
  "site.cat.trades.placeholder": "Practical help, clearly presented",
  "site.cat.wellbeing.eyebrow": "Care, confidence and wellbeing",
  "site.cat.wellbeing.placeholder": "A calm introduction to the business",
  "site.cat.retail.eyebrow": "Independent local retail",
  "site.cat.retail.placeholder": "Products and personality from the Valleys",
  "site.cat.professional.eyebrow": "Local professional expertise",
  "site.cat.professional.placeholder": "Clear advice and trusted support",
  "site.cat.community.eyebrow": "Rooted in the community",
  "site.cat.community.placeholder": "A local place to connect",
  "site.cat.general.eyebrow": "Independent local business",
  "site.cat.general.placeholder":
    "Built around the business, not the directory",

  "site.emailUs": "Email us",
  "site.callUs": "Call us",
  "site.emailThis": "Email this business",
  "site.callThis": "Call this business",

  "site.about.eyebrow": "About",
  "site.about.title": "Meet {business}.",
  "site.about.empty":
    "Add an introduction in the business dashboard to tell customers what makes this business useful.",

  "site.services.eyebrow": "What we do",
  "site.services.title": "Services",
  "site.services.lead": "Clear information supplied directly by the business.",
  "site.services.noDescription":
    "Contact the business for more information about this service.",
  "site.services.noPrice": "Contact for details",
  "site.services.empty": "Services have not been added yet.",

  "site.gallery.eyebrow": "Gallery",
  "site.gallery.seeAll": "See all {count} photos",
  "site.gallery.openPage": "Open the photo gallery",
  "site.gallery.open": "Enlarge photo: {label}",
  "site.gallery.dialog": "Photo viewer",
  "site.gallery.close": "Close photo viewer",
  "site.gallery.previous": "Previous photo",
  "site.gallery.next": "Next photo",
  "site.gallery.counter": "Photo {position} of {total}",
  "site.gallery.fallbackLabel": "Photo {position} of {total}",
  "gallery.page.metaTitle": "Photos of {business}",
  "gallery.page.metaDescription":
    "Browse every photo {business} has shared, in a full-screen viewer.",
  "gallery.page.pageTitle": "Photo gallery",
  "gallery.page.countOne": "1 photo",
  "gallery.page.count": "{count} photos",
  "gallery.page.back": "Back to {business}",
  "gallery.page.share": "Share this gallery",
  "gallery.page.hint":
    "Select a photo to enlarge it. In the viewer, use the arrow keys or swipe to move between photos and Escape to close.",
  "site.gallery.title": "A closer look.",
  "site.gallery.empty":
    "Gallery photographs have not been added yet. The website remains complete and readable without them.",

  "site.location.eyebrow": "Where we work",
  "site.location.fallback": "Serving the local area",
  "site.location.note":
    "Only location information selected for public presentation is shown. Private premises details remain private.",
  "site.location.contactEyebrow": "Get in touch",
  "site.location.contactTitle": "Start a conversation.",
  "site.location.contactBody":
    "Contact {business} directly to ask a question or make a booking.",

  "site.hours.eyebrow": "Opening hours",
  "site.hours.title": "When to get in touch.",
  "site.hours.changes": "Changes to our hours",
  "site.hours.empty": "Opening hours have not been supplied yet.",
  "site.hours.closed": "Closed",

  "site.demo.title": "Fictional demonstration business.",
  "site.demo.body":
    "This is test content for the OurValleys build, not a real company or public listing.",
  "site.lead.empty": "Add a concise business summary to introduce the website.",
  "site.trust.checks":
    "Specific checks by OurValleys are listed under Website information.",
  "site.trust.verified": "Selected details have been verified by OurValleys.",
  "site.trust.unverified":
    "Business information is shown as supplied. It has not been independently verified.",

  "site.info.label": "Website information",
  "site.info.eyebrow": "Website information",
  "site.info.title": "Transparent by design.",
  "site.info.updated": "Last updated",
  "site.info.confirmed": "Details confirmed by the owner",
  "site.info.confirmation": "Owner confirmation",
  "site.info.stale": "Not recently confirmed. Check before you travel.",
  "site.info.hostedBy": "Hosted by",
  "site.info.verification": "Verification",
  "site.info.notVerified": "Not independently verified",
  "site.info.checksOnly": "Specific checks only",
  "site.info.verifiedAvailable": "Verified details available",
  "site.info.checkedTitle": "What OurValleys has checked",
  "site.info.checkedNote":
    "Each check covers only the detail named. It is not an endorsement of the business or its work.",
  "site.info.report": "Report incorrect information",

  "site.contact.eyebrow": "Contact",
  "site.contact.title": "Choose how to reach {business}.",
  "site.offers.eyebrow": "Current offers",
  "site.offers.title": "Offers from {business}.",
  "site.offers.ends": "Ends {date}",
  "site.offers.terms": "Terms",
  "site.offers.view": "View offer",
  "site.offers.page": "Offer page and sharing",
  "site.events.eyebrow": "Upcoming",
  "site.events.title": "Events.",
  "site.events.book": "Book or learn more",
  "site.menu.eyebrow": "Menu",
  "site.menu.title": "Browse the menu.",
  "site.menu.open": "Open {name}",
  "site.practical.eyebrow": "Practical details",
  "site.practical.title": "Accessibility and services.",
  "site.practical.note":
    "Self-declared by the business and not independently checked.",

  "site.closed.temporary": "{business} is temporarily closed.",
  "site.closed.reopen": "The business expects to reopen after {date}.",
  "site.closed.updates": "Check the contact options for updates.",
  "site.closed.permanent": "{business} is marked as permanently closed.",
  "site.closed.permanentBody":
    "This limited page remains available to reduce confusion. Please report an error if the business is still trading.",

  "site.tools.prompt": "Like what you see?",
  "site.tools.share": "Share this business",
  "site.tools.save": "Save for later",

  "site.related.eyebrow": "Keep looking",
  "site.related.title": "More {category} nearby.",
  "site.related.demo": "Fictional demo",
  "site.related.view": "View {business}",
  "site.related.note":
    "Organic suggestions from the same category, nearest first. No paid placement.",

  "site.page.metaUnavailable": "Business unavailable",
  "site.page.problemEyebrow": "Temporary problem",
  "site.page.problemTitle": "This business page is temporarily unavailable.",
  "site.page.problemBody":
    "The record has not been removed. Please return to business discovery or try again after the data service has recovered.",
  "site.page.browse": "Browse businesses",
  "site.page.errorEyebrow": "Something went wrong",
  "site.page.errorTitle": "We could not display this business page.",
  "site.page.errorBody": "Retry the request or return to business discovery.",
  "site.page.retry": "Retry",
  "site.page.loadingEyebrow": "Local business website",
  "site.page.loadingTitle": "Loading business information…",
  "site.page.loadingHint": "Loading generated business website",
  "site.page.notFoundEyebrow": "Business not found",
  "site.page.notFoundTitle": "This published business page does not exist.",
  "site.page.notFoundBody":
    "The business may be unpublished or archived, this page may have nothing to show yet, or the address may be incorrect. Draft and private records are never shown here.",
  "site.page.browsePublished": "Browse published businesses",

  "contactPage.metaTitle": "Contact {business}",
  "contactPage.metaDescription": "Send a private enquiry to {business}.",
  "contactPage.metaNotFound": "Business not found",
  "contactPage.back": "← Back to {business}",
  "contactPage.eyebrow": "Private message",
  "contactPage.title": "Contact {business}",
  "contactPage.lead":
    "Your message goes to the protected business inbox. Private contact details are never shown on the public website.",
  "contactPage.replyBasis": "{label}, based on recent enquiries.",
  "contactPage.reply.within a few hours": "Usually replies within a few hours",
  "contactPage.reply.within a day": "Usually replies within a day",
  "contactPage.reply.within a few days": "Usually replies within a few days",

  "enquiry.sentEyebrow": "Message sent",
  "enquiry.sentTitle": "{business} has received your message.",
  "enquiry.sentBody":
    "The business can reply using the contact details you supplied.",
  "enquiry.kind": "What do you need?",
  "enquiry.kind.enquiry": "General enquiry",
  "enquiry.kind.quote": "Request a quote",
  "enquiry.kind.callback": "Request a callback",
  "enquiry.name": "Your name",
  "enquiry.email": "Email address",
  "enquiry.phone": "Telephone number",
  "enquiry.contactHint":
    "Add an email address or telephone number so the business can reply.",
  "enquiry.message": "Message",
  "enquiry.time": "Preferred callback time (optional)",
  "enquiry.honeypot": "Website",
  "enquiry.consent":
    "I agree that OurValleys may send this message and my supplied contact details to {business}. The information is not published publicly.",
  "enquiry.sendCopy":
    "Email me a copy of what I send (only if I add an email above).",
  "enquiry.rateLimited":
    "Too many messages were submitted from this connection. Please wait before trying again.",
  "enquiry.failed":
    "The message could not be sent just now. Your details remain in the form so you can try again.",
  "enquiry.sending": "Sending…",
  "enquiry.submit": "Send message",

  "qr.metaTitle": "QR code for {business}",
  "qr.metaUnavailable": "QR code unavailable",
  "qr.eyebrow": "Stable sharing asset",
  "qr.title": "QR code for {business}",
  "qr.body":
    "Use this code on menus, shop windows, flyers, business cards and social posts. Approved address changes keep old links working through permanent redirects.",
  "qr.alt": "QR code linking to {business} on OurValleys",
  "qr.download": "Download SVG",
  "qr.print": "Print this page",
  "qr.hint":
    "The QR visit count appears in the protected business analytics view.",
} as const satisfies Record<string, string>;

export const websiteCy: Record<keyof typeof websiteEn, string> = {
  "site.skip": "Neidio i’r prif gynnwys",
  "site.sectionsNav": "Adrannau tudalen y busnes",
  "site.openMenu": "Agor y ddewislen llywio",
  "site.quickActions": "Gweithredoedd cyflym",
  "site.share": "Rhannu",
  "site.share.copied": "Copïwyd y ddolen i'r clipfwrdd",
  "site.share.failed": "Mae'n ddrwg gennym, ni ellid rhannu'r ddolen",
  "site.mainBegins": "Mae prif gynnwys y busnes yn dechrau",
  "site.footerNote":
    "Gwybodaeth am y busnes a ddarperir ac a gynhelir drwy OurValleys.",
  "site.poweredBefore": "Wedi’i bweru gan ",
  "site.findMore": "Dod o hyd i fwy o fusnesau lleol",

  "site.cat.hospitality.eyebrow": "Croeso cynnes lleol",
  "site.cat.hospitality.placeholder": "Lle gwerth ei ddarganfod",
  "site.cat.trades.eyebrow": "Arbenigedd lleol dibynadwy",
  "site.cat.trades.placeholder": "Cymorth ymarferol, wedi’i gyflwyno’n glir",
  "site.cat.wellbeing.eyebrow": "Gofal, hyder a lles",
  "site.cat.wellbeing.placeholder": "Cyflwyniad tawel i’r busnes",
  "site.cat.retail.eyebrow": "Manwerthu annibynnol lleol",
  "site.cat.retail.placeholder": "Cynhyrchion a phersonoliaeth o’r Cymoedd",
  "site.cat.professional.eyebrow": "Arbenigedd proffesiynol lleol",
  "site.cat.professional.placeholder": "Cyngor clir a chymorth dibynadwy",
  "site.cat.community.eyebrow": "Wedi’i wreiddio yn y gymuned",
  "site.cat.community.placeholder": "Lle lleol i ddod ynghyd",
  "site.cat.general.eyebrow": "Busnes lleol annibynnol",
  "site.cat.general.placeholder":
    "Wedi’i adeiladu o amgylch y busnes, nid y cyfeiriadur",

  "site.emailUs": "E-bostiwch ni",
  "site.callUs": "Ffoniwch ni",
  "site.emailThis": "E-bostio’r busnes hwn",
  "site.callThis": "Ffonio’r busnes hwn",

  "site.about.eyebrow": "Amdanom",
  "site.about.title": "Cwrdd â {business}.",
  "site.about.empty":
    "Ychwanegwch gyflwyniad yn nangosfwrdd y busnes i ddweud wrth gwsmeriaid beth sy’n gwneud y busnes hwn yn ddefnyddiol.",

  "site.services.eyebrow": "Beth rydym yn ei wneud",
  "site.services.title": "Gwasanaethau",
  "site.services.lead":
    "Gwybodaeth glir a ddarperir yn uniongyrchol gan y busnes.",
  "site.services.noDescription":
    "Cysylltwch â’r busnes i gael mwy o wybodaeth am y gwasanaeth hwn.",
  "site.services.noPrice": "Cysylltwch am fanylion",
  "site.services.empty": "Nid yw gwasanaethau wedi’u hychwanegu eto.",

  "site.gallery.eyebrow": "Oriel",
  "site.gallery.seeAll": "Gweld pob un o'r {count} llun",
  "site.gallery.openPage": "Agor yr oriel luniau",
  "site.gallery.open": "Chwyddo'r llun: {label}",
  "site.gallery.dialog": "Gwyliwr lluniau",
  "site.gallery.close": "Cau'r gwyliwr lluniau",
  "site.gallery.previous": "Y llun blaenorol",
  "site.gallery.next": "Y llun nesaf",
  "site.gallery.counter": "Llun {position} o {total}",
  "site.gallery.fallbackLabel": "Llun {position} o {total}",
  "gallery.page.metaTitle": "Lluniau o {business}",
  "gallery.page.metaDescription":
    "Pori pob llun y mae {business} wedi'i rannu, mewn gwyliwr sgrin lawn.",
  "gallery.page.pageTitle": "Oriel luniau",
  "gallery.page.countOne": "1 llun",
  "gallery.page.count": "{count} llun",
  "gallery.page.back": "Yn ôl i {business}",
  "gallery.page.share": "Rhannu'r oriel hon",
  "gallery.page.hint":
    "Dewiswch lun i'w chwyddo. Yn y gwyliwr, defnyddiwch fysellau'r saethau neu llithro i symud rhwng lluniau, ac Escape i gau.",
  "site.gallery.title": "Golwg agosach.",
  "site.gallery.empty":
    "Nid yw ffotograffau’r oriel wedi’u hychwanegu eto. Mae’r wefan yn gyflawn ac yn ddarllenadwy hebddynt.",

  "site.location.eyebrow": "Lle rydym yn gweithio",
  "site.location.fallback": "Gwasanaethu’r ardal leol",
  "site.location.note":
    "Dim ond gwybodaeth am leoliad a ddewiswyd i’w chyflwyno’n gyhoeddus a ddangosir. Mae manylion preifat yr eiddo yn aros yn breifat.",
  "site.location.contactEyebrow": "Cysylltu",
  "site.location.contactTitle": "Dechrau sgwrs.",
  "site.location.contactBody":
    "Cysylltwch â {business} yn uniongyrchol i ofyn cwestiwn neu wneud archeb.",

  "site.hours.eyebrow": "Oriau agor",
  "site.hours.title": "Pryd i gysylltu.",
  "site.hours.changes": "Newidiadau i’n horiau",
  "site.hours.empty": "Nid yw oriau agor wedi’u darparu eto.",
  "site.hours.closed": "Ar gau",

  "site.demo.title": "Busnes arddangos ffuglennol.",
  "site.demo.body":
    "Cynnwys prawf yw hwn ar gyfer adeiladu OurValleys, nid cwmni go iawn na rhestriad cyhoeddus.",
  "site.lead.empty": "Ychwanegwch grynodeb byr o’r busnes i gyflwyno’r wefan.",
  "site.trust.checks":
    "Rhestrir gwiriadau penodol gan OurValleys o dan Wybodaeth am y wefan.",
  "site.trust.verified": "Mae OurValleys wedi gwirio manylion dethol.",
  "site.trust.unverified":
    "Dangosir gwybodaeth y busnes fel y’i darparwyd. Nid yw wedi’i gwirio’n annibynnol.",

  "site.info.label": "Gwybodaeth am y wefan",
  "site.info.eyebrow": "Gwybodaeth am y wefan",
  "site.info.title": "Tryloyw yn ôl dyluniad.",
  "site.info.updated": "Diweddarwyd ddiwethaf",
  "site.info.confirmed": "Manylion wedi’u cadarnhau gan y perchennog",
  "site.info.confirmation": "Cadarnhad y perchennog",
  "site.info.stale": "Heb eu cadarnhau’n ddiweddar. Gwiriwch cyn teithio.",
  "site.info.hostedBy": "Gwesteiwr",
  "site.info.verification": "Dilysu",
  "site.info.notVerified": "Heb ei wirio’n annibynnol",
  "site.info.checksOnly": "Gwiriadau penodol yn unig",
  "site.info.verifiedAvailable": "Manylion wedi’u gwirio ar gael",
  "site.info.checkedTitle": "Beth mae OurValleys wedi’i wirio",
  "site.info.checkedNote":
    "Mae pob gwiriad yn cwmpasu’r manylyn a enwir yn unig. Nid yw’n gymeradwyaeth o’r busnes na’i waith.",
  "site.info.report": "Rhoi gwybod am wybodaeth anghywir",

  "site.contact.eyebrow": "Cysylltu",
  "site.contact.title": "Dewiswch sut i gysylltu â {business}.",
  "site.offers.eyebrow": "Cynigion cyfredol",
  "site.offers.title": "Cynigion gan {business}.",
  "site.offers.ends": "Yn dod i ben {date}",
  "site.offers.terms": "Telerau",
  "site.offers.view": "Gweld y cynnig",
  "site.offers.page": "Tudalen y cynnig a rhannu",
  "site.events.eyebrow": "Yn dod",
  "site.events.title": "Digwyddiadau.",
  "site.events.book": "Archebu neu ddysgu mwy",
  "site.menu.eyebrow": "Bwydlen",
  "site.menu.title": "Pori’r fwydlen.",
  "site.menu.open": "Agor {name}",
  "site.practical.eyebrow": "Manylion ymarferol",
  "site.practical.title": "Hygyrchedd a gwasanaethau.",
  "site.practical.note":
    "Wedi’i ddatgan gan y busnes ei hun ac heb ei wirio’n annibynnol.",

  "site.closed.temporary": "Mae {business} ar gau dros dro.",
  "site.closed.reopen": "Mae’r busnes yn disgwyl ailagor ar ôl {date}.",
  "site.closed.updates":
    "Edrychwch ar y dewisiadau cysylltu am ddiweddariadau.",
  "site.closed.permanent":
    "Mae {business} wedi’i nodi fel un sydd ar gau’n barhaol.",
  "site.closed.permanentBody":
    "Mae’r dudalen gyfyngedig hon yn parhau i fod ar gael i leihau dryswch. Rhowch wybod am wall os yw’r busnes yn dal i fasnachu.",

  "site.tools.prompt": "Yn hoffi’r hyn rydych yn ei weld?",
  "site.tools.share": "Rhannu’r busnes hwn",
  "site.tools.save": "Cadw i’w weld eto",

  "site.related.eyebrow": "Daliwch ati i chwilio",
  "site.related.title": "Mwy o {category} gerllaw.",
  "site.related.demo": "Arddangosiad ffuglennol",
  "site.related.view": "Gweld {business}",
  "site.related.note":
    "Awgrymiadau organig o’r un categori, y agosaf yn gyntaf. Dim lleoliad taledig.",

  "site.page.metaUnavailable": "Busnes ddim ar gael",
  "site.page.problemEyebrow": "Problem dros dro",
  "site.page.problemTitle": "Nid yw tudalen y busnes hwn ar gael dros dro.",
  "site.page.problemBody":
    "Nid yw’r cofnod wedi’i ddileu. Dychwelwch i ddarganfod busnesau neu rhowch gynnig arall arni ar ôl i’r gwasanaeth data wella.",
  "site.page.browse": "Pori busnesau",
  "site.page.errorEyebrow": "Aeth rhywbeth o’i le",
  "site.page.errorTitle": "Nid oedd modd dangos tudalen y busnes hwn.",
  "site.page.errorBody":
    "Ceisiwch y cais eto neu dychwelwch i ddarganfod busnesau.",
  "site.page.retry": "Ceisio eto",
  "site.page.loadingEyebrow": "Gwefan busnes lleol",
  "site.page.loadingTitle": "Wrthi’n llwytho gwybodaeth y busnes…",
  "site.page.loadingHint": "Wrthi’n llwytho gwefan y busnes",
  "site.page.notFoundEyebrow": "Busnes heb ei ganfod",
  "site.page.notFoundTitle":
    "Nid yw tudalen y busnes cyhoeddedig hwn yn bodoli.",
  "site.page.notFoundBody":
    "Efallai bod y busnes heb ei gyhoeddi neu wedi’i archifo, efallai nad oes dim i’w ddangos ar y dudalen hon eto, neu fod y cyfeiriad yn anghywir. Ni ddangosir cofnodion drafft na phreifat byth yma.",
  "site.page.browsePublished": "Pori busnesau cyhoeddedig",

  "contactPage.metaTitle": "Cysylltu â {business}",
  "contactPage.metaDescription": "Anfon ymholiad preifat at {business}.",
  "contactPage.metaNotFound": "Busnes heb ei ganfod",
  "contactPage.back": "← Yn ôl i {business}",
  "contactPage.eyebrow": "Neges breifat",
  "contactPage.title": "Cysylltu â {business}",
  "contactPage.lead":
    "Mae eich neges yn mynd i mewn-flwch gwarchodedig y busnes. Ni ddangosir manylion cyswllt preifat byth ar y wefan gyhoeddus.",
  "contactPage.replyBasis": "{label}, yn seiliedig ar ymholiadau diweddar.",
  "contactPage.reply.within a few hours":
    "Fel arfer yn ateb o fewn ychydig oriau",
  "contactPage.reply.within a day": "Fel arfer yn ateb o fewn diwrnod",
  "contactPage.reply.within a few days":
    "Fel arfer yn ateb o fewn ychydig ddyddiau",

  "enquiry.sentEyebrow": "Neges wedi’i hanfon",
  "enquiry.sentTitle": "Mae {business} wedi cael eich neges.",
  "enquiry.sentBody":
    "Gall y busnes ateb gan ddefnyddio’r manylion cyswllt a roesoch.",
  "enquiry.kind": "Beth sydd ei angen arnoch?",
  "enquiry.kind.enquiry": "Ymholiad cyffredinol",
  "enquiry.kind.quote": "Gofyn am ddyfynbris",
  "enquiry.kind.callback": "Gofyn am alwad yn ôl",
  "enquiry.name": "Eich enw",
  "enquiry.email": "Cyfeiriad e-bost",
  "enquiry.phone": "Rhif ffôn",
  "enquiry.contactHint":
    "Ychwanegwch gyfeiriad e-bost neu rif ffôn fel y gall y busnes ateb.",
  "enquiry.message": "Neges",
  "enquiry.time": "Amser galw yn ôl a ffefrir (dewisol)",
  "enquiry.honeypot": "Gwefan",
  "enquiry.consent":
    "Rwy’n cytuno y caiff OurValleys anfon y neges hon a’r manylion cyswllt a roddais at {business}. Ni chyhoeddir yr wybodaeth yn gyhoeddus.",
  "enquiry.sendCopy":
    "E-bostiwch gopi o’r hyn a anfonaf ataf (dim ond os ychwanegaf e-bost uchod).",
  "enquiry.rateLimited":
    "Cyflwynwyd gormod o negeseuon o’r cysylltiad hwn. Arhoswch cyn rhoi cynnig arall arni.",
  "enquiry.failed":
    "Nid oedd modd anfon y neges ar hyn o bryd. Mae eich manylion yn aros yn y ffurflen fel y gallwch roi cynnig arall arni.",
  "enquiry.sending": "Yn anfon…",
  "enquiry.submit": "Anfon y neges",

  "qr.metaTitle": "Cod QR ar gyfer {business}",
  "qr.metaUnavailable": "Cod QR ddim ar gael",
  "qr.eyebrow": "Adnodd rhannu sefydlog",
  "qr.title": "Cod QR ar gyfer {business}",
  "qr.body":
    "Defnyddiwch y cod hwn ar fwydlenni, ffenestri siopau, taflenni, cardiau busnes a phostiadau cymdeithasol. Mae newidiadau cyfeiriad cymeradwy yn cadw hen ddolenni’n gweithio drwy ailgyfeiriadau parhaol.",
  "qr.alt": "Cod QR yn cysylltu â {business} ar OurValleys",
  "qr.download": "Lawrlwytho SVG",
  "qr.print": "Argraffu’r dudalen hon",
  "qr.hint":
    "Mae nifer yr ymweliadau QR yn ymddangos yn y wedd ddadansoddi warchodedig i’r busnes.",
};
