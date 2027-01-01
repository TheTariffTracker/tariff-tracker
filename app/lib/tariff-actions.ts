// Single source of truth for U.S. tariff-action legal facts.
//
// Consumed by BOTH:
//   • /calculator   — decodeChapter99(reference): HTS Chapter 99 code -> action
//   • /country/[slug] — getCountryActions(code): country -> applicable actions
//
// These two surfaces used to carry their own copies of this information, and
// they drifted: the calculator kept showing the IEEPA fentanyl tariffs as
// active after the Supreme Court struck them down. Keeping the facts here, in
// one place, means a single edit updates every surface and they can't disagree.
//
// There is no data feed for "is this tariff authority still legally valid" —
// it lives in court opinions, not the APIs we ingest — so this is curated,
// hand-maintained, date-stamped metadata. Re-verify on the schedule and update
// STATUS_AS_OF + the affected entries when the law moves.
//
// LEGAL STATUS AS OF January 2027 (verified 2027-01-01):
//   • 2026-02-20 — SCOTUS held (6-3) that IEEPA does not authorize tariffs,
//     striking down BOTH the "reciprocal" trade-deficit tariffs AND the
//     fentanyl/trafficking tariffs on China, Mexico, and Canada. The Court of
//     International Trade has since ordered CBP to refund the collected duties
//     (~$165B) and CBP is standing up a refund system ("CAPE"); that affects
//     refund mechanics, not the invalidated legal status. On 2026-10-08 the CIT
//     also certified a class of importers who paid IEEPA duties between
//     2025-02-01 and 2026-02-19 (Freestyle World v. CBP), and on 2026-12-18 it
//     entered a class-wide order directing CBP to refund finally liquidated
//     entries through CAPE Phase 3 for importers that never sued. A separate
//     government appeal over refund authority is pending at the Federal Circuit.
//   • Section 122 (balance-of-payments) — EXPIRED. It replaced the IEEPA
//     tariffs at 10%, effective 2026-02-24 (CBP CSMS #67844987; an announced
//     increase to the 15% statutory max was never implemented), and then
//     lapsed BY OPERATION OF LAW at 12:01 a.m. EDT on 2026-07-24 when its
//     150-day authority ran out; Congress did not extend it. (The 2026-05-07
//     CIT ruling against it — stayed on 2026-06-11 — was overtaken by the
//     statutory expiry. This is the flip the prior note predicted.)
//   • Section 301 FORCED LABOR (NEW) — at 12:01 a.m. EDT on 2026-07-24, the
//     same minute Section 122 lapsed, a new Section 301 action took effect as
//     the across-the-board baseline: 10% or 12.5% on ~60 economies (~99.4% of
//     U.S. imports) found to inadequately ban/enforce against forced-labor
//     imports. HTS 9903.05.20–.84. Scoped to the enumerated 60 economies via
//     FORCED_LABOR_301_COUNTRIES (EU expanded to its member states); display is
//     the generic 10%/12.5% (exact per-country tiers are not modeled — the
//     actions panel is rate-less by design). A Court of International Trade
//     challenge (small businesses + Democratic-led states) was argued
//     2026-09-30; no ruling found as of this verification — status stays "active".
//   • Section 301 (China) and Section 232 (steel/aluminum/autos/copper) rest
//     on separate authorities and were unaffected by the IEEPA ruling. A
//     2026-06-01 proclamation (eff. 2026-06-08) refreshed the 232 rates; copper
//     (HTS 9903.82.20-.26) is represented below as a display-only record — NOT
//     wired into the HTS decoder, since 9903.82 is shared with steel/aluminum
//     derivatives at a finer sub-heading than decode resolves. Revisit in a
//     232-decoder refresh (see SECTION_232_COPPER).
//     January 2027: a 2026-12-30 proclamation added REFINED copper at 15%
//     effective 2027-01-01, rising to 30% on 2028-01-01. A 2026-12-31
//     proclamation raises Canadian passenger vehicles and core parts from 25%
//     to 35%, but it is NOT in force until Commerce sets a date by Federal
//     Register notice (none found as of 2027-01-01). Recheck next run.
//   • Section 301 (BRAZIL) and Section 338 (CANADA) — tracked as display-only,
//     country-specific records. Brazil: 25% on most Brazilian goods (HTS
//     9903.05.01), effective 2026-07-22. Canada §338: 50% on ~554 auto/dairy/
//     alcohol lines (HTS 9903.03.12–.14), announced 2026-07-20 and now IN FORCE
//     since 2026-08-22 — a presidential proclamation temporarily suspended the
//     duties for three days, pushing them off the original 2026-08-19 date.
//     (Flipped "pending" → "active" in the September 2026 verification.)
//     October 2026: five 2026-09-08 proclamations escalated §338 — scope
//     modifications effective 2026-09-15 (products added/removed; §338 now
//     STACKS on §232 for the alcohol and motor-vehicle lists, reversing the
//     original non-stacking rule) and §338(b) import BANS effective 2026-09-29
//     on certain Canadian alcohol, dairy-list goods, and motorcycles >800cc.
//     Gellert v. Trump (CIT) is set for argument 2027-01-20.
//   • Section 232 PHARMACEUTICALS (NEW in October 2026 verification) — 100%
//     default on patented drugs/ingredients (15% EU/Japan/Korea/Switzerland/
//     Liechtenstein; 0% UK, generics, Annex II MFN-pricing firms). Effective
//     2026-07-31 for 17 Annex III companies, 2026-09-29 for everyone else.
//     HTS 9903.04.60–.70. Display-only (empty chapter99Lists) pending
//     sub-heading-precision decoding.
//   • Section 232 POLYSILICON — 2026-08-06 proclamation: 15% on polysilicon
//     derivatives (ingots, wafers, cells, modules) plus minimum import prices,
//     IN FORCE since 2026-12-04. HTS 9903.45.40–.53 per CBP CSMS #70580692
//     (the August record cited .30–.36). Display-only.
//     (Flipped "pending" → "active" in the January 2027 verification.)
//   • ADDED in the January 2027 verification, all display-only: Section 232
//     trucks/buses (since 2025-11-01), timber/furniture/cabinets (since
//     2025-10-14; furniture 30% and cabinets 50% from 2027-01-01 per
//     Proclamation 11000 — recheck for a CBP notice or late delay), advanced
//     chips (since 2026-01-15), drones (since 2026-09-03; more components at
//     25% from 2027-02-09), and Section 301 NICARAGUA (10% from 2027-01-01,
//     15% from 2028-01-01). Section 232 ANTHRACITE COAL is "pending": flip to
//     "active" on or after 2027-01-11.
//   • Brazil §301 and Canada §338 both carry empty
//     chapter99Lists because their sub-headings collide at the
//     2-digit decoder (05.01 with forced-labor 05.20–.84; 03.12–.14 with the
//     expired 122 "03"), so they surface on country pages only until
//     decodeChapter99 gains sub-heading precision (same limitation as
//     SECTION_232_COPPER).

