// Anthropic Resume Redactor · Live Animated Red Marker Engine, Inspector, Custom Paste & PNG Card Export
(function () {
  const { ROLES, SAMPLE_PASTES, analyzeCustomResume } = window.REDACTOR_DATA;
  const AUDIO = window.RedactorAudio;

  // Quick featured pills on hero
  const FEATURED_IDS = [
    "swe", "copywriter", "data-analyst", "marketing", "pm", "lawyer",
    "finance", "support", "ux-designer", "accountant", "sdr", "recruiter",
    "nurse", "electrician"
  ];

  let currentRole = ROLES[0];
  let selectedBulletIdx = 0;
  let viewMode = "redact"; // "redact" | "rewrite"
  let activeFilter = "all";
  let animTimers = [];
  let isAnimating = false;

  // DOM refs
  const quickPills = document.getElementById("quickPills");
  const roleSearch = document.getElementById("roleSearch");
  const searchDropdown = document.getElementById("searchDropdown");
  const jumpPasteBtn = document.getElementById("jumpPasteBtn");
  const sfxToggle = document.getElementById("sfxToggle");
  const sfxLabel = document.getElementById("sfxLabel");
  const randomRoleBtn = document.getElementById("randomRoleBtn");

  const dossierCode = document.getElementById("dossierCode");
  const btnModeRedact = document.getElementById("btnModeRedact");
  const btnModeRewrite = document.getElementById("btnModeRewrite");
  const replayMarkerBtn = document.getElementById("replayMarkerBtn");
  const exportPngBtn = document.getElementById("exportPngBtn");
  const shareXBtn = document.getElementById("shareXBtn");

  const resumeSheet = document.getElementById("resumeSheet");
  const markerPen = document.getElementById("markerPen");
  const verdictStamp = document.getElementById("verdictStamp");
  const stampMain = document.getElementById("stampMain");
  const stampSub = document.getElementById("stampSub");
  const paperExhibit = document.getElementById("paperExhibit");
  const paperModeBadge = document.getElementById("paperModeBadge");

  const cvName = document.getElementById("cvName");
  const cvRole = document.getElementById("cvRole");
  const cvLocation = document.getElementById("cvLocation");
  const cvEmail = document.getElementById("cvEmail");
  const cvSalary = document.getElementById("cvSalary");
  const cvCompany = document.getElementById("cvCompany");
  const cvTenure = document.getElementById("cvTenure");
  const cvBullets = document.getElementById("cvBullets");
  const cvSkills = document.getElementById("cvSkills");

  const auditBigPct = document.getElementById("auditBigPct");
  const auditVerdictPill = document.getElementById("auditVerdictPill");
  const barAuto = document.getElementById("barAuto");
  const barAug = document.getElementById("barAug");
  const barHum = document.getElementById("barHum");
  const cntAuto = document.getElementById("cntAuto");
  const cntAug = document.getElementById("cntAug");
  const cntHum = document.getElementById("cntHum");
  const mAei = document.getElementById("mAei");
  const auditSummary = document.getElementById("auditSummary");

  const inspOnet = document.getElementById("inspOnet");
  const inspStatusTag = document.getElementById("inspStatusTag");
  const inspQuote = document.getElementById("inspQuote");
  const inspWhy = document.getElementById("inspWhy");
  const inspRewrite = document.getElementById("inspRewrite");
  const copyRewriteBtn = document.getElementById("copyRewriteBtn");
  const toggleAllRewritesBtn = document.getElementById("toggleAllRewritesBtn");

  const pasteName = document.getElementById("pasteName");
  const pasteRole = document.getElementById("pasteRole");
  const pasteBullets = document.getElementById("pasteBullets");
  const runPasteAuditBtn = document.getElementById("runPasteAuditBtn");
  const clearPasteBtn = document.getElementById("clearPasteBtn");

  const rankFilters = document.getElementById("rankFilters");
  const rankTbody = document.getElementById("rankTbody");
  const toastEl = document.getElementById("toast");

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove("show"), 2300);
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function getStats(role) {
    const total = role.bullets.length;
    const auto = role.bullets.filter((b) => b.status === "auto").length;
    const aug = role.bullets.filter((b) => b.status === "augment").length;
    const hum = role.bullets.filter((b) => b.status === "human").length;
    const pct = Math.round((auto / total) * 100);
    return { total, auto, aug, hum, pct };
  }

  function clearAnimTimers() {
    animTimers.forEach((id) => clearTimeout(id));
    animTimers = [];
    isAnimating = false;
    markerPen.classList.remove("active");
  }

  function renderPills() {
    quickPills.innerHTML = "";
    FEATURED_IDS.forEach((id) => {
      const r = ROLES.find((x) => x.id === id);
      if (!r) return;
      const stats = getStats(r);
      const dotClass = stats.pct >= 65 ? "high" : stats.pct >= 35 ? "mid" : "low";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "role-pill" + (currentRole.id === r.id ? " active" : "");
      btn.innerHTML = `<span class="rp-dot ${dotClass}"></span><span>${escapeHtml(r.shortTitle)}</span>`;
      btn.addEventListener("click", () => selectRole(r, true));
      quickPills.appendChild(btn);
    });
  }

  function updateInspector(idx) {
    selectedBulletIdx = Math.max(0, Math.min(idx, currentRole.bullets.length - 1));
    const b = currentRole.bullets[selectedBulletIdx];

    // Highlight selected bullet row
    Array.from(cvBullets.children).forEach((li, i) => {
      li.classList.toggle("selected", i === selectedBulletIdx);
    });

    inspOnet.textContent = `${b.onet.toUpperCase()} · LINE #${selectedBulletIdx + 1}`;
    inspQuote.textContent = `"${b.text}"`;
    inspQuote.className = "insp-quote" + (b.status === "auto" ? " is-auto" : "");

    if (b.status === "auto") {
      inspStatusTag.className = "b-tag tag-auto";
      inspStatusTag.textContent = `CLAUDE · ${b.conf}% AUTO`;
    } else if (b.status === "augment") {
      inspStatusTag.className = "b-tag tag-augment";
      inspStatusTag.textContent = `AUGMENT · ${b.conf}%`;
    } else {
      inspStatusTag.className = "b-tag tag-human";
      inspStatusTag.textContent = `SURVIVED ✓`;
    }

    inspWhy.textContent = b.why;
    inspRewrite.textContent = b.rewrite;
  }

  function updateModeUI() {
    const isRw = viewMode === "rewrite";
    resumeSheet.classList.toggle("rewrite-mode", isRw);
    btnModeRedact.classList.toggle("active", !isRw);
    btnModeRewrite.classList.toggle("active", isRw);
    paperModeBadge.textContent = isRw ? "2027-PROOF EDITION" : "RED MARKER AUDIT";
    toggleAllRewritesBtn.textContent = isRw
      ? "← Back to Red-Marker Audit View"
      : "Apply All 2027-Proof Rewrites on Paper →";

    // Update verdict stamp cleanly in rewrite mode
    const stats = getStats(currentRole);
    verdictStamp.className = "verdict-stamp stamped";
    if (isRw) {
      verdictStamp.classList.add("tier-proof");
      stampMain.textContent = "2027-PROOF";
      stampSub.textContent = "HUMAN MOAT UPGRADED ✓";
    } else {
      verdictStamp.classList.add(`tier-${currentRole.verdictTier}`);
      stampMain.textContent = `${stats.pct}% REDACTED`;
      stampSub.textContent = `VERDICT: ${currentRole.verdictLabel}`;
    }

    // Sync margin pill labels between Redact vs 2027-Proof Rewrite mode
    Array.from(cvBullets.children).forEach((li, idx) => {
      const b = currentRole.bullets[idx];
      const tag = li.querySelector(".b-tag");
      if (!tag || !b) return;
      if (isRw) {
        tag.textContent = b.status === "human" ? "SURVIVED ✓" : "UPGRADED ✓";
      } else {
        tag.textContent = b.status === "auto"
          ? `CLAUDE · ${b.conf}%`
          : b.status === "augment"
          ? `AUGMENT · ${b.conf}%`
          : "SURVIVED ✓";
      }
    });
  }

  function buildMarkerBarsForLine(li) {
    const strokesEl = li.querySelector(".marker-strokes");
    const textEl = li.querySelector(".b-original");
    if (!strokesEl || !textEl) return;
    strokesEl.innerHTML = "";
    const wrapRect = li.querySelector(".b-text-wrap").getBoundingClientRect();
    const rects = Array.from(textEl.getClientRects()).filter((r) => r.width > 8);
    if (!rects.length) return;
    rects.forEach((r, idx) => {
      const bar = document.createElement("span");
      bar.className = "marker-bar";
      const topPx = r.top - wrapRect.top + r.height * 0.34;
      const leftPx = r.left - wrapRect.left - 3;
      const widthPx = Math.min(wrapRect.width + 6, r.width + 7);
      const tilt = (idx % 2 === 0 ? -0.55 : 0.45) + (Math.random() * 0.35 - 0.17);
      bar.style.top = `${topPx}px`;
      bar.style.left = `${leftPx}px`;
      bar.style.right = "auto";
      bar.style.width = `${widthPx}px`;
      bar.style.setProperty("--tilt", `${tilt.toFixed(2)}deg`);
      bar.style.transitionDelay = `${idx * 95}ms`;
      strokesEl.appendChild(bar);
    });
  }

  function rebuildAllMarkerBars() {
    Array.from(cvBullets.children).forEach((li) => {
      if (li.classList.contains("is-auto")) {
        buildMarkerBarsForLine(li);
      }
    });
  }

  function setRoleContent(role) {
    currentRole = role;
    const stats = getStats(role);

    dossierCode.textContent = `AUDIT // AEI-2027-${role.id.toUpperCase()}`;
    paperExhibit.textContent = `EXHIBIT A // ${role.category.toUpperCase()}`;
    cvName.textContent = role.candidate;
    cvRole.textContent = role.title;
    cvLocation.textContent = role.location;
    cvEmail.textContent = role.email;
    cvSalary.textContent = role.salary;
    cvCompany.textContent = role.company;
    cvTenure.textContent = role.tenure;

    // Bullets
    cvBullets.innerHTML = "";
    role.bullets.forEach((b, idx) => {
      const li = document.createElement("li");
      li.className = `cv-bullet is-${b.status}`;
      li.dataset.idx = String(idx);

      let tagHtml = "";
      if (b.status === "auto") {
        tagHtml = `<span class="b-tag tag-auto">CLAUDE · ${b.conf}%</span>`;
      } else if (b.status === "augment") {
        tagHtml = `<span class="b-tag tag-augment">AUGMENT · ${b.conf}%</span>`;
      } else {
        tagHtml = `<span class="b-tag tag-human">SURVIVED ✓</span>`;
      }

      const rewriteHtml = b.status !== "human"
        ? `<div class="b-rewrite-block"><span class="b-rewrite-label">✦ 2027-PROOF REWRITE</span><div>${escapeHtml(b.rewrite)}</div></div>`
        : "";

      li.innerHTML = `
        <span class="b-dot" aria-hidden="true"></span>
        <div class="b-text-wrap">
          <span class="b-original">${escapeHtml(b.text)}</span>
          <div class="marker-strokes" aria-hidden="true"></div>
          ${rewriteHtml}
        </div>
        ${tagHtml}
      `;
      li.addEventListener("click", () => updateInspector(idx));
      cvBullets.appendChild(li);
    });

    // Skills
    cvSkills.innerHTML = "";
    role.skills.forEach((sk) => {
      const span = document.createElement("span");
      span.className = "cv-skill" + (sk.status === "red" ? " sk-red" : sk.status === "green" ? " sk-green" : "");
      span.textContent = sk.name;
      cvSkills.appendChild(span);
    });

    // Right Audit Dossier
    const tierLevel = stats.pct >= 65 ? "high" : stats.pct >= 38 ? "mid" : "low";
    auditBigPct.textContent = `${stats.pct}%`;
    auditBigPct.className = `audit-big ${tierLevel}`;
    auditVerdictPill.textContent = `${stats.auto} OF ${stats.total} LINES REDACTED`;
    auditVerdictPill.className = `audit-badge ${tierLevel} mono`;

    const autoW = (stats.auto / stats.total) * 100;
    const augW = (stats.aug / stats.total) * 100;
    const humW = 100 - autoW - augW;
    barAuto.style.width = `${autoW}%`;
    barAug.style.width = `${augW}%`;
    barHum.style.width = `${humW}%`;

    cntAuto.textContent = `${stats.auto} ${stats.auto === 1 ? "line" : "lines"}`;
    cntAug.textContent = `${stats.aug} ${stats.aug === 1 ? "line" : "lines"}`;
    cntHum.textContent = `${stats.hum} ${stats.hum === 1 ? "line" : "lines"}`;
    mAei.textContent = `${role.aeiExposure.toFixed(1)}%`;
    auditSummary.textContent = role.summary;

    // Stamp values
    verdictStamp.className = `verdict-stamp tier-${role.verdictTier}`;
    stampMain.textContent = `${stats.pct}% REDACTED`;
    stampSub.textContent = `VERDICT: ${role.verdictLabel}`;

    // Share on X intent
    const xText = `Anthropic's AI redactor just crossed out ${stats.pct}% of a ${role.title} resume (${stats.auto}/${stats.total} lines automated by Claude, ${role.aeiExposure.toFixed(1)}% O*NET exposure)\n\ncheck how cooked your resume is:\nhttps://shredmycv.app`;
    shareXBtn.href = `https://x.com/intent/tweet?text=${encodeURIComponent(xText)}`;

    // Pick first auto bullet (or first bullet) for inspector
    const firstAuto = role.bullets.findIndex((b) => b.status === "auto");
    updateInspector(firstAuto >= 0 ? firstAuto : 0);

    // Measure & place marker strokes after layout
    requestAnimationFrame(() => rebuildAllMarkerBars());
    renderPills();
    renderRankings();
  }

  function runRedactionAnimation(withSound = true) {
    clearAnimTimers();
    viewMode = "redact";
    resumeSheet.classList.remove("rewrite-mode");
    btnModeRedact.classList.add("active");
    btnModeRewrite.classList.remove("active");
    paperModeBadge.textContent = "LIVE MARKER SCAN";
    toggleAllRewritesBtn.textContent = "Apply All 2027-Proof Rewrites on Paper →";

    const items = Array.from(cvBullets.children);
    items.forEach((li) => li.classList.remove("marked"));
    verdictStamp.classList.remove("stamped");
    resumeSheet.classList.remove("paper-shake");

    // Ensure strokes measured
    rebuildAllMarkerBars();

    isAnimating = true;
    const sheetRect = resumeSheet.getBoundingClientRect();
    let cursorMs = 110;

    items.forEach((li, idx) => {
      const b = currentRole.bullets[idx];
      const stepDelay = b.status === "auto" ? 270 : 120;

      const tId = setTimeout(() => {
        if (b.status === "auto") {
          const textWrap = li.querySelector(".b-text-wrap");
          const r = textWrap.getBoundingClientRect();
          const startX = r.left - sheetRect.left - 8;
          const endX = r.right - sheetRect.left - 24;
          const yPos = r.top - sheetRect.top - 64;

          markerPen.style.transition = "none";
          markerPen.style.transform = `translate(${startX}px, ${yPos}px)`;
          markerPen.classList.add("active");

          // Force reflow then glide marker across the bullet
          void markerPen.offsetWidth;
          markerPen.style.transition = "transform 0.24s cubic-bezier(0.22, 0.82, 0.36, 1)";
          markerPen.style.transform = `translate(${endX}px, ${yPos}px)`;

          li.classList.add("marked");
          if (withSound) AUDIO.playMarkerSwipe(0.22, 0.92 + (idx % 4) * 0.06);
        } else {
          li.classList.add("marked");
          if (withSound && b.status === "human") AUDIO.playSurviveTick();
        }
      }, cursorMs);

      animTimers.push(tId);
      cursorMs += stepDelay;
    });

    // Lift pen & SLAM verdict stamp
    const finishId = setTimeout(() => {
      markerPen.classList.remove("active");
      verdictStamp.classList.add("stamped");
      resumeSheet.classList.add("paper-shake");
      if (withSound) AUDIO.playStampThunk();
      isAnimating = false;
      const cleanShake = setTimeout(() => resumeSheet.classList.remove("paper-shake"), 320);
      animTimers.push(cleanShake);
    }, cursorMs + 90);
    animTimers.push(finishId);
  }

  function applyInstantMarked() {
    clearAnimTimers();
    rebuildAllMarkerBars();
    Array.from(cvBullets.children).forEach((li) => li.classList.add("marked"));
    verdictStamp.classList.add("stamped");
    updateModeUI();
  }

  function selectRole(role, animate = true) {
    setRoleContent(role);
    if (animate) {
      requestAnimationFrame(() => runRedactionAnimation(true));
    } else {
      requestAnimationFrame(() => applyInstantMarked());
    }
  }

  // Search dropdown
  function renderDropdown(query) {
    const q = query.trim().toLowerCase();
    const matches = ROLES.filter((r) =>
      !q ||
      r.title.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q) ||
      r.skills.some((s) => s.name.toLowerCase().includes(q))
    );
    if (!matches.length) {
      searchDropdown.innerHTML = `<div class="sd-item"><div><div class="sd-title">No built-in role found</div><div class="sd-meta">Use "Paste My Resume" to scan any custom job title</div></div></div>`;
    } else {
      searchDropdown.innerHTML = matches.map((r) => {
        const s = getStats(r);
        const cls = s.pct >= 65 ? "tag-auto" : s.pct >= 35 ? "tag-augment" : "tag-human";
        return `
          <button class="sd-item" type="button" data-role-id="${r.id}">
            <div>
              <div class="sd-title">${escapeHtml(r.title)}</div>
              <div class="sd-meta">${escapeHtml(r.category)} · ${escapeHtml(r.salary)}</div>
            </div>
            <span class="sd-pct b-tag ${cls}" style="opacity:1;transform:none;">${s.pct}% REDACTED</span>
          </button>
        `;
      }).join("");
      searchDropdown.querySelectorAll("[data-role-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const found = ROLES.find((x) => x.id === btn.dataset.roleId);
          if (found) {
            roleSearch.value = "";
            searchDropdown.classList.add("hidden");
            selectRole(found, true);
          }
        });
      });
    }
    searchDropdown.classList.remove("hidden");
  }

  roleSearch.addEventListener("focus", () => renderDropdown(roleSearch.value));
  roleSearch.addEventListener("input", () => renderDropdown(roleSearch.value));
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-shell")) {
      searchDropdown.classList.add("hidden");
    }
  });

  // Rankings table
  function renderRankings() {
    let list = [...ROLES].sort((a, b) => b.aeiExposure - a.aeiExposure);
    if (activeFilter === "cooked") {
      list = list.filter((r) => r.verdictTier === "cooked" || getStats(r).pct >= 70);
    } else if (activeFilter === "proof") {
      list = list.filter((r) => r.verdictTier === "proof" || getStats(r).pct <= 25);
    } else if (activeFilter !== "all") {
      list = list.filter((r) => r.category === activeFilter);
    }

    rankTbody.innerHTML = list.map((r, i) => {
      const s = getStats(r);
      const autoW = (s.auto / s.total) * 100;
      const augW = (s.aug / s.total) * 100;
      const humW = 100 - autoW - augW;
      const activeCls = currentRole.id === r.id ? "active-row" : "";
      return `
        <tr class="${activeCls}" data-role-id="${r.id}">
          <td class="mono" style="color:var(--muted);font-weight:700;">#${i + 1}</td>
          <td>
            <div class="rt-role">${escapeHtml(r.title)}</div>
            <div class="rt-cat">${escapeHtml(r.category)} · ${escapeHtml(r.salary)}</div>
          </td>
          <td class="mono" style="font-weight:800;color:${s.pct >= 65 ? "var(--red)" : s.pct <= 25 ? "var(--green)" : "var(--terra-hi)"};">${s.pct}% (${s.auto}/${s.total})</td>
          <td class="mono" style="font-weight:700;">${r.aeiExposure.toFixed(1)}%</td>
          <td>
            <div class="rt-mini-bar">
              <div style="width:${autoW}%;background:var(--red);"></div>
              <div style="width:${augW}%;background:var(--terra);"></div>
              <div style="width:${humW}%;background:var(--green-hi);"></div>
            </div>
          </td>
          <td><span class="rt-stamp ${r.verdictTier}">${escapeHtml(r.verdictLabel)}</span></td>
        </tr>
      `;
    }).join("");

    rankTbody.querySelectorAll("tr[data-role-id]").forEach((tr) => {
      tr.addEventListener("click", () => {
        const found = ROLES.find((x) => x.id === tr.dataset.roleId);
        if (found) {
          document.getElementById("redactorDesk").scrollIntoView({ behavior: "smooth", block: "start" });
          selectRole(found, true);
        }
      });
    });
  }

  rankFilters.querySelectorAll(".rf-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      rankFilters.querySelectorAll(".rf-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      renderRankings();
    });
  });

  // Mode buttons
  function setMode(nextMode) {
    if (viewMode === nextMode) return;
    clearAnimTimers();
    viewMode = nextMode;
    Array.from(cvBullets.children).forEach((li) => li.classList.add("marked"));
    AUDIO.playPaperFlip();
    updateModeUI();
  }
  btnModeRedact.addEventListener("click", () => setMode("redact"));
  btnModeRewrite.addEventListener("click", () => setMode("rewrite"));
  toggleAllRewritesBtn.addEventListener("click", () => setMode(viewMode === "redact" ? "rewrite" : "redact"));

  // Replay animation
  replayMarkerBtn.addEventListener("click", () => runRedactionAnimation(true));

  // Random role
  randomRoleBtn.addEventListener("click", () => {
    const others = ROLES.filter((r) => r.id !== currentRole.id);
    const pick = others[Math.floor(Math.random() * others.length)];
    selectRole(pick, true);
  });

  // Audio toggle
  sfxToggle.addEventListener("click", () => {
    const next = !AUDIO.isEnabled();
    AUDIO.setEnabled(next);
    sfxToggle.classList.toggle("muted", !next);
    sfxLabel.textContent = next ? "MARKER SFX" : "SFX MUTED";
  });

  // Copy focused rewrite
  copyRewriteBtn.addEventListener("click", () => {
    const text = currentRole.bullets[selectedBulletIdx]?.rewrite || "";
    if (!text) return;
    navigator.clipboard?.writeText(text).then(() => {
      showToast("Copied 2027-Proof bullet ✓");
    }).catch(() => {
      showToast("Ready to paste ✓");
    });
  });

  // Paste your resume flow
  jumpPasteBtn.addEventListener("click", () => {
    document.getElementById("pasteSection").scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => pasteBullets.focus(), 350);
  });

  document.querySelectorAll(".sample-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const s = SAMPLE_PASTES[btn.dataset.sample];
      if (!s) return;
      pasteName.value = s.name;
      pasteRole.value = s.role;
      pasteBullets.value = s.text;
      showToast(`Loaded ${s.role} sample`);
    });
  });

  clearPasteBtn.addEventListener("click", () => {
    pasteName.value = "";
    pasteRole.value = "";
    pasteBullets.value = "";
  });

  runPasteAuditBtn.addEventListener("click", () => {
    if (!pasteBullets.value.trim()) {
      const s = SAMPLE_PASTES.juniorDev;
      pasteName.value = s.name;
      pasteRole.value = s.role;
      pasteBullets.value = s.text;
    }
    const custom = analyzeCustomResume(pasteName.value, pasteRole.value, pasteBullets.value);
    document.getElementById("redactorDesk").scrollIntoView({ behavior: "smooth", block: "start" });
    selectRole(custom, true);
    showToast("Redacted your resume locally ✓");
  });

  // High-DPI 1200x675 Redacted Resume PNG Card Export
  function exportRedactedPng() {
    const stats = getStats(currentRole);
    const W = 1200;
    const H = 675;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    // Warm archival desk background + subtle grid
    ctx.fillStyle = "#F4EFE6";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(20, 20, 19, 0.05)";
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 28) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 28) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    // Paper sheet
    ctx.save();
    ctx.shadowColor = "rgba(20,20,19,0.14)";
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 12;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(54, 42, 748, 590);
    ctx.restore();
    ctx.strokeStyle = "#CFC7B7";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(54, 42, 748, 590);

    // Header on paper
    ctx.fillStyle = "#8C8579";
    ctx.font = "700 12px 'JetBrains Mono', monospace";
    ctx.fillText("ANTHROPIC ECONOMIC INDEX · 2027 RESUME AUDIT", 86, 78);

    ctx.fillStyle = "#141413";
    ctx.font = "700 34px Georgia, serif";
    ctx.fillText(currentRole.title, 86, 122);

    ctx.fillStyle = "#B84A24";
    ctx.font = "700 16px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(`${currentRole.candidate}  ·  ${currentRole.salary}`, 86, 148);

    ctx.strokeStyle = "#141413";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(86, 166);
    ctx.lineTo(770, 166);
    ctx.stroke();

    // Bullets with physical red marker bars
    let y = 202;
    currentRole.bullets.slice(0, 7).forEach((b, idx) => {
      const text = b.text.length > 74 ? b.text.slice(0, 73) + "..." : b.text;
      ctx.fillStyle = b.status === "auto" ? "#C81E1E" : b.status === "human" ? "#15803D" : "#D96B43";
      ctx.beginPath();
      ctx.arc(93, y - 5, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = b.status === "auto" ? "#6C675E" : b.status === "human" ? "#143621" : "#1F1E1C";
      ctx.font = "500 16px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(text, 108, y);

      if (b.status === "auto") {
        const tw = Math.min(585, ctx.measureText(text).width + 10);
        ctx.save();
        ctx.translate(104, y - 9);
        ctx.rotate((idx % 2 === 0 ? -0.45 : 0.35) * Math.PI / 180);
        ctx.fillStyle = "rgba(210, 28, 28, 0.80)";
        ctx.fillRect(0, 0, tw, 12);
        ctx.restore();
      } else if (b.status === "human") {
        ctx.fillStyle = "#15803D";
        ctx.font = "700 11px 'JetBrains Mono', monospace";
        ctx.fillText("SURVIVED ✓", 698, y - 1);
      }
      y += 56;
    });

    // Stamp on paper
    ctx.save();
    ctx.translate(650, 128);
    ctx.rotate(-0.13);
    const stampColor = currentRole.verdictTier === "proof" ? "#15803D" : currentRole.verdictTier === "cooked" ? "#B91C1C" : "#C2410C";
    ctx.fillStyle = "rgba(255,255,255,0.92)";
    ctx.fillRect(-118, -36, 236, 72);
    ctx.strokeStyle = stampColor;
    ctx.lineWidth = 4;
    ctx.strokeRect(-118, -36, 236, 72);
    ctx.fillStyle = stampColor;
    ctx.textAlign = "center";
    ctx.font = "800 22px 'JetBrains Mono', monospace";
    ctx.fillText(`${stats.pct}% REDACTED`, 0, 2);
    ctx.font = "700 12px 'JetBrains Mono', monospace";
    ctx.fillText(`VERDICT: ${currentRole.verdictLabel}`, 0, 22);
    ctx.restore();

    // Right Dossier Summary Card
    ctx.fillStyle = "#FAF6EC";
    ctx.fillRect(834, 42, 312, 590);
    ctx.strokeStyle = "#141413";
    ctx.lineWidth = 2;
    ctx.strokeRect(834, 42, 312, 590);

    ctx.fillStyle = "#B84A24";
    ctx.font = "700 12px 'JetBrains Mono', monospace";
    ctx.fillText("ANTHROPIC AEI SCORE", 862, 86);

    ctx.fillStyle = stats.pct >= 65 ? "#C81E1E" : stats.pct <= 25 ? "#15803D" : "#B84A24";
    ctx.font = "700 76px Georgia, serif";
    ctx.fillText(`${stats.pct}%`, 862, 166);

    ctx.fillStyle = "#141413";
    ctx.font = "700 16px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(`${stats.auto} of ${stats.total} bullets automated`, 862, 198);

    ctx.fillStyle = "#6C675E";
    ctx.font = "600 13px 'JetBrains Mono', monospace";
    ctx.fillText(`O*NET EXPOSURE: ${currentRole.aeiExposure.toFixed(1)}%`, 862, 236);
    ctx.fillText(`SURVIVED MOAT:  ${stats.hum} LINES`, 862, 262);
    ctx.fillText(`AI-AUGMENTED:   ${stats.aug} LINES`, 862, 288);

    // Stacked bar
    const bw = 256;
    const autoW = (stats.auto / stats.total) * bw;
    const augW = (stats.aug / stats.total) * bw;
    ctx.fillStyle = "#C81E1E";
    ctx.fillRect(862, 312, autoW, 14);
    ctx.fillStyle = "#D96B43";
    ctx.fillRect(862 + autoW, 312, augW, 14);
    ctx.fillStyle = "#15803D";
    ctx.fillRect(862 + autoW + augW, 312, bw - autoW - augW, 14);

    // Footer CTA
    ctx.fillStyle = "#141413";
    ctx.fillRect(862, 540, 256, 56);
    ctx.fillStyle = "#FAF6EC";
    ctx.font = "700 15px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText("shredmycv.app", 990, 574);

    const link = document.createElement("a");
    link.download = `redacted-resume-${currentRole.id}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("Saved 1200×675 Redacted Card PNG ✓");
  }

  exportPngBtn.addEventListener("click", exportRedactedPng);

  // Recalculate marker bar coordinates on resize
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => rebuildAllMarkerBars(), 120);
  });

  // =========================================================================
  // FULL 2-STEP HARD GATE ON LOAD (SHARE -> COPY LINK + FOLLOW @crlaze · ZERO BYPASS)
  // =========================================================================
  const GATE_CFG = {
    handle: "crlaze",
    passKey: "shredmycv_pass_v2",
    stepKey: "shredmycv_step_v2",
    passHours: 24,
    verifySeconds: 4
  };
  const passModal = document.getElementById("passModal");
  const pmUrlInput = document.getElementById("pmUrlInput");
  const pmPasteBtn = document.getElementById("pmPasteBtn");
  const pmErr = document.getElementById("pmErr");
  const pmContinueBtn = document.getElementById("pmContinueBtn");
  const pmFollowBtn = document.getElementById("pmFollowBtn");
  const pmBackBtn = document.getElementById("pmBackBtn");
  const pmEnterBtn = document.getElementById("pmEnterBtn");
  const pmStep1 = document.getElementById("pmStep1");
  const pmStep2 = document.getElementById("pmStep2");
  const pmDone = document.getElementById("pmDone");
  const pmSeg1 = document.getElementById("pmSeg1");
  const pmSeg2 = document.getElementById("pmSeg2");
  const pmTile1 = document.getElementById("pmTile1");
  const pmTile2 = document.getElementById("pmTile2");
  const pmVerifyWrap = document.getElementById("pmVerifyWrap");
  const pmVerifyFill = document.getElementById("pmVerifyFill");
  const pmVerifyTxt = document.getElementById("pmVerifyTxt");
  let verifyTimer = null;

  function isGateCleared() {
    try {
      const raw = localStorage.getItem(GATE_CFG.passKey);
      return raw ? Number(JSON.parse(raw).exp) > Date.now() : false;
    } catch { return false; }
  }
  function setGateCleared() {
    try { localStorage.setItem(GATE_CFG.passKey, JSON.stringify({ exp: Date.now() + GATE_CFG.passHours * 3600 * 1000 })); } catch {}
  }
  function syncGateModal() {
    if (isGateCleared()) {
      pmStep1.classList.add("hidden"); pmStep2.classList.add("hidden"); pmDone.classList.remove("hidden");
      pmSeg1.className = "gp-seg done"; pmSeg2.className = "gp-seg done";
      pmTile1.classList.add("done"); pmTile2.classList.add("done");
    } else if (sessionStorage.getItem(GATE_CFG.stepKey) === "2") {
      pmStep1.classList.add("hidden"); pmStep2.classList.remove("hidden"); pmDone.classList.add("hidden");
      pmSeg1.className = "gp-seg done"; pmSeg2.className = "gp-seg active";
      pmTile1.classList.add("done"); pmTile2.classList.add("done");
    } else {
      pmStep1.classList.remove("hidden"); pmStep2.classList.add("hidden"); pmDone.classList.add("hidden");
      pmSeg1.className = "gp-seg active"; pmSeg2.className = "gp-seg";
      pmTile1.classList.remove("done"); pmTile2.classList.remove("done");
    }
  }
  function openGateModal() {
    pmErr.textContent = "";
    syncGateModal();
    passModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }
  function closeGateModal(force = false) {
    if (!force && !isGateCleared()) return;
    passModal.classList.add("hidden");
    document.body.style.overflow = "";
  }
  function validateShareLink(raw) {
    const s = (raw || "").trim();
    if (!s) return { ok: false, msg: "Paste the @crlaze post link first to continue." };
    if (/^(?:https?:\/\/)?t\.co\/[A-Za-z0-9]+/i.test(s)) return { ok: true };
    const isStatus = /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:crlaze|i)\/status\/\d+/i.test(s);
    if (isStatus && /[?&]s=\d+/i.test(s)) return { ok: true };
    if (isStatus) return { ok: false, msg: "Use Share → Copy link on X so the link includes ?s=20 (not the browser URL)." };
    return { ok: false, msg: "Paste @crlaze's X share link (x.com/crlaze/status/...?s=20)." };
  }

  pmPasteBtn.addEventListener("click", async () => {
    pmErr.textContent = "";
    try {
      const t = await navigator.clipboard.readText();
      if (t) pmUrlInput.value = t.trim(); else pmUrlInput.focus();
    } catch {
      pmUrlInput.focus(); pmErr.textContent = "Press Ctrl+V / Cmd+V inside the box to paste.";
    }
  });
  pmContinueBtn.addEventListener("click", () => {
    const res = validateShareLink(pmUrlInput.value);
    if (!res.ok) { pmErr.textContent = res.msg; return; }
    pmErr.textContent = "";
    sessionStorage.setItem(GATE_CFG.stepKey, "2");
    syncGateModal();
  });
  pmUrlInput.addEventListener("keydown", (e) => { if (e.key === "Enter") pmContinueBtn.click(); });
  pmBackBtn.addEventListener("click", () => {
    if (verifyTimer) clearInterval(verifyTimer);
    pmVerifyWrap.classList.add("hidden");
    sessionStorage.setItem(GATE_CFG.stepKey, "1");
    syncGateModal();
  });

  pmFollowBtn.addEventListener("click", () => {
    if (verifyTimer) clearInterval(verifyTimer);
    pmVerifyWrap.classList.remove("hidden");
    let elapsed = 0;
    const total = GATE_CFG.verifySeconds * 1000;
    pmVerifyFill.style.width = "10%";
    verifyTimer = setInterval(() => {
      elapsed += 80;
      const pct = Math.min(100, Math.round((elapsed / total) * 100));
      const rem = Math.max(1, Math.ceil((total - elapsed) / 1000));
      pmVerifyFill.style.width = `${pct}%`;
      if (elapsed >= total) {
        clearInterval(verifyTimer);
        pmVerifyTxt.textContent = "2027 Redactor Cleared ✓";
        setGateCleared();
        AUDIO.playStampThunk();
        setTimeout(() => { syncGateModal(); }, 220);
      } else {
        pmVerifyTxt.textContent = `Verifying @${GATE_CFG.handle} follow... ${rem}s`;
      }
    }, 80);
  });

  pmEnterBtn.addEventListener("click", () => {
    closeGateModal();
    runRedactionAnimation(true);
  });

  // Expose deterministic test/capture hooks
  window.__redactor = {
    ROLES,
    selectRoleById(id, instant = true) {
      const r = ROLES.find((x) => x.id === id);
      if (!r) return;
      setRoleContent(r);
      if (instant) {
        viewMode = "redact";
        applyInstantMarked();
      } else {
        runRedactionAnimation(false);
      }
    },
    setMode(m) {
      viewMode = m;
      Array.from(cvBullets.children).forEach((li) => li.classList.add("marked"));
      updateModeUI();
    },
    runCustomSample(key) {
      const s = SAMPLE_PASTES[key] || SAMPLE_PASTES.juniorDev;
      pasteName.value = s.name;
      pasteRole.value = s.role;
      pasteBullets.value = s.text;
      const custom = analyzeCustomResume(s.name, s.role, s.text);
      setRoleContent(custom);
      viewMode = "redact";
      applyInstantMarked();
    },
    rebuildAllMarkerBars,
    openGateModal,
    closeGateModal: () => closeGateModal(true)
  };

  // Init
  setRoleContent(ROLES[0]);
  window.addEventListener("load", () => {
    rebuildAllMarkerBars();
    if (isGateCleared()) {
      closeGateModal(true);
      runRedactionAnimation(false);
    } else {
      applyInstantMarked();
      openGateModal();
    }
  });
})();
