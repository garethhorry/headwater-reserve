/**
 * Centralized Brand, Upfront Payment Schedule & Property Cycling Configuration
 *
 * Change `activeBrand` to swap the working brand name across the entire site in one line.
 * Wire `webhookUrl` (Formspree / Make / Supabase) and `stripeDepositUrl` when going live.
 */
window.BRAND_CONFIG = {
  activeBrand: "Headwater Reserve",
  descriptor: "Collective Rural Land Acquisition",
  // Temporary mailbox while in Gate 1 validation (swap to interested@headwaterreserve.com.au once domain is registered)
  email: "garethhorry@palinome.com",
  coordinates: "AUSTRALIA · SOUTHERN NSW & REGIONAL QLD CORRIDORS",
  depositAmountAud: 500,

  // Paste your Formspree endpoint URL below (e.g. "https://formspree.io/f/xxxxxxxx") for instant live capture.
  // While blank, submissions show a 1-click pre-filled email button straight to garethhorry@palinome.com.
  webhookUrl: "",
  stripeDepositUrl: "",  // Optional: Stripe Payment Link for $500 fully refundable interest deposit

  // Shortlisted Australian brand candidates for live preview (?founder=1)
  brandOptions: [
    "Headwater Reserve",
    "Fallowline",
    "Outstation Collective",
    "Creekline Reserve",
    "Highground Reserve",
    "Cairnfield",
    "Great Divide Collective"
  ],

  // Both angles express the exact same unmixed model — testing lead-in framing only
  angles: {
    thesis: {
      id: "thesis",
      label: "Angle A · Land Now, AI/Robotics Build Later",
      eyebrow: "COLLECTIVE LAND ACQUISITION · AUSTRALIA",
      headline: "Buy the scarce land together now. Wait for AI and robotics to build it.",
      subheadline:
        "A collective rural land acquisition scheme for Australians who want real ownership and a lawful right to live on productive country — without burning $1M+ on peak 2026 construction costs. Confirm interest with a $500 fully refundable deposit, review cycled properties and envisaged development plans, and commit only when the right property is ready to purchase.",
      primaryCta: "Confirm Interest ($500 Refundable)",
      secondaryCta: "View Upfront Payment Schedule"
    },
    residency: {
      id: "residency",
      label: "Angle B · Legal Right to Reside on Real Land",
      eyebrow: "ENFORCEABLE LAND OWNERSHIP · SOUTHERN NSW & QLD",
      headline: "Real land ownership and a legal right to live on it — without buying a farm alone.",
      subheadline:
        "Rental retreats and access-only clubs give you zero legal right to reside. Confirm serious interest with a $500 fully refundable deposit, review vetted Australian properties tailored to cohort size, execute purchases collectively when enough members confirm, and hold development until AI and robotics collapse build costs.",
      primaryCta: "Confirm Interest ($500 Refundable)",
      secondaryCta: "See How Property Cycling Works"
    }
  },

  // Illustrative Property Size Profiles for the Interactive Upfront Payment Estimator
  propertyProfiles: {
    compact: {
      id: "compact",
      label: "Compact Parcel · 10 Households",
      region: "Southern NSW (Upper Murray / Holbrook / Tumut)",
      hectares: "60 – 100 ha",
      households: 10,
      totalPurchasePrice: 1200000,
      stampDutyAndLegalPct: 0.055,
      facilitationFeePct: 0.04,
      stage1Deposit: 500,
      stage2DdFee: 3500,
      estAnnualHoldingNet: 1400,
      residencyPathway: "Contiguous Multi-Lot Entitlements or Approved Rural Cluster"
    },
    midscale: {
      id: "midscale",
      label: "Mid-Scale Holding · 16 Households",
      region: "Southern NSW / Southern Tablelands",
      hectares: "150 – 220 ha",
      households: 16,
      totalPurchasePrice: 2150000,
      stampDutyAndLegalPct: 0.055,
      facilitationFeePct: 0.04,
      stage1Deposit: 500,
      stage2DdFee: 3500,
      estAnnualHoldingNet: 1250,
      residencyPathway: "Community Title Subdivision Pathway (Freehold Lots + Shared Grazing)"
    },
    broadacre: {
      id: "broadacre",
      label: "Broadacre Estate · 24 Households",
      region: "Regional QLD (South Burnett / Gympie Hinterland)",
      hectares: "280 – 450 ha",
      households: 24,
      totalPurchasePrice: 3400000,
      stampDutyAndLegalPct: 0.055,
      facilitationFeePct: 0.04,
      stage1Deposit: 500,
      stage2DdFee: 4000,
      estAnnualHoldingNet: 1150,
      residencyPathway: "QLD Community Title Scheme (CTS) / Rural Eco-Precinct Masterplan"
    }
  },

  // Illustrative Cycled Property Dossiers (demonstrating property-sized capacity)
  sampleDossiers: [
    {
      code: "ILLUSTRATIVE DOSSIER · TYPE A",
      region: "Southern NSW · Upper Murray Corridor (3.8 hrs from Melbourne)",
      title: "180 ha Permanent-Creek Grazing & Multi-Lot Aggregation",
      capacity: "14 Confirmed Households",
      landShareEst: "~$145,000 / household (incl. est. duty, legal & facilitation)",
      exchangeEst: "~$13,000 (10% exchange deposit)",
      pathway: "Verified multi-lot freehold entitlements / Community Title pathway",
      holdingPlan: "Agisted to neighbouring commercial beef grazier to offset rates & preserve primary production status",
      devPlan: "14 off-grid solar/rainwater homestead envelopes (1.5 ha each) + 159 ha shared creek, orchard & rotational grazing commons — construction deferred until AI/robotics build-cost trigger"
    },
    {
      code: "ILLUSTRATIVE DOSSIER · TYPE B",
      region: "Regional Queensland · Gympie / South Burnett Hinterland",
      title: "340 ha Subtropical Valley & Perennial Catchment Holding",
      capacity: "22 Confirmed Households",
      landShareEst: "~$155,000 / household (incl. est. duty, legal & facilitation)",
      exchangeEst: "~$14,000 (10% exchange deposit)",
      pathway: "QLD Community Title Scheme (CTS) / pre-lodged rural precinct pathway",
      holdingPlan: "Commercial cattle agistment & soil-carbon stewardship during holding period",
      devPlan: "22 elevated off-grid subtropical residential lots + 300+ ha shared water catchment, food forest & machinery hub — construction deferred until AI/robotics build-cost trigger"
    }
  ]
};