export const STATUS_AS_OF = "January 2027";

export type TariffActionStatus = "active" | "invalidated" | "expired" | "pending";

export type TariffAction = {
  /** Stable id / React key. */
  id: string;
  /** Display name (no status suffix — status drives its own badge). */
  label: string;
  /** Legal authority / statute. */
  authority: string;
  /** Who/what it applies to, in words. */
  scope: string;
  status: TariffActionStatus;
  /** Program description shown by the calculator. */
  description: string;
  /** Legal-context note shown on the country profile. */
  note: string;
  /** Authoritative external source. */
  sourceUrl: string;
  /** HTS Chapter 99 "list" numbers (the NN in 9903.NN) that map here. */
  chapter99Lists: string[];
  /** Whether this action targets specific countries (vs. broad/product-based). */
  countrySpecific: boolean;
  /** True if the action is relevant to imports from the given Census code. */
  appliesToCountry: (code: string) => boolean;
};

// Census Schedule C codes referenced below.
const CHINA = "5700";
const MEXICO = "2010";
const CANADA = "1220";
const BRAZIL = "3510";
const NICARAGUA = "2190";
const IEEPA_FENTANYL_COUNTRIES = new Set([CHINA, MEXICO, CANADA]);

// The 60 economies covered by the forced-labor Section 301 action (Census
// Schedule C codes), from the USTR final action / Global Trade Alert overview.
// Grouped by rate tier for documentation only — the calculator/country pages
// show the generic "10% or 12.5%", not a per-country rate. "European Union" is
// one economy in the action but has no single Census code, so it is expanded to
// its 27 member states. Membership drives appliesToCountry so the action shows
// only on covered country pages (e.g. NOT Cuba / North Korea / Belarus).
const FORCED_LABOR_301_COUNTRIES = new Set<string>([
  // 10% — forced-labor import ban in place / committed / partial (17):
  "3570", // Argentina
  "5380", // Bangladesh
  "5550", // Cambodia
  "1220", // Canada
  "3310", // Ecuador
  "2110", // El Salvador
  "2050", // Guatemala
  "2150", // Honduras
  "5330", // India
  "5600", // Indonesia
  "5110", // Jordan
  "5570", // Malaysia
  "2010", // Mexico
  "5350", // Pakistan
  "5420", // Sri Lanka
  "2740", // Trinidad and Tobago
  "4120", // United Kingdom
  // 10% net-of-MFN — Taiwan + the European Union (27 members):
  "5830", // Taiwan
  "4330", // Austria
  "4231", // Belgium
  "4870", // Bulgaria
  "4791", // Croatia
  "4910", // Cyprus
  "4351", // Czech Republic
  "4099", // Denmark
  "4470", // Estonia
  "4050", // Finland
  "4279", // France
  "4280", // Germany
  "4840", // Greece
  "4370", // Hungary
  "4190", // Ireland
  "4759", // Italy
  "4490", // Latvia
  "4510", // Lithuania
  "4239", // Luxembourg
  "4730", // Malta
  "4210", // Netherlands
  "4550", // Poland
  "4710", // Portugal
  "4850", // Romania
  "4359", // Slovakia
  "4792", // Slovenia
  "4700", // Spain
  "4010", // Sweden
  // 12.5% net-of-MFN (3):
  "5880", // Japan
  "5800", // South Korea
  "4419", // Switzerland
  // 12.5% flat — failed to adopt a forced-labor import ban (38):
  "7620", // Angola
  "5200", // United Arab Emirates
  "6021", // Australia
  "5250", // Bahrain
  "2360", // Bahamas
  "3510", // Brazil
  "3370", // Chile
  "5700", // China
  "3010", // Colombia
  "2230", // Costa Rica
  "2470", // Dominican Republic
  "7210", // Algeria
  "7290", // Egypt
  "3120", // Guyana
  "5820", // Hong Kong
  "5050", // Iraq
  "5081", // Israel
  "4634", // Kazakhstan
  "5130", // Kuwait
  "7250", // Libya
  "7140", // Morocco
  "7530", // Nigeria
  "2190", // Nicaragua
  "4039", // Norway
  "6141", // New Zealand
  "5230", // Oman
  "3330", // Peru
  "5650", // Philippines
  "5180", // Qatar
  "4621", // Russia
  "5170", // Saudi Arabia
  "5590", // Singapore
  "5490", // Thailand
  "4890", // Türkiye
  "3550", // Uruguay
  "3070", // Venezuela
  "5520", // Vietnam
  "7910", // South Africa
]);

