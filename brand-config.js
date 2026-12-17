/**
 * Centralized Brand, Audited 2026 Upfront Payment Schedule & 3-Corridor Dossier Configuration
 *
 * All estimator figures are synchronized with financials/AL-Resilient-Land-Financial-Model-v2.xlsx
 * (exact 2026 NSW & QLD non-residential transfer duty brackets and statutory residency pathways).
 */
window.BRAND_CONFIG = {
  activeBrand: "Headwater Reserve",
  descriptor: "Collective Rural Land Acquisition",
  email: "interested@headwaterreserve.com",
  coordinates: "AUSTRALIA · SOUTH COAST NSW, SOUTHERN NSW & REGIONAL QLD",
  depositAmountAud: 500,

  // Live Formspree endpoint ("Headwater Reserve - Interested" -> garethhorry@palinome.com -> Headwater Reserve label)
  webhookUrl: "https://formspree.io/f/xvkrqaqb",
  stripeDepositUrl: "",

  // Headline framing variants for outreach testing (?angle=thesis or ?angle=residency)
  angles: {
    thesis: {
      id: "thesis",
      label: "Angle A · Land Now, AI/Robotics Build Later",
      eyebrow: "COLLECTIVE LAND ACQUISITION · AUSTRALIA",
      headline: "Buy the scarce land together now. Wait for AI and robotics to build it.",
      subheadline:
        "A collective rural land acquisition scheme for Australians who want real ownership and a verified lawful right to live on productive country — without locking $1.5M+ into peak 2026 construction costs. Review the transparent upfront payment schedule, join a live founder briefing or register for the $500 fully and immediately refundable buyer pool, and commit only when a vetted property matches your criteria.",
      primaryCta: "Join Buyer Pool ($500 · Immediately Refundable)",
      secondaryCta: "Get Principles Pack & Zoom Briefing"
    },
    residency: {
      id: "residency",
      label: "Angle B · Legal Right to Reside on Real Land",
      eyebrow: "ENFORCEABLE LAND OWNERSHIP · NSW & QLD CORRIDORS",
      headline: "Real land ownership and a legal right to live on it — without buying a farm alone.",
      subheadline:
        "Rental retreats and access-only clubs give you zero title and zero legal right to reside. Pool 10–24 confirmed households to acquire scarce, water-secure Australian land with a town-planner-verified residency pathway, hold it debt-free via commercial grazing agistment, and defer building until AI and robotics collapse construction costs.",
      primaryCta: "Join Buyer Pool ($500 · Immediately Refundable)",
      secondaryCta: "Get Principles Pack & Zoom Briefing"
    }
  },

  // Audited 2026 Property Size Profiles for the Interactive Upfront Payment Estimator
  // Stage 1 + Stage 2 + Stage 3 + Stage 4 reconcile exactly to totalAllInPerHousehold.
  propertyProfiles: {
    compact: {
      id: "compact",
      label: "Compact Holding · 10 Households",
      region: "South Coast or Southern NSW",
      hectares: "80 – 100 ha",
      households: 10,
      totalPurchasePrice: 1200000,
      exactTransferDutyTotal: 48188,
      legalAndPlanningDdTotal: 22000,
      facilitationFeePct: 0.04,
      stage1Deposit: 500,
      stage2DdFee: 3500,
      estAnnualHoldingBase: 1120,
      holdingNote: "Base est. ~$1,120/yr under NSW s10AA Primary Production exemption (commercial agistment)",
      residencyPathway: "South Coast NSW Schedule 5 RLSC or Verified Multi-Lot Freehold Titles"
    },
    midscale: {
      id: "midscale",
      label: "Mid-Scale Holding · 16 Households",
      region: "Southern NSW (Upper Murray / Tablelands)",
      hectares: "150 – 220 ha",
      households: 16,
      totalPurchasePrice: 2150000,
      exactTransferDutyTotal: 99538,
      legalAndPlanningDdTotal: 26000,
      facilitationFeePct: 0.04,
      stage1Deposit: 500,
      stage2DdFee: 3500,
      estAnnualHoldingBase: 206,
      holdingNote: "Base est. ~$206/yr under NSW s10AA exemption (~$2,558/yr in $0-agistment drought stress case)",
      residencyPathway: "Verified Pre-Existing Multi-Lot Freehold Titles (Torrens) or South Coast Schedule 5 RLSC"
    },
    broadacre: {
      id: "broadacre",
      label: "Broadacre Estate · 24 Households",
      region: "Regional QLD (Gympie / South Burnett)",
      hectares: "280 – 380 ha",
      households: 24,
      totalPurchasePrice: 3400000,
      exactTransferDutyTotal: 176025,
      legalAndPlanningDdTotal: 32000,
      facilitationFeePct: 0.04,
      stage1Deposit: 500,
      stage2DdFee: 4000,
      estAnnualHoldingBase: 0,
      holdingNote: "Base est. $0/yr net levy (agistment offsets rates under QLD PPL exemption; drought stress disclosed per dossier)",
      residencyPathway: "QLD Rural Residential / Multi-Lot Titles or BCCM Act Community Title Scheme (CTS)"
    }
  },

  // Three Calibrated Benchmark Dossiers Aligned to Statutory AU Residency Pathways
  sampleDossiers: [
    {
      code: "CORRIDOR A · SOUTH COAST NSW",
      corridorValue: "South Coast NSW (Bega / Eurobodalla RLSC)",
      ctaLabel: "Signal Interest: South Coast NSW →",
      region: "Bega Valley / Eurobodalla · 850–1,050 mm rainfall · ~2.5 hrs Canberra",
      title: "90 ha High-Rainfall Valley Holding",
      capacity: "12 Households (50% below legal cap)",
      landShareEst: "~$132,600 / household (all-in)",
      exchangeEst: "~$12,083 (10% exchange)",
      pathway: "Approved Rural Land Sharing Community pathway on one collective title (ideal for cash/equity buyers)",
      holdingPlan: "Local cattle agistment (~$150–$400/HH/yr net base levy)",
      devPlan: "12 off-grid 1 ha house envelopes + 78 ha shared valley pasture & creek — builds deferred"
    },
    {
      code: "CORRIDOR B · SOUTHERN NSW",
      corridorValue: "Southern NSW (3.5-5 hrs from Melbourne)",
      ctaLabel: "Signal Interest: Southern NSW →",
      region: "Upper Murray / Tablelands · 3.5–4.5 hrs from Melbourne",
      title: "180 ha Multi-Lot Freehold Aggregation",
      capacity: "16 Households",
      landShareEst: "$147,596 / household (all-in)",
      exchangeEst: "$13,438 (10% exchange)",
      pathway: "Pre-existing contiguous lots with council-verified dwelling entitlements (individual Torrens freehold title)",
      holdingPlan: "Commercial grazing lease (~$206/HH/yr base; drought stress disclosed)",
      devPlan: "16 individual off-grid homestead envelopes + ~150 ha shared creek & grazing commons — builds deferred"
    },
    {
      code: "CORRIDOR C · REGIONAL QLD",
      corridorValue: "Regional Queensland (Subtropical)",
      ctaLabel: "Signal Interest: Regional QLD →",
      region: "Gympie Hinterland / South Burnett · 2–2.5 hrs Brisbane",
      title: "340 ha Subtropical Catchment Holding",
      capacity: "24 Households",
      landShareEst: "$156,001 / household (all-in)",
      exchangeEst: "$14,167 (10% exchange)",
      pathway: "QLD Rural Residential / Multi-Lot or Community Title Scheme (post flood & bushfire screening)",
      holdingPlan: "Subtropical cattle agistment (~$0–$350/HH/yr net base levy)",
      devPlan: "24 elevated ridge-line off-grid lots + 270+ ha shared catchment & food forest — builds deferred"
    }
  ]
};
