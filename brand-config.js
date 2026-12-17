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
      region: "Bega Valley / Eurobodalla · 850–1,050 mm rainfall · 2.5 hrs Canberra / 5.5 hrs Melbourne",
      title: "90 ha High-Rainfall Valley Holding (Schedule 5 RLSC)",
      capacity: "12 Confirmed Households (50% below 24-home statutory cap)",
      landShareEst: "~$132,600 / household (incl. 2026 NSW duty, legal & 4% fee)",
      exchangeEst: "~$12,083 (10% exchange deposit)",
      pathway: "NSW SEPP (Primary Production) 2021 Schedule 5 RLSC — explicit statutory multi-dwelling formula on one collective title (cash/equity fit)",
      holdingPlan: "Commercial beef/heifer agistment preserving NSW s10AA Primary Production Land Tax exemption (~$150–$400/HH/yr base)",
      devPlan: "12 north-facing 1.0 ha off-grid homestead envelopes + 78 ha shared valley pasture & creek corridor — builds deferred until AI/robotics trigger"
    },
    {
      code: "CORRIDOR B · SOUTHERN NSW",
      corridorValue: "Southern NSW (3.5-5 hrs from Melbourne)",
      ctaLabel: "Signal Interest: Southern NSW →",
      region: "Upper Murray / Holbrook / Tumut / Yass · 3.5–4.5 hrs from Melbourne",
      title: "180 ha Permanent-Creek Multi-Lot Freehold Aggregation",
      capacity: "16 Confirmed Households",
      landShareEst: "$147,596 / household (exact 2026 NSW duty, legal & 4% fee)",
      exchangeEst: "$13,438 (10% exchange deposit)",
      pathway: "Pre-existing contiguous Crown/DP lots with council-verified Dwelling Entitlements — individual Torrens freehold title per household (avoids NSW Clause 4.1AA trap)",
      holdingPlan: "Commercial grazing lease preserving NSW s10AA exemption (~$206/HH/yr base; ~$2,558/yr drought stress case)",
      devPlan: "16 individual 1.5–2.0 ha off-grid homestead envelopes + ~150 ha unified grazing & creek commons via reciprocal easement — builds deferred"
    },
    {
      code: "CORRIDOR C · REGIONAL QLD",
      corridorValue: "Regional Queensland (Subtropical)",
      ctaLabel: "Signal Interest: Regional QLD →",
      region: "Gympie Hinterland / South Burnett · 2–2.5 hrs Brisbane / 1–1.5 hrs Sunshine Coast",
      title: "340 ha Subtropical Valley & Perennial Catchment Holding",
      capacity: "24 Confirmed Households",
      landShareEst: "$156,001 / household (exact 2026 QLD duty, legal & 4% fee)",
      exchangeEst: "$14,167 (10% exchange deposit)",
      pathway: "QLD Rural Residential / Multi-Lot Titles or BCCM Act 1997 Community Title Scheme (CTS) — post flood & bushfire overlay screening",
      holdingPlan: "Subtropical cattle agistment & regenerative pasture lease preserving QLD Primary Production Land Tax exemption (~$0–$350/HH/yr base)",
      devPlan: "24 elevated ridge-line off-grid homestead lots + 270+ ha shared catchment, subtropical food forest & workshop hub — builds deferred"
    }
  ]
};