const COMMERCE_232_URL =
  "https://www.commerce.gov/issues/trade-enforcement/section-232-investigations";
// Authoritative neutral summary of the 2026 ruling (Congressional Research Service).
const SCOTUS_IEEPA_URL = "https://www.congress.gov/crs-product/LSB11398";

const SECTION_301: TariffAction = {
  id: "section-301",
  label: "Section 301 (China)",
  authority: "Trade Act of 1974, §301",
  scope: "Country-specific — imports from China",
  status: "active",
  description:
    "Additional duties on a wide range of Chinese-origin goods under the Trade Act of 1974.",
  note: "Additional duties on Chinese-origin goods. Unaffected by the 2026 IEEPA ruling — separate legal authority.",
  sourceUrl:
    "https://ustr.gov/issue-areas/enforcement/section-301-investigations/section-301-china/300-billion-trade-action",
  chapter99Lists: ["88"],
  countrySpecific: true,
  appliesToCountry: (c) => c === CHINA,
};

const SECTION_232_STEEL: TariffAction = {
  id: "section-232-steel",
  label: "Section 232 (Steel)",
  authority: "Trade Expansion Act of 1962, §232",
  scope: "Product-based — covered steel goods from most sources",
  status: "active",
  description:
    "National-security tariffs on steel imports under Trade Expansion Act §232.",
  note: "National-security tariffs on covered steel products from most sources, subject to country-specific exemptions. Unaffected by the 2026 IEEPA ruling.",
  sourceUrl: COMMERCE_232_URL,
  chapter99Lists: ["80", "81"],
  countrySpecific: false,
  appliesToCountry: () => true,
};

const SECTION_232_ALUMINUM: TariffAction = {
  id: "section-232-aluminum",
  label: "Section 232 (Aluminum)",
  authority: "Trade Expansion Act of 1962, §232",
  scope: "Product-based — covered aluminum goods from most sources",
  status: "active",
  description:
    "National-security tariffs on aluminum imports under Trade Expansion Act §232.",
  note: "National-security tariffs on covered aluminum products from most sources, subject to country-specific exemptions. Unaffected by the 2026 IEEPA ruling.",
  sourceUrl: COMMERCE_232_URL,
  chapter99Lists: ["85"],
  countrySpecific: false,
  appliesToCountry: () => true,
};

