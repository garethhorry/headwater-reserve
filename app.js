(function () {
  "use strict";

  const cfg = window.BRAND_CONFIG;
  if (!cfg) return;

  const STORAGE_KEY = "resilient_land_buyer_pool_v2";
  const params = new URLSearchParams(window.location.search);
  let activeAngle = params.get("angle") === "residency" ? "residency" : "thesis";
  let activeBrand = params.get("brand") || cfg.activeBrand;
  let activeProfile = "midscale";

  const fmtAud = (n) => "$" + Math.round(n).toLocaleString("en-AU");

  /* ------------------------------------------------------------------------
     1. Brand & Angle Application
     ------------------------------------------------------------------------ */
  function applyBrand(name) {
    activeBrand = name;
    document.title = `${name} — ${cfg.descriptor}`;
    document.querySelectorAll("[data-brand-name]").forEach((el) => {
      el.textContent = name;
    });
    document.querySelectorAll("[data-brand-descriptor]").forEach((el) => {
      el.textContent = cfg.descriptor;
    });
    const emailLink = document.getElementById("footerEmailLink");
    if (emailLink) {
      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "");
      const derivedEmail = name === cfg.activeBrand ? cfg.email : `interested@${slug}.com.au`;
      emailLink.textContent = derivedEmail;
      emailLink.href = `mailto:${derivedEmail}`;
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
     2. Interactive Upfront Payment Estimator (By Property Size)
     ------------------------------------------------------------------------ */
  function renderEstimator(profileKey) {
    const p = cfg.propertyProfiles[profileKey] || cfg.propertyProfiles.midscale;
    activeProfile = p.id;

    document.querySelectorAll("[data-profile]").forEach((btn) => {
      const match = btn.getAttribute("data-profile") === p.id;
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-selected", String(match));
    });

    const rawShare = p.totalPurchasePrice / p.households;
    const exchange10 = rawShare * 0.1;
    const settlement90 = rawShare * 0.9;
    const dutyAndLegal = rawShare * p.stampDutyAndLegalPct;
    const facilitation = rawShare * p.facilitationFeePct;
    const totalAllIn = rawShare + dutyAndLegal + facilitation;

    const breakdownEl = document.getElementById("calcBreakdown");
    const summaryEl = document.getElementById("calcSummary");

    if (breakdownEl) {
      breakdownEl.innerHTML = `
        <div class="calc-line">
          <div>
            Stage 1 · Interest Confirmation Deposit
            <small>Paid to join verified buyer pool · 100% refundable prior to opting into a property</small>
          </div>
          <strong>${fmtAud(p.stage1Deposit)}</strong>
        </div>
        <div class="calc-line">
          <div>
            Stage 2 · Property Due Diligence &amp; Option Fee
            <small>Paid ONLY when you opt into a cycled property &amp; cohort fills (town planning, water, legal SPV)</small>
          </div>
          <strong>${fmtAud(p.stage2DdFee)}</strong>
        </div>
        <div class="calc-line">
          <div>
            Stage 3 · 10% Contract Exchange Deposit
            <small>Paid to Solicitor's Statutory Trust Account on exchange (1/${p.households} of ${fmtAud(p.totalPurchasePrice)} land price)</small>
          </div>
          <strong>${fmtAud(exchange10)}</strong>
        </div>
        <div class="calc-line">
          <div>
            Stage 4 · 90% Settlement Balance + Est. Stamp Duty, Legal &amp; 4% Facilitation
            <small>Raw balance ${fmtAud(settlement90)} + est. duty/legal ${fmtAud(dutyAndLegal)} + facilitation ${fmtAud(facilitation)} (less credited deposits)</small>
          </div>
          <strong>${fmtAud(settlement90 + dutyAndLegal + facilitation)}</strong>
        </div>
        <div class="calc-line">
          <div>
            Stage 5 · Construction &amp; Development Capital Today
            <small>Deferred until AI &amp; robotics drop build costs · Est. net holding ~${fmtAud(p.estAnnualHoldingNet)}/yr after agistment</small>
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
          <span>Residency Pathway</span>
          <strong>Verified Pre-Purchase</strong>
        </div>
        <div class="calc-summary__highlight">
          <span class="eyebrow">EST. ALL-IN LAND ACQUISITION / HOUSEHOLD</span>
          <strong>${fmtAud(totalAllIn)}</strong>
          <p>
            <strong>${p.residencyPathway}.</strong> Only <strong>${fmtAud(p.stage1Deposit)} (fully refundable)</strong> is requested today to enter the verified property-cycling pool.
          </p>
          <button type="button" class="btn btn--primary btn--full" data-open-modal="deposit">
            Confirm Interest (${fmtAud(p.stage1Deposit)} Refundable)
          </button>
        </div>
      `;
    }
  }

  /* ------------------------------------------------------------------------
     3. Sample Cycled Property Dossiers
     ------------------------------------------------------------------------ */
  function renderSampleDossiers() {
    const grid = document.getElementById("dossierGrid");
    if (!grid || !cfg.sampleDossiers) return;

    grid.innerHTML = cfg.sampleDossiers
      .map(
        (d, idx) => `
          <article class="site-card ${idx === 0 ? "site-card--active" : ""}">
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
                <dt>Est. Land Share (All-In)</dt>
                <dd>${d.landShareEst}</dd>
              </div>
              <div>
                <dt>Est. 10% Exchange Deposit</dt>
                <dd>${d.exchangeEst}</dd>
              </div>
              <div>
                <dt>Legal Residency Pathway</dt>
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
          </article>
        `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     4. Interest Confirmation Modal & Lead Capture
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("applyModal");
  const formState = document.getElementById("modalFormState");
  const successState = document.getElementById("modalSuccessState");
  const form = document.getElementById("interestForm");
  const formError = document.getElementById("formError");

  function openModal() {
    if (!modal) return;
    if (formState) formState.hidden = false;
    if (successState) successState.hidden = true;
    if (formError) formError.hidden = true;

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

    const data = new FormData(form);
    const fullName = String(data.get("fullName") || "").trim();
    const email = String(data.get("email") || "").trim();
    const location = String(data.get("location") || "").trim();

    if (!fullName || !email || !email.includes("@") || !location) {
      if (formError) {
        formError.textContent = "Please complete your name, a valid email address, and your current city/state.";
        formError.hidden = false;
      }
      return;
    }

    if (formError) formError.hidden = true;

    const record = {
      _subject: `[${activeBrand} · Interested] ${fullName} — ${String(data.get("landBudget") || "")} (${location})`,
      _replyto: email,
      timestamp: new Date().toISOString(),
      brand: activeBrand,
      angle: activeAngle,
      fullName,
      email,
      location,
      preferredRegion: String(data.get("preferredRegion") || ""),
      landBudget: String(data.get("landBudget") || ""),
      investorStatus: String(data.get("investorStatus") || ""),
      horizon: String(data.get("horizon") || ""),
      depositConfirm: String(data.get("depositConfirm") || ""),
      notes: String(data.get("notes") || "").trim()
    };

    const submitBtn = document.getElementById("submitInterestBtn");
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
          submitBtn.textContent = "Confirm Interest & Join Buyer Pool";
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
      submitBtn.textContent = "Confirm Interest & Join Buyer Pool";
    }

    if (formState) formState.hidden = true;
    if (successState) successState.hidden = false;

    const heading = document.getElementById("successHeading");
    const body = document.getElementById("successBody");
    const nextBox = document.getElementById("successNextBox");
    const wantsDeposit = record.depositConfirm === "confirm_500_deposit";

    if (heading) {
      heading.textContent = wantsDeposit
        ? `Thank you, ${fullName.split(" ")[0]}. Your interest is confirmed.`
        : `Thank you, ${fullName.split(" ")[0]}. Your briefing invite is queued.`;
    }

    if (body) {
      body.textContent = wantsDeposit
        ? `We've recorded your target parameters (${record.preferredRegion} · ${record.landBudget}) in the ${activeBrand} buyer pool.`
        : `We'll send the full Scheme Principles Pack and invite you to our next live Q&A briefing.`;
    }

    if (nextBox) {
      if (wantsDeposit && cfg.stripeDepositUrl) {
        nextBox.innerHTML = `
          <strong>Complete Your 100% Refundable ${fmtAud(cfg.depositAmountAud)} Deposit:</strong><br/>
          Lock your verified buyer-pool position below to receive cycled Property Dossiers and Envisaged Development Plans.<br/><br/>
          <a href="${cfg.stripeDepositUrl}" target="_blank" rel="noopener" class="btn btn--warm btn--sm">
            Place Refundable ${fmtAud(cfg.depositAmountAud)} Deposit →
          </a>
        `;
      } else if (!cfg.webhookUrl) {
        const mailBody = [
          `Name: ${record.fullName}`,
          `Email: ${record.email}`,
          `Location: ${record.location}`,
          `Preferred Corridor: ${record.preferredRegion}`,
          `Target Raw Land Budget: ${record.landBudget}`,
          `s708 / Ownership Preference: ${record.investorStatus}`,
          `Residency Horizon: ${record.horizon}`,
          `Stage 1 Choice: ${wantsDeposit ? "Confirm Interest ($500 Fully Refundable Deposit)" : "Attend Founder Briefing First"}`,
          record.notes ? `Notes: ${record.notes}` : ""
        ]
          .filter(Boolean)
          .join("\n");
        const mailtoHref = `mailto:${encodeURIComponent(cfg.email)}?subject=${encodeURIComponent(record._subject)}&body=${encodeURIComponent(mailBody)}`;
        nextBox.innerHTML = `
          <strong>Final Step — Send Your Confirmation Directly:</strong><br/>
          Click below to open a pre-filled confirmation email to <strong>${cfg.email}</strong> so we can log your spot and send Stage 1 refundable ${fmtAud(cfg.depositAmountAud)} deposit instructions.<br/><br/>
          <a href="${mailtoHref}" class="btn btn--warm btn--sm">
            Send Confirmation Email to ${cfg.email} →
          </a>
        `;
      } else {
        nextBox.innerHTML = `
          <strong>What happens next:</strong><br/>
          1. Within 48 hours we'll confirm your Stage 1 refundable ${fmtAud(cfg.depositAmountAud)} deposit instructions (held in a separate designated refund account) and share the full Scheme Principles Pack.<br/>
          2. Once sufficient verified members have confirmed interest, we begin cycling vetted Australian Property Dossiers &amp; Envisaged Development Plans matched to your corridor and budget.<br/>
          3. Pass freely on any property, or request a 100% instant refund of your ${fmtAud(cfg.depositAmountAud)} at any point prior to opting into a property.
        `;
      }
    }

    form.reset();
  }

  /* ------------------------------------------------------------------------
     5. Founder Mode Controls (?founder=1)
     ------------------------------------------------------------------------ */
  function updateFounderLeadCount() {
    const el = document.getElementById("leadCount");
    if (el) el.textContent = String(getSavedLeads().length);
  }

  function exportLeadsCsv() {
    const leads = getSavedLeads();
    if (!leads.length) {
      alert("No local test submissions captured yet. Submit the Confirm Interest form to test lead capture.");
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
    const brandSel = document.getElementById("founderBrandSelect");
    const angleSel = document.getElementById("founderAngleSelect");
    const exportBtn = document.getElementById("exportLeadsBtn");

    if (bar) bar.hidden = false;

    if (brandSel) {
      brandSel.innerHTML = cfg.brandOptions
        .map((b) => `<option value="${b}" ${b === activeBrand ? "selected" : ""}>${b}</option>`)
        .join("");
      brandSel.addEventListener("change", () => applyBrand(brandSel.value));
    }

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
     6. Global Events & Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("click", (e) => {
    const modalTrigger = e.target.closest("[data-open-modal]");
    if (modalTrigger) {
      openModal();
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
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });

  const closeBtn = document.getElementById("closeModalBtn");
  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  const doneBtn = document.getElementById("doneModalBtn");
  if (doneBtn) doneBtn.addEventListener("click", closeModal);

  if (form) form.addEventListener("submit", handleFormSubmit);

  applyBrand(activeBrand);
  applyAngle(activeAngle);
  renderEstimator(activeProfile);
  renderSampleDossiers();
  initFounderMode();
})();
