/**
 * Centralized Brand, Audited 2026 Upfront Payment Schedule & 3-Corridor Dossier Configuration
 *
 * All estimator figures are synchronized with financials/AL-Resilient-Land-Financial-Model-v2.xlsx
 * (exact 2026 NSW & QLD non-residential transfer duty brackets and statutory residency pathways).
 */
window.BRAND_CONFIG = {
  activeBrand: "Headwater Reserve",
  descriptor: "Collective Rural Land Acquisition",
  email: "support@headwaterreserve.com",
  coordinates: "AUSTRALIA · SOUTH COAST NSW, SOUTHERN NSW & REGIONAL QLD",
  depositAmountAud: 500,

  // Live Formspree endpoint ("Headwater Reserve - Support" -> garethhorry@palinome.com -> Headwater Reserve - Support label)
  webhookUrl: "https://formspree.io/f/xvkrqaqb",
  stripeDepositUrl: "",

  // Headline framing variants for outreach testing (?angle=thesis or ?angle=residency)
  angles: {
    thesis: {
      id: "thesis",
      label: "Angle A · Land Now, AI/Robotics Build Later",
      eyebrow: "COLLECTIVE LAND ACQUISITION · AUSTRALIA",
      headline: "Buy premium land together now. Wait for AI and robotics to build your country getaway.",
      subheadline:
        "Pool 10–24 Australian households to buy water-secure rural land debt-free with a verified lawful right to reside — then defer house construction until AI and robotics bring build costs down.",
      primaryCta: "Join Buyer Pool ($500 Refundable)",
      secondaryCta: "Free Principles Pack & Zoom Q&A"
    },
    residency: {
      id: "residency",
      label: "Angle B · Legal Right to Reside on Real Land",
      eyebrow: "ENFORCEABLE LAND OWNERSHIP · NSW & QLD CORRIDORS",
      headline: "Real land ownership and a legal right to live on it — without buying a farm alone.",
      subheadline:
        "Weekend farm-stay clubs give you zero title and no right to live on the land. Co-buy water-secure country debt-free with a town-planner-verified residency pathway, and wait for AI and robotics to lower build costs.",
      primaryCta: "Join Buyer Pool ($500 Refundable)",
      secondaryCta: "Free Principles Pack & Zoom Q&A"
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
      holdingNote: "Est. ~$1,120/yr base levy (agisted under NSW s10AA exemption)",
      residencyPathway: "Pre-Zoned R5 / Rural Residential Cluster or Stalled DA-Approved Subdivision (Individual Torrens)"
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
      holdingNote: "Est. ~$206/yr base levy, or $0 land tax on individual R5 Torrens lots",
      residencyPathway: "Wholesale DA-Approved Subdivision, R5 + Adjoining Grazing Hybrid, or Verified Multi-Lot Torrens"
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
      holdingNote: "Est. ~$0/yr net base levy via agistment (drought stress shown per dossier)",
      residencyPathway: "QLD Rural Residential Englobo, Approved Subdivision, or Community Title Scheme (CTS)"
    }
  },

  // Three Calibrated Benchmark Dossiers Aligned to Statutory AU Residency Pathways
  sampleDossiers: [
    {
      code: "CORRIDOR A · SOUTH COAST NSW",
      corridorValue: "South Coast NSW (Bega / Eurobodalla RLSC)",
      ctaLabel: "Signal Interest: South Coast NSW →",
      region: "Bega Valley / Eurobodalla · 850–1,050 mm rainfall · ~2.5 hrs Canberra",
      title: "90 ha Cleared Valley Holding (Subject-to-DA Option)",
      capacity: "10–12 Households",
      landShareEst: "~$132,600 / household (all-in)",
      exchangeEst: "~$12,083 (10% on DA clearance)",
      pathway: "NSW Schedule 5 Rural Land Sharing Community — strictly Subject-to-DA & RFS option",
      holdingPlan: "Local cattle agistment (~$150–$400/HH/yr base levy)",
      devPlan: "Minimal physical commencement locks in approval; hold 78 ha grazing commons until build trigger"
    },
    {
      code: "CORRIDOR B · SOUTHERN NSW",
      corridorValue: "Southern NSW (3.5-5 hrs from Melbourne)",
      ctaLabel: "Signal Interest: Southern NSW →",
      region: "Upper Murray / Tablelands · 3.5–4.5 hrs from Melbourne",
      title: "Pre-Approved Rural Subdivision or R5 + Grazing Hybrid",
      capacity: "10–16 Households",
      landShareEst: "$132k–$148k / household (all-in)",
      exchangeEst: "~$12k–$13.4k (10% exchange)",
      pathway: "Wholesale DA-approved subdivision or zoned R5 Large Lot Residential + adjoining grazing (individual Torrens)",
      holdingPlan: "$0 NSW land tax on individual lots (<$1.075M threshold) + grazing lease on shared paddock",
      devPlan: "Individual 1–2 ha off-grid house lots + shared creek/grazing commons; defer house builds"
    },
    {
      code: "CORRIDOR C · REGIONAL QLD",
      corridorValue: "Regional Queensland (Subtropical)",
      ctaLabel: "Signal Interest: Regional QLD →",
      region: "Gympie Hinterland / South Burnett · 2–2.5 hrs Brisbane",
      title: "Rural Residential Englobo / Approved Precinct Holding",
      capacity: "16–24 Households",
      landShareEst: "$140k–$156k / household (all-in)",
      exchangeEst: "~$13k–$14.2k (10% exchange)",
      pathway: "Zoned QLD Rural Residential (0.3–2 ha off-grid lots) or approved subdivision bought wholesale in one line",
      holdingPlan: "Subtropical cattle agistment on common balance land (~$0–$350/HH/yr base levy)",
      devPlan: "Elevated ridge-line off-grid lots + shared catchment and food forest; defer house builds"
    }
  ]
};