const SECTION_232_AUTOS: TariffAction = {
  id: "section-232-autos",
  label: "Section 232 (Autos / Auto parts)",
  authority: "Trade Expansion Act of 1962, §232",
  scope: "Product-based — covered vehicles and parts from most sources",
  status: "active",
  description:
    "National-security tariffs on imported vehicles or vehicle parts under §232.",
  note: "National-security tariffs on covered vehicles and parts from most sources, subject to country-specific exemptions. A December 31, 2026 proclamation raises the rate on Canadian passenger vehicles and core parts from 25% to 35%. For USMCA-qualifying goods it applies only to non-U.S. content. It is not yet in force, pending a Commerce Department notice. Unaffected by the 2026 IEEPA ruling.",
  sourceUrl: COMMERCE_232_URL,
  chapter99Lists: ["94"],
  countrySpecific: false,
  appliesToCountry: () => true,
};

const SECTION_232_COPPER: TariffAction = {
  id: "section-232-copper",
  label: "Section 232 (Copper)",
  authority: "Trade Expansion Act of 1962, §232",
  scope: "Product-based — covered copper goods from most sources",
  status: "active",
  description:
    "National-security tariffs on imported refined copper, semi-finished copper, and copper-intensive derivative products under §232.",
  note: "National-security tariffs on covered copper products (semi-finished copper and copper-intensive derivatives) from most sources, subject to country-specific exemptions. Added under the 2026 Section 232 restructuring. Refined copper, including alloys, was added at 15% effective January 1, 2027, rising to 30% on January 1, 2028. Unaffected by the 2026 IEEPA ruling.",
  sourceUrl: COMMERCE_232_URL,
  // Copper falls under HTS 9903.82.20-.26, but heading 9903.82 is shared with
  // steel/aluminum derivatives and decodeChapter99() only resolves the 2-digit
  // list number. Left empty so the calculator never mislabels a 9903.82 code as
  // copper — display-only until the decoder is upgraded to sub-heading precision.
  chapter99Lists: [],
  countrySpecific: false,
  appliesToCountry: () => true,
};

const SECTION_232_PHARMA: TariffAction = {
  id: "section-232-pharma",
  label: "Section 232 (Pharmaceuticals)",
  authority: "Trade Expansion Act of 1962, §232",
  scope: "Product-based — patented pharmaceuticals and ingredients from most sources",
  status: "active",
  description:
    "National-security tariffs on imported patented pharmaceutical products and their ingredients under §232, with a 100% default rate and lower negotiated rates for certain partners.",
  note: "100% default tariff on patented pharmaceutical products and associated ingredients (HTS 9903.04.60–.70). Products of the EU, Japan, South Korea, Switzerland, and Liechtenstein pay 15%; UK products, generics, and companies with approved most-favored-nation pricing arrangements pay 0%; companies with Commerce-approved onshoring plans pay 20%. Effective July 31, 2026 for 17 named companies and September 29, 2026 for all other importers. Unaffected by the 2026 IEEPA ruling.",
  sourceUrl:
    "https://www.crowell.com/en/insights/client-alerts/trump-administration-imposes-section-232-tariffs-on-patented-pharmaceutical-imports-tiered-rate-structure-takes-effect-beginning-july-31-2026",
  // 9903.04.60–.70. Left display-only for consistency with the other
  // sub-heading-scoped records; wire into the decoder once it gains
  // sub-heading precision.
  chapter99Lists: [],
  countrySpecific: false,
  appliesToCountry: () => true,
};

const SECTION_232_POLYSILICON: TariffAction = {
  id: "section-232-polysilicon",
  label: "Section 232 (Polysilicon)",
  authority: "Trade Expansion Act of 1962, §232",
  scope: "Product-based — polysilicon derivatives (ingots, wafers, solar cells/modules)",
  status: "active",
  description:
    "National-security tariff of 15% on polysilicon derivatives plus a minimum-import-price program under §232. Proclaimed August 6, 2026; in effect since December 4, 2026.",
  note: "15% tariff on polysilicon derivatives such as ingots, wafers, and solar cells and modules (HTS 9903.45.40–.53), plus minimum import prices; raw polysilicon is covered by the minimum-price program only. For the EU, Japan, South Korea, Taiwan, Switzerland, and Liechtenstein the combined rate is capped at 15%; UK products face 10%. Proclaimed August 6, 2026 and in effect since December 4, 2026.",
  sourceUrl:
    "https://www.whitehouse.gov/presidential-actions/2026/08/adjusting-imports-of-polysilicon-and-its-derivatives-into-the-united-states/",
  // 9903.45.40–.53. Display-only (see SECTION_232_PHARMA).
  chapter99Lists: [],
  countrySpecific: false,
  appliesToCountry: () => true,
};

