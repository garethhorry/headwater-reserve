(function () {
  "use strict";

  const cfg = window.BRAND_CONFIG;
  if (!cfg) return;

  const STORAGE_KEY = "resilient_land_buyer_pool_v2";
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const params = new URLSearchParams(window.location.search);

  let activeAngle = params.get("angle") === "residency" ? "residency" : "thesis";
  const activeBrand = cfg.activeBrand;
  let activeProfile = "midscale";
  let currentStep = 1;
  let modalSource = "direct";

  const utmMeta = {
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
    referrer: document.referrer || ""
  };

  const fmtAud = (n) => "$" + Math.round(n).toLocaleString("en-AU");

  /* ------------------------------------------------------------------------
     1. Brand & Angle Application
     ------------------------------------------------------------------------ */
  function applyBrand(name) {
    if (document.body.dataset.page !== "subpage") {
      document.title = `${name} — ${cfg.descriptor}`;
    }
    document.querySelectorAll("[data-brand-name]").forEach((el) => {
      el.textContent = name;
    });
    document.querySelectorAll("[data-brand-descriptor]").forEach((el) => {
      el.textContent = cfg.descriptor;
    });
    const emailLink = document.getElementById("footerEmailLink");
    if (emailLink) {
      emailLink.textContent = cfg.email;
      emailLink.href = `mailto:${cfg.email}`;
    }
  }

  function applyAngle(angleKey) {
    const angle = cfg.angles[angleKey] || cfg.angles.thesis;
    activeAngle = angle.id;
    const set = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    set("heroEyebrow", angle.eyebrow);
    set("heroHeadline", angle.headline);
    set("heroSubheadline", angle.subheadline);
    set("heroPrimaryCta", angle.primaryCta);
    set("heroSecondaryCta", angle.secondaryCta);
  }

  /* ------------------------------------------------------------------------
     2. Interactive Upfront Payment Estimator (Exact 2026 Reconciliation)
     ------------------------------------------------------------------------ */
  function renderEstimator(profileKey) {
    const p = cfg.propertyProfiles[profileKey] || cfg.propertyProfiles.midscale;
    activeProfile = p.id;

    document.querySelectorAll("[data-profile]").forEach((btn) => {
      const match = btn.getAttribute("data-profile") === p.id;
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-selected", String(match));
    });

    const facilitationTotal = p.totalPurchasePrice * p.facilitationFeePct;
    const totalAcquisitionCost =
      p.totalPurchasePrice +
      p.exactTransferDutyTotal +
      p.legalAndPlanningDdTotal +
      facilitationTotal;

    const totalAllIn = Math.round(totalAcquisitionCost / p.households);
    const rawShare = p.totalPurchasePrice / p.households;
    const dutyAndLegalPerHh = Math.round(
      (p.exactTransferDutyTotal + p.legalAndPlanningDdTotal) / p.households
    );
    const facilitationPerHh = Math.round(facilitationTotal / p.households);

    const stage1 = p.stage1Deposit;
    const stage2 = p.stage2DdFee;
    const stage3 = Math.round(rawShare * 0.1);
    // Stage 4 explicitly nets out credited Stage 1 & Stage 2 deposits so Stages 1+2+3+4 === totalAllIn
    const stage4Net = totalAllIn - stage1 - stage2 - stage3;

    const breakdownEl = document.getElementById("calcBreakdown");
    const summaryEl = document.getElementById("calcSummary");

    if (breakdownEl) {
      breakdownEl.innerHTML = `
        <div class="calc-line">
          <div>
            Stage 1 · Interest Confirmation Deposit
            <small>Unique Receipt ID · Immediately refundable pre-opt-in (less gateway fee only)</small>
          </div>
          <strong>${fmtAud(stage1)}</strong>
        </div>
        <div class="calc-line">
          <div>
            Stage 2 · Property Due Diligence &amp; Option Fee
            <small>Opt-in only · Credited in full at settlement</small>
          </div>
          <strong>${fmtAud(stage2)}</strong>
        </div>
        <div class="calc-line">
          <div>
            Stage 3 · 10% Contract Exchange Deposit
            <small>1/${p.households} of ${fmtAud(p.totalPurchasePrice)} land price · Paid to solicitor trust</small>
          </div>
          <strong>${fmtAud(stage3)}</strong>
        </div>
        <div class="calc-line">
          <div>
            Stage 4 · Net Settlement Balance (Incl. Duty, Legal &amp; 4% Fee)
            <small>90% land + est. duty/legal (${fmtAud(dutyAndLegalPerHh)}) + 4% fee (${fmtAud(facilitationPerHh)}) − Stages 1 &amp; 2 (${fmtAud(stage1 + stage2)})</small>
          </div>
          <strong>${fmtAud(stage4Net)}</strong>
        </div>
        <div class="calc-line calc-line--total">
          <div>
            Total Stages 1–4 · All-In Land Acquisition Share
            <small>Exact sum of Stages 1–4 per household · Zero syndicate debt</small>
          </div>
          <strong>${fmtAud(totalAllIn)}</strong>
        </div>
        <div class="calc-line">
          <div>
            Stage 5 · Construction Capital Called Today
            <small>${p.holdingNote}</small>
          </div>
          <strong>$0 today</strong>
        </div>
      `;
    }

    if (summaryEl) {
      summaryEl.innerHTML = `
        <div class="calc-summary__row">
          <span>Illustrative Parcel</span>
          <strong>${p.hectares} · ${p.households} Households</strong>
        </div>
        <div class="calc-summary__row">
          <span>Target Corridor</span>
          <strong>${p.region.split("(")[0].trim()}</strong>
        </div>
        <div class="calc-summary__row">
          <span>Base Holding Levy (Est.)</span>
          <strong>${p.estAnnualHoldingBase === 0 ? "$0/yr (Agisted)" : fmtAud(p.estAnnualHoldingBase) + "/yr"}</strong>
        </div>
        <div class="calc-summary__highlight">
          <span class="eyebrow">ALL-IN LAND ACQUISITION / HOUSEHOLD</span>
          <strong>${fmtAud(totalAllIn)}</strong>
          <p>
            <strong>${p.residencyPathway}.</strong> Only ${fmtAud(stage1)} (refundable, less gateway fee) is requested once custody opens.
          </p>
          <div class="calc-summary__actions">
            <button
              type="button"
              class="btn btn--primary btn--full"
              data-open-modal="deposit"
              data-source="estimator-${p.id}-deposit"
            >
              Join Buyer Pool (${fmtAud(stage1)} Refundable)
            </button>
            <button
              type="button"
              class="btn btn--outline btn--full"
              data-open-modal="briefing"
              data-source="estimator-${p.id}-briefing"
            >
              Free Principles Pack &amp; Zoom Q&amp;A
            </button>
          </div>
        </div>
      `;
    }
  }

  /* ------------------------------------------------------------------------
     3. Three Statutory-Checked Corridor Dossiers (With Pre-Select CTAs)
     ------------------------------------------------------------------------ */
  function renderSampleDossiers() {
    const grid = document.getElementById("dossierGrid");
    if (!grid || !cfg.sampleDossiers) return;

    grid.innerHTML = cfg.sampleDossiers
      .map(
        (d, idx) => `
          <article class="site-card ${idx === 1 ? "site-card--active" : ""}">
            <div class="site-card__top">
              <span class="status-dot">${d.code}</span>
            </div>
            <h3>${d.title}</h3>
            <p class="site-card__region">${d.region}</p>
            <dl class="site-specs">
              <div>
                <dt>Tailored Cohort Size</dt>
                <dd>${d.capacity}</dd>
              </div>
              <div>
                <dt>All-In Land Share</dt>
                <dd>${d.landShareEst}</dd>
              </div>
              <div>
                <dt>10% Exchange Deposit</dt>
                <dd>${d.exchangeEst}</dd>
              </div>
              <div class="site-specs__full">
                <dt>Verified Statutory Residency Pathway</dt>
                <dd>${d.pathway}</dd>
              </div>
              <div class="site-specs__full">
                <dt>Holding-Phase Stewardship</dt>
                <dd>${d.holdingPlan}</dd>
              </div>
              <div class="site-specs__full">
                <dt>Envisaged Deferred Development Plan</dt>
                <dd>${d.devPlan}</dd>
              </div>
            </dl>
            <div class="site-card__footer">
              <button
                type="button"
                class="btn btn--ghost-light btn--sm btn--full"
                data-open-modal="briefing"
                data-corridor="${d.corridorValue}"
                data-source="dossier-${idx + 1}"
              >
                ${d.ctaLabel}
              </button>
            </div>
          </article>
        `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     4. Mobile & Tablet Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNavDrawer = document.getElementById("mobileNavDrawer");

  function setMobileMenu(open) {
    if (!mobileMenuBtn || !mobileNavDrawer) return;
    mobileNavDrawer.hidden = !open;
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    mobileMenuBtn.classList.toggle("is-open", open);
  }

  if (mobileMenuBtn && mobileNavDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      setMobileMenu(mobileNavDrawer.hidden);
    });

    mobileNavDrawer.addEventListener("click", (e) => {
      if (e.target.closest("a") || e.target.closest("button")) {
        setMobileMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Compact 2-Step Interest & Briefing Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("applyModal");
  const formState = document.getElementById("modalFormState");
  const successState = document.getElementById("modalSuccessState");
  const form = document.getElementById("interestForm");
  const formStep1 = document.getElementById("formStep1");
  const formStep2 = document.getElementById("formStep2");
  const formErrorStep1 = document.getElementById("formErrorStep1");
  const formError = document.getElementById("formError");
  const modalEyebrow = document.getElementById("modalEyebrow");
  const modalTitle = document.getElementById("modalTitle");
  const modalIntro = document.getElementById("modalIntro");
  const stepDot1 = document.getElementById("stepDot1");
  const stepDot2 = document.getElementById("stepDot2");
  const submitBtn = document.getElementById("submitInterestBtn");

  function getSelectedIntent() {
    if (!form) return "confirm_500_deposit";
    const checked = form.querySelector('input[name="depositConfirm"]:checked');
    return checked ? checked.value : "confirm_500_deposit";
  }

  function syncIntentCopy() {
    const isBriefing = getSelectedIntent() === "briefing_first";
    if (modalTitle) {
      modalTitle.textContent = isBriefing
        ? "Get the Principles Pack & Zoom Invite"
        : "Join the Verified Buyer Pool";
    }
    if (modalIntro) {
      modalIntro.textContent = isBriefing
        ? "Get our full Scheme Principles Pack and an invite to the next live Zoom Q&A — free, zero obligation."
        : "Tell us your target corridor and budget so we cycle matched properties.";
    }
    if (submitBtn && !submitBtn.disabled) {
      submitBtn.textContent = isBriefing
        ? "Request Principles Pack & Briefing Invite"
        : "Confirm Interest & Join Buyer Pool";
    }
  }

  function setModalStep(step) {
    currentStep = step;
    if (formStep1) formStep1.hidden = step !== 1;
    if (formStep2) formStep2.hidden = step !== 2;
    if (stepDot1) stepDot1.classList.toggle("is-active", step === 1);
    if (stepDot2) stepDot2.classList.toggle("is-active", step === 2);
    if (modalEyebrow) {
      modalEyebrow.textContent =
        step === 1
          ? "STEP 1 OF 2 · REGISTER INTEREST"
          : "STEP 2 OF 2 · BUDGET & STRUCTURING FIT";
    }
    if (formErrorStep1) formErrorStep1.hidden = true;
    if (formError) formError.hidden = true;
    syncIntentCopy();
  }

  function openModal(mode, preselectCorridor, source) {
    if (!modal) return;
    modalSource = source || "direct";

    if (formState) formState.hidden = false;
    if (successState) successState.hidden = true;

    const targetValue = mode === "briefing" ? "briefing_first" : "confirm_500_deposit";
    if (form) {
      const radio = form.querySelector(`input[name="depositConfirm"][value="${targetValue}"]`);
      if (radio) radio.checked = true;
    }

    if (preselectCorridor) {
      const regionSelect = document.getElementById("preferredRegion");
      if (regionSelect) {
        const match = Array.from(regionSelect.options).find(
          (opt) => opt.value === preselectCorridor
        );
        if (match) regionSelect.value = preselectCorridor;
      }
    }

    setModalStep(1);

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const firstInput = document.getElementById("fullName");
    if (firstInput) setTimeout(() => firstInput.focus(), 60);
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function validateStep1() {
    const fullName = String(document.getElementById("fullName")?.value || "").trim();
    const email = String(document.getElementById("email")?.value || "").trim();
    const location = String(document.getElementById("location")?.value || "").trim();

    if (!fullName || !EMAIL_REGEX.test(email) || !location) {
      if (formErrorStep1) {
        formErrorStep1.textContent =
          "Please enter your full name, a valid email address (e.g. name@domain.com.au), and your current city/state.";
        formErrorStep1.hidden = false;
      }
      return false;
    }

    if (formErrorStep1) formErrorStep1.hidden = true;
    return true;
  }

  function getSavedLeads() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveLeadLocally(record) {
    const leads = getSavedLeads();
    leads.push(record);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
    updateFounderLeadCount();
  }

  async function handleFormSubmit(e) {
    e.preventDefault();
    if (!form) return;

    if (!validateStep1()) {
      setModalStep(1);
      validateStep1();
      return;
    }

    const data = new FormData(form);
    const fullName = String(data.get("fullName") || "").trim();
    const email = String(data.get("email") || "").trim();
    const location = String(data.get("location") || "").trim();
    const intent = String(data.get("depositConfirm") || "confirm_500_deposit");
    const wantsDeposit = intent === "confirm_500_deposit";

    if (formError) formError.hidden = true;

    const record = {
      _subject: `[${activeBrand} · ${wantsDeposit ? "$500 Pool" : "Briefing"}] ${fullName} — ${String(data.get("landBudget") || "")} (${location})`,
      _replyto: email,
      timestamp: new Date().toISOString(),
      brand: activeBrand,
      angle: activeAngle,
      modalSource,
      utm_source: utmMeta.utm_source,
      utm_medium: utmMeta.utm_medium,
      utm_campaign: utmMeta.utm_campaign,
      referrer: utmMeta.referrer,
      fullName,
      email,
      location,
      preferredRegion: String(data.get("preferredRegion") || ""),
      landBudget: String(data.get("landBudget") || ""),
      investorStatus: String(data.get("investorStatus") || ""),
      horizon: String(data.get("horizon") || ""),
      depositConfirm: intent,
      notes: String(data.get("notes") || "").trim()
    };

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Submitting…";
    }

    saveLeadLocally(record);

    if (cfg.webhookUrl) {
      try {
        const res = await fetch(cfg.webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(record)
        });
        if (!res.ok) {
          throw new Error(`Submission returned HTTP ${res.status}`);
        }
      } catch (err) {
        console.warn("Webhook submission failed; lead preserved locally:", err);
        if (submitBtn) {
          submitBtn.disabled = false;
          syncIntentCopy();
        }
        if (formError) {
          formError.textContent = `Could not submit automatically right now — please try again or email ${cfg.email} directly.`;
          formError.hidden = false;
        }
        return;
      }
    }

    if (submitBtn) {
      submitBtn.disabled = false;
      syncIntentCopy();
    }

    if (formState) formState.hidden = true;
    if (successState) successState.hidden = false;

    const pill = document.getElementById("successPill");
    const heading = document.getElementById("successHeading");
    const body = document.getElementById("successBody");
    const nextBox = document.getElementById("successNextBox");
    const firstName = fullName.split(" ")[0];

    if (pill) {
      pill.textContent = wantsDeposit ? "BUYER POOL REGISTRATION RECEIVED" : "BRIEFING INVITE QUEUED";
    }

    if (heading) {
      heading.textContent = wantsDeposit
        ? `Thank you, ${firstName}. Your interest is logged.`
        : `Thank you, ${firstName}. Your Principles Pack & briefing invite are queued.`;
    }

    if (body) {
      body.textContent = wantsDeposit
        ? `We've recorded your target parameters (${record.preferredRegion} · ${record.landBudget}) for the ${activeBrand} verified buyer pool.`
        : `We've logged your corridor preference (${record.preferredRegion}) and will email your Scheme Principles Pack and next live Melbourne / National Zoom Q&A invite to ${record.email}.`;
    }

    if (nextBox) {
      const corridorParam = encodeURIComponent(record.preferredRegion || "Corridor #1");
      const questionMailto = `mailto:${cfg.email}?subject=${encodeURIComponent(
        `Zoom Q&A Question (${record.preferredRegion || "Headwater Reserve"})`
      )}&body=${encodeURIComponent(
        `Hi Gareth,\n\nI just registered (${wantsDeposit ? "Buyer Pool" : "Principles Pack & Zoom Q&A"}) for ${record.preferredRegion}. My #1 question for the next live Zoom Q&A is:\n\n`
      )}`;
      const bridgeButtons = `
        <div class="success-bridge-actions">
          <a href="land-tax-calculator.html" class="btn btn--primary btn--sm">
            Stress-Test NSW vs QLD Duty &amp; Land Tax →
          </a>
          <a href="about.html#founder-story" class="btn btn--outline btn--sm">
            Read Gareth's 2-Min Origin Story
          </a>
          <a href="${questionMailto}" class="btn btn--outline btn--sm">
            Pre-Submit a Zoom Q&amp;A Question
          </a>
        </div>
      `;

      if (wantsDeposit && cfg.stripeDepositUrl) {
        nextBox.innerHTML = `
          <strong>Complete Your Refundable ${fmtAud(cfg.depositAmountAud)} Deposit:</strong><br/>
          Lock your verified buyer-pool position below to receive cycled Property Dossiers and Envisaged Development Plans.<br/><br/>
          <a href="${cfg.stripeDepositUrl}" target="_blank" rel="noopener" class="btn btn--warm btn--sm">
            Place Refundable ${fmtAud(cfg.depositAmountAud)} Deposit →
          </a>
          ${bridgeButtons}
        `;
      } else if (wantsDeposit) {
        nextBox.innerHTML = `
          <strong>While your pack is on its way (next 48 hours from ${cfg.email}):</strong><br/>
          1. We'll email your Scheme Principles Pack, next Zoom Q&amp;A invite, and Stage 1 ${fmtAud(cfg.depositAmountAud)} deposit instructions once custody opens.<br/>
          2. Pass on any property or trigger an <strong>immediate single-use automated refund</strong> before opt-in (less gateway fees at cost; $0 Headwater admin fees).<br/>
          3. <strong>Recommended right now:</strong> stress-test NSW vs QLD transfer duty and drought holding levies or pre-submit your toughest question below.
          ${bridgeButtons}
        `;
      } else {
        nextBox.innerHTML = `
          <strong>While your Principles Pack arrives (within 48 hours from ${cfg.email}):</strong><br/>
          1. Check your inbox for your Scheme Principles Pack and next live Melbourne / National Zoom Q&amp;A invite.<br/>
          2. Bring any sharp questions on Australian legal structuring, NSW/QLD planning pathways, or raw-land financing.<br/>
          3. <strong>Recommended right now:</strong> compare NSW vs QLD stamp duty &amp; s10AA/s53 land-tax exemptions or send your #1 question ahead of the briefing.
          ${bridgeButtons}
        `;
      }
      void corridorParam;
    }

    form.reset();
    setModalStep(1);
  }

  /* ------------------------------------------------------------------------
     6. Founder Mode Controls (?founder=1)
     ------------------------------------------------------------------------ */
  function updateFounderLeadCount() {
    const el = document.getElementById("leadCount");
    if (el) el.textContent = String(getSavedLeads().length);
  }

  function exportLeadsCsv() {
    const leads = getSavedLeads();
    if (!leads.length) {
      alert("No local test submissions captured yet. Submit the registration form to test lead capture.");
      return;
    }
    const headers = Object.keys(leads[0]);
    const csvRows = [
      headers.join(","),
      ...leads.map((row) =>
        headers.map((h) => `"${String(row[h] || "").replace(/"/g, '""')}"`).join(",")
      )
    ];
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `buyer-pool-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function initFounderMode() {
    if (params.get("founder") !== "1") return;
    const bar = document.getElementById("founderBar");
    const angleSel = document.getElementById("founderAngleSelect");
    const exportBtn = document.getElementById("exportLeadsBtn");

    if (bar) bar.hidden = false;

    if (angleSel) {
      angleSel.value = activeAngle;
      angleSel.addEventListener("change", () => applyAngle(angleSel.value));
    }

    if (exportBtn) {
      exportBtn.addEventListener("click", exportLeadsCsv);
    }

    updateFounderLeadCount();
  }

  /* ------------------------------------------------------------------------
     7. Global Events & Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("click", (e) => {
    const modalTrigger = e.target.closest("[data-open-modal]");
    if (modalTrigger) {
      const mode = modalTrigger.getAttribute("data-open-modal") || "deposit";
      const corridor = modalTrigger.getAttribute("data-corridor") || "";
      const source = modalTrigger.getAttribute("data-source") || "direct";
      openModal(mode, corridor, source);
      return;
    }

    const profileTab = e.target.closest("[data-profile]");
    if (profileTab) {
      renderEstimator(profileTab.getAttribute("data-profile"));
      return;
    }

    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal && !modal.hidden) closeModal();
      if (mobileNavDrawer && !mobileNavDrawer.hidden) setMobileMenu(false);
    }
  });

  const nextStepBtn = document.getElementById("nextStepBtn");
  if (nextStepBtn) {
    nextStepBtn.addEventListener("click", () => {
      if (validateStep1()) {
        setModalStep(2);
        const budgetSelect = document.getElementById("landBudget");
        if (budgetSelect) setTimeout(() => budgetSelect.focus(), 50);
      }
    });
  }

  const prevStepBtn = document.getElementById("prevStepBtn");
  if (prevStepBtn) {
    prevStepBtn.addEventListener("click", () => {
      setModalStep(1);
    });
  }

  if (form) {
    form.addEventListener("change", (e) => {
      if (e.target && e.target.name === "depositConfirm") {
        syncIntentCopy();
      }
    });
    form.addEventListener("submit", handleFormSubmit);
  }

  const closeBtn = document.getElementById("closeModalBtn");
  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  const doneBtn = document.getElementById("doneModalBtn");
  if (doneBtn) doneBtn.addEventListener("click", closeModal);

  applyBrand(activeBrand);
  applyAngle(activeAngle);
  renderEstimator(activeProfile);
  renderSampleDossiers();
  initFounderMode();
})();