const SECTION_232_TRUCKS: TariffAction = {
  id: "section-232-trucks",
  label: "Section 232 (Trucks / Buses)",
  authority: "Trade Expansion Act of 1962, §232",
  scope: "Product-based — medium- and heavy-duty trucks, parts, and buses from most sources",
  status: "active",
  description:
    "National-security tariffs on imported medium- and heavy-duty trucks, their parts, and buses under §232.",
  note: "25% tariff on medium- and heavy-duty trucks and listed parts, and 10% on buses (HTS 9903.74.01–.11), effective November 1, 2025. For USMCA-qualifying trucks with Commerce-approved U.S. content, the tariff applies only to the non-U.S. content. Unaffected by the 2026 IEEPA ruling.",
  sourceUrl: "https://www.federalregister.gov/d/2025-19639",
  chapter99Lists: [], // Display-only (see SECTION_232_PHARMA).
  countrySpecific: false,
  appliesToCountry: () => true,
};

const SECTION_232_WOOD: TariffAction = {
  id: "section-232-wood",
  label: "Section 232 (Timber / Furniture / Cabinets)",
  authority: "Trade Expansion Act of 1962, §232",
  scope: "Product-based — softwood lumber, upholstered wooden furniture, kitchen cabinets, and vanities",
  status: "active",
  description:
    "National-security tariffs on imported softwood timber and lumber, upholstered wooden furniture, kitchen cabinets, and vanities under §232.",
  note: "10% tariff on softwood timber and lumber, 30% on upholstered wooden furniture, and 50% on kitchen cabinets, vanities, and their parts (HTS 9903.76). In effect since October 14, 2025; the furniture and cabinet rates rose from 25% on January 1, 2027, except for countries with a qualifying agreement. Lower rates apply to certain partners, including the EU, Japan, and the UK. Unaffected by the 2026 IEEPA ruling.",
  sourceUrl: "https://www.federalregister.gov/d/2026-00327",
  chapter99Lists: [], // Display-only (see SECTION_232_PHARMA).
  countrySpecific: false,
  appliesToCountry: () => true,
};

const SECTION_232_SEMICONDUCTORS: TariffAction = {
  id: "section-232-semiconductors",
  label: "Section 232 (Advanced Chips)",
  authority: "Trade Expansion Act of 1962, §232",
  scope: "Product-based — a narrow set of advanced computing chips and products containing them",
  status: "active",
  description:
    "National-security tariff of 25% on a narrow set of advanced computing chips and products containing them under §232.",
  note: "25% tariff on a narrow set of advanced computing chips and certain products containing them (HTS 9903.79.01), effective January 15, 2026. Chips for many U.S. uses are exempt, including data centers, repairs, research and development, startups, and non-data-center consumer and industrial applications. Unaffected by the 2026 IEEPA ruling.",
  sourceUrl: "https://www.govinfo.gov/content/pkg/FR-2026-01-20/html/2026-01052.htm",
  chapter99Lists: [], // Display-only (see SECTION_232_PHARMA).
  countrySpecific: false,
  appliesToCountry: () => true,
};

const SECTION_232_DRONES: TariffAction = {
  id: "section-232-drones",
  label: "Section 232 (Drones)",
  authority: "Trade Expansion Act of 1962, §232",
  scope: "Product-based — unmanned aircraft systems and components from most sources",
  status: "active",
  description:
    "National-security tariffs of 100% or 25% on imported unmanned aircraft systems and components under §232.",
  note: "100% tariff on drones over 25 kg, drones with thermal imaging, docking stations, and certain parts, and 25% on other drones (HTS 9903.08.20–.26), effective September 3, 2026. A 25% tariff on additional components takes effect February 9, 2027. Lower rates are set for certified products of the UK (10%) and of the EU, Japan, South Korea, Taiwan, Switzerland, and Liechtenstein (15% combined). Unaffected by the 2026 IEEPA ruling.",
  sourceUrl:
    "https://www.federalregister.gov/documents/2026/08/19/2026-16979/adjusting-imports-of-unmanned-aircraft-systems-and-unmanned-aircraft-systems-components-into-the",
  chapter99Lists: [], // Display-only (see SECTION_232_PHARMA).
  countrySpecific: false,
  appliesToCountry: () => true,
};

// Flip to "active" (and move to the active group) on or after 2027-01-11.
const SECTION_232_COAL: TariffAction = {
  id: "section-232-coal",
  label: "Section 232 (Anthracite Coal)",
  authority: "Trade Expansion Act of 1962, §232",
  scope: "Product-based — anthracite coal from most sources",
  status: "pending",
  description:
    "National-security tariff of 100% on imported anthracite coal under §232. Proclaimed December 21, 2026; takes effect January 11, 2027.",
  note: "100% tariff on anthracite coal, proclaimed December 21, 2026 and scheduled to take effect January 11, 2027 — not yet in force. For the EU, Japan, South Korea, Taiwan, Switzerland, and Liechtenstein the combined rate is capped at 15%; UK products face 10%.",
  sourceUrl:
    "https://www.whitehouse.gov/presidential-actions/2026/12/adjusting-imports-of-anthracite-coal-into-the-united-states/",
  chapter99Lists: [], // Display-only (see SECTION_232_PHARMA).
  countrySpecific: false,
  appliesToCountry: () => true,
};

const SECTION_301_NICARAGUA: TariffAction = {
  id: "section-301-nicaragua",
  label: "Section 301 (Nicaragua)",
  authority: "Trade Act of 1974, §301",
  scope: "Country-specific — imports from Nicaragua",
  status: "active",
  description:
    "Additional 10% duties on Nicaraguan-origin goods that do not qualify under CAFTA-DR, under Section 301. Effective January 1, 2027.",
  note: "Additional 10% tariff on products of Nicaragua that do not qualify as originating under CAFTA-DR (HTS 9903.89.01), effective January 1, 2027 and rising to 15% on January 1, 2028. Imposed over Nicaragua's labor-rights, human-rights, and rule-of-law practices. Unaffected by the 2026 IEEPA ruling.",
  sourceUrl: "https://www.govinfo.gov/content/pkg/FR-2025-12-29/pdf/2025-23892.pdf",
  chapter99Lists: [], // Display-only (see SECTION_232_PHARMA).
  countrySpecific: true,
  appliesToCountry: (c) => c === NICARAGUA,
};

const SECTION_301_FORCED_LABOR: TariffAction = {
  id: "section-301-forced-labor",
  label: "Section 301 (Forced Labor)",
  authority: "Trade Act of 1974, §301",
  scope: "Global — ~60 economies (~99.4% of U.S. imports)",
  status: "active",
  description:
    "Across-the-board Section 301 duties of 10% or 12.5% on imports from ~60 economies found to inadequately prohibit or enforce against goods produced with forced labor. Took effect July 24, 2026 as the broad baseline that replaced the expired Section 122 surcharge.",
  note: "Additional duties of 10% or 12.5% on imports from roughly 60 economies (covering about 99.4% of U.S. imports) for failing to adopt or effectively enforce a forced-labor import ban. Effective 12:01 a.m. EDT July 24, 2026 — the same minute the Section 122 surcharge expired — as the replacement across-the-board baseline. Separate legal authority from the IEEPA tariffs and unaffected by the 2026 IEEPA ruling. Goods already subject to Section 232 duties are exempt from this surcharge, as are goods entering free of duty under the USMCA and CAFTA-DR textile and apparel goods. Its legality is being challenged at the Court of International Trade (argued September 30, 2026); supplemental briefing closed October 16, 2026 and a ruling is pending; the duties remain in effect pending a ruling.",
  sourceUrl:
    "https://ustr.gov/about/policy-offices/press-office/press-releases/2026/july/ustr-takes-action-forced-labor-section-301-investigations",
  chapter99Lists: ["05"],
  countrySpecific: true,
  appliesToCountry: (c) => FORCED_LABOR_301_COUNTRIES.has(c),
};

const SECTION_122: TariffAction = {
  id: "section-122",
  label: "Section 122 (Balance-of-Payments)",
  authority: "Trade Act of 1974, §122",
  scope: "Formerly most imports",
  status: "expired",
  description:
    "Temporary balance-of-payments surcharge under Trade Act §122 that replaced the invalidated IEEPA tariffs (10%). Its 150-day authority expired by operation of law on July 24, 2026; Congress did not extend it, so it is no longer in effect.",
  note: "Replaced the invalidated IEEPA tariffs as an across-the-board surcharge at 10%, effective February 24, 2026 (an announced increase to 15% was never implemented). Its 150-day statutory authority expired by operation of law at 12:01 a.m. EDT on July 24, 2026, and Congress did not extend it, so it is no longer in effect. (A May 7, 2026 Court of International Trade ruling against it was stayed on June 11, 2026 and then overtaken by the expiry.) A new Section 301 forced-labor action took effect the same minute as the replacement baseline.",
  sourceUrl:
    "https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title19-section2132",
  chapter99Lists: ["03"],
  countrySpecific: false,
  appliesToCountry: () => true,
};

const IEEPA_RECIPROCAL: TariffAction = {
  id: "ieepa-reciprocal",
  label: "IEEPA Reciprocal",
  authority: "International Emergency Economic Powers Act",
  scope: "Formerly most imports",
  status: "invalidated",
  description:
    "Tariffs imposed under IEEPA addressing the trade deficit. Struck down by the Supreme Court on February 20, 2026, which held IEEPA does not authorize tariffs.",
  note: "Struck down by the Supreme Court on February 20, 2026, which held that IEEPA does not authorize tariffs. No longer in effect.",
  sourceUrl: SCOTUS_IEEPA_URL,
  chapter99Lists: ["01"],
  countrySpecific: false,
  appliesToCountry: () => true,
};

const IEEPA_FENTANYL: TariffAction = {
  id: "ieepa-fentanyl",
  label: "IEEPA Fentanyl / Trafficking",
  authority: "International Emergency Economic Powers Act",
  scope: "Formerly China, Mexico, and Canada",
  status: "invalidated",
  description:
    "Tariffs tied to a declared drug-trafficking emergency on China, Mexico, and Canada. Struck down alongside the reciprocal tariffs by the Supreme Court on February 20, 2026.",
  note: "Tariffs tied to a declared drug-trafficking emergency. Struck down alongside the reciprocal tariffs by the Supreme Court on February 20, 2026. No longer in effect.",
  sourceUrl: SCOTUS_IEEPA_URL,
  chapter99Lists: ["02"],
  countrySpecific: true,
  appliesToCountry: (c) => IEEPA_FENTANYL_COUNTRIES.has(c),
};

const SECTION_301_BRAZIL: TariffAction = {
  id: "section-301-brazil",
  label: "Section 301 (Brazil)",
  authority: "Trade Act of 1974, §301",
  scope: "Country-specific — imports from Brazil",
  status: "active",
  description:
    "Additional 25% duties on most Brazilian-origin goods under Section 301, responding to Brazil's acts and policies on digital trade, intellectual-property protection, ethanol market access, and deforestation. Effective July 22, 2026.",
  note: "Additional 25% tariff on most imports from Brazil (HTS 9903.05.01), effective July 22, 2026, in response to Brazil's acts, policies, and practices found unreasonable under Section 301. Separate from — and stacked on top of — the forced-labor Section 301 action. Unaffected by the 2026 IEEPA ruling.",
  sourceUrl:
    "https://ustr.gov/about/policy-offices/press-office/press-releases/2026/july/ustr-section-301-action-brazils-unreasonable-acts-policies-and-practices",
  // HTS 9903.05.01 shares the 2-digit "05" decode slot with the forced-labor
  // Section 301 range (9903.05.20–.84); decodeChapter99 can't tell them apart at
  // 2-digit resolution. Left empty (display-only) so the calculator never
  // mislabels a 9903.05 code — surfaces on the Brazil country page only, until
  // the decoder gains sub-heading precision (same limitation as SECTION_232_COPPER).
  chapter99Lists: [],
  countrySpecific: true,
  appliesToCountry: (c) => c === BRAZIL,
};

const SECTION_338_CANADA: TariffAction = {
  id: "section-338-canada",
  label: "Section 338 (Canada)",
  authority: "Tariff Act of 1930, §338",
  scope: "Country-specific — covered Canadian goods (duties + import bans)",
  status: "active",
  description:
    "Additional 50% duties on covered Canadian goods (originally motor vehicles, dairy, and alcoholic beverages; scope widened September 15, 2026 and revised again October 30, 2026) plus outright import bans on certain Canadian alcohol, dairy-list goods, and large motorcycles from September 29, 2026, under the long-dormant Section 338 authority.",
  note: "Additional 50% tariff on covered Canadian goods (HTS 9903.03.12–.14) under Section 338 of the Tariff Act of 1930 — the first use of this authority. In effect since August 22, 2026 (after a three-day suspension from the original August 19 date). Five September 8, 2026 proclamations escalated it: effective September 15, the covered-product lists were modified (adding items such as cheeses, steel and aluminum structural products, furniture, and lamps, and removing others), and the 50% now stacks on top of Section 232 duties for the alcohol and motor-vehicle lists, reversing the original no-stacking rule. Effective September 29, certain packaged Canadian alcoholic beverages, dairy-list goods (whey, molasses, non-alcoholic beer), and motorcycles over 800cc are banned from importation outright. Effective October 30, 2026 (proclamation signed October 23), the covered-product list under HTS 9903.03.14 was revised again — 22 lines removed (e.g., certain plywood, corrugated cartons, some machinery) and 100 added (e.g., carpets, air conditioners, valves); the 50% rate is unchanged. Applies regardless of USMCA origin. Challenged in court (Gellert Global Group Corp. v. Trump, filed October 20, 2026 in the Court of International Trade); no ruling yet, so the duties remain in effect.",
  sourceUrl:
    "https://www.whitehouse.gov/presidential-actions/2026/10/further-modifying-the-scope-of-products-of-canada-subject-to-the-additional-duties-imposed-to-offset-canadian-discrimination-against-the-commerce-of-the-united-states-with-respect-to-motor-vehicles/",
  // HTS 9903.03.12–.14 shares the 2-digit "03" decode slot with the expired
  // Section 122 surcharge; decodeChapter99 can't tell them apart at 2-digit
  // resolution. Left empty (display-only) so the calculator never mislabels a
  // 9903.03 code — surfaces on the Canada country page only, until the decoder
  // gains sub-heading precision (same limitation as SECTION_232_COPPER).
  chapter99Lists: [],
  countrySpecific: true,
  appliesToCountry: (c) => c === CANADA,
};

// Order matters for the calculator's first-match decode and the country page's
// display order (active first, then pending, then expired/invalidated).
const ALL_ACTIONS: TariffAction[] = [
  SECTION_301,
  SECTION_301_BRAZIL,
  SECTION_301_NICARAGUA,
  SECTION_301_FORCED_LABOR,
  SECTION_338_CANADA,
  SECTION_232_STEEL,
  SECTION_232_ALUMINUM,
  SECTION_232_AUTOS,
  SECTION_232_COPPER,
  SECTION_232_PHARMA,
  SECTION_232_POLYSILICON,
  SECTION_232_TRUCKS,
  SECTION_232_WOOD,
  SECTION_232_SEMICONDUCTORS,
  SECTION_232_DRONES,
  SECTION_232_COAL,
  SECTION_122,
  IEEPA_RECIPROCAL,
  IEEPA_FENTANYL,
];

/**
 * Decode an HTS Chapter 99 cross-reference (e.g. "9903.88.01", "See 9903.02")
 * to its tariff action, or null if unrecognized. Used by /calculator.
 */
export function decodeChapter99(reference: string): TariffAction | null {
  const m = reference.match(/9903\.(\d{2})/);
  if (!m) return null;
  const list = m[1];
  return ALL_ACTIONS.find((a) => a.chapter99Lists.includes(list)) ?? null;
}

/**
 * Returns the tariff actions relevant to a country, active-first. Global /
 * product-based actions appear for every country; country-specific actions
 * (Section 301 China, Section 301 Brazil, the forced-labor Section 301 set,
 * Section 338 Canada, IEEPA fentanyl) appear only for the countries they
 * targeted. Any pending actions (announced, not yet in effect) would follow the
 * active ones; the expired Section 122 surcharge and the invalidated IEEPA
 * actions are included last for recent-history context.
 */
export function getCountryActions(code: string): TariffAction[] {
  const actions: TariffAction[] = [];

  // Active, country-specific.
  if (SECTION_301.appliesToCountry(code)) actions.push(SECTION_301);
  if (SECTION_301_BRAZIL.appliesToCountry(code)) actions.push(SECTION_301_BRAZIL);
  if (SECTION_301_NICARAGUA.appliesToCountry(code))
    actions.push(SECTION_301_NICARAGUA);
  if (SECTION_301_FORCED_LABOR.appliesToCountry(code))
    actions.push(SECTION_301_FORCED_LABOR);
  if (SECTION_338_CANADA.appliesToCountry(code)) actions.push(SECTION_338_CANADA);

  // Active, global / product-based.
  actions.push(
    SECTION_232_STEEL,
    SECTION_232_ALUMINUM,
    SECTION_232_AUTOS,
    SECTION_232_COPPER,
    SECTION_232_PHARMA,
    SECTION_232_POLYSILICON,
    SECTION_232_TRUCKS,
    SECTION_232_WOOD,
    SECTION_232_SEMICONDUCTORS,
    SECTION_232_DRONES,
  );

  // Pending — announced, not yet in effect.
  actions.push(SECTION_232_COAL);

  // No longer in effect — shown for context, since they recently applied.
  actions.push(SECTION_122, IEEPA_RECIPROCAL);
  if (IEEPA_FENTANYL.appliesToCountry(code)) actions.push(IEEPA_FENTANYL);

  return actions;
}
