(function () {
  "use strict";

  /* ---------- Category illustrations (used when a project has no photo) ---------- */
  var artUid = 0;

  function pcbArt() {
    var id = "pcbGrad" + artUid++;
    return (
      '<svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#132032"/><stop offset="100%" stop-color="#0B0F17"/>' +
      "</linearGradient></defs>" +
      '<rect width="400" height="225" fill="url(#' + id + ')"/>' +
      '<g stroke="rgba(56,189,248,0.4)" stroke-width="2" fill="none" stroke-linecap="round">' +
      '<path d="M24 170 H130 V110 H210 V150 H300"/>' +
      '<path d="M70 50 V95 H165 V50"/>' +
      '<path d="M250 40 V85 H330 V140"/>' +
      '<path d="M300 150 V195 H230"/>' +
      "</g>" +
      '<rect x="150" y="80" width="80" height="50" rx="6" fill="#111827" stroke="#38BDF8" stroke-width="1.6"/>' +
      '<g stroke="#38BDF8" stroke-width="1.6">' +
      '<path d="M150 92 H136 M150 106 H136 M150 118 H136"/>' +
      '<path d="M230 92 H244 M230 106 H244 M230 118 H244"/>' +
      "</g>" +
      '<rect x="60" y="158" width="36" height="24" rx="3" fill="rgba(16,185,129,0.18)" stroke="#10B981" stroke-width="1.6"/>' +
      '<g fill="#38BDF8">' +
      '<circle cx="24" cy="170" r="4"/><circle cx="130" cy="170" r="4"/><circle cx="130" cy="110" r="4"/>' +
      '<circle cx="210" cy="110" r="4"/><circle cx="210" cy="150" r="4"/><circle cx="300" cy="150" r="4"/>' +
      '<circle cx="70" cy="50" r="4"/><circle cx="165" cy="50" r="4"/><circle cx="250" cy="40" r="4"/>' +
      '<circle cx="330" cy="140" r="4"/><circle cx="300" cy="195" r="4"/><circle cx="230" cy="195" r="4"/>' +
      "</g>" +
      '<circle cx="300" cy="150" r="7" fill="none" stroke="#10B981" stroke-width="1.6">' +
      '<animate attributeName="opacity" values="1;0.25;1" dur="2.4s" repeatCount="indefinite"/>' +
      "</circle>" +
      "</svg>"
    );
  }

  function orbitArt() {
    var id = "orbitGrad" + artUid++;
    return (
      '<svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><radialGradient id="' + id + '" cx="30%" cy="35%" r="75%">' +
      '<stop offset="0%" stop-color="#15293a"/><stop offset="100%" stop-color="#0B0F17"/>' +
      "</radialGradient></defs>" +
      '<rect width="400" height="225" fill="url(#' + id + ')"/>' +
      '<circle cx="110" cy="112" r="40" fill="#0e1b29" stroke="#38BDF8" stroke-width="1.6"/>' +
      '<path d="M90 90 Q110 112 90 134" stroke="rgba(56,189,248,0.5)" stroke-width="1.4" fill="none"/>' +
      '<ellipse cx="110" cy="112" rx="150" ry="58" fill="none" stroke="rgba(148,163,184,0.35)" stroke-width="1.3"/>' +
      '<ellipse cx="110" cy="112" rx="95" ry="36" fill="none" stroke="rgba(148,163,184,0.25)" stroke-width="1.1"/>' +
      '<g fill="#10B981"><circle cx="205" cy="90" r="3.2"/><circle cx="250" cy="130" r="2.6"/>' +
      '<circle cx="150" cy="150" r="2.6"/><circle cx="60" cy="80" r="2.6"/></g>' +
      '<g stroke="#10B981" stroke-width="1.1" opacity="0.6">' +
      '<path d="M205 90 l16 -5"/><path d="M250 130 l14 6"/>' +
      "</g>" +
      '<g transform="translate(300,60) rotate(18)">' +
      '<rect x="-5" y="-14" width="10" height="28" rx="2" fill="#F8FAFC"/>' +
      '<rect x="-24" y="-6" width="16" height="12" fill="#38BDF8"/>' +
      '<rect x="8" y="-6" width="16" height="12" fill="#38BDF8"/>' +
      "</g>" +
      "</svg>"
    );
  }

  function sensorArt() {
    var id = "sensorGrad" + artUid++;
    return (
      '<svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#132032"/><stop offset="100%" stop-color="#0B0F17"/>' +
      "</linearGradient></defs>" +
      '<rect width="400" height="225" fill="url(#' + id + ')"/>' +
      '<rect x="130" y="95" width="140" height="48" rx="8" fill="#111827" stroke="#38BDF8" stroke-width="1.6"/>' +
      '<circle cx="168" cy="119" r="15" fill="#0e1b29" stroke="#38BDF8" stroke-width="1.6"/>' +
      '<circle cx="232" cy="119" r="15" fill="#0e1b29" stroke="#38BDF8" stroke-width="1.6"/>' +
      '<g stroke="rgba(56,189,248,0.55)" stroke-width="1.6" fill="none">' +
      '<path d="M168 104 Q168 90 158 82"/><path d="M168 98 Q168 88 162 82"/>' +
      '<path d="M232 104 Q232 90 242 82"/><path d="M232 98 Q232 88 238 82"/>' +
      "</g>" +
      '<path d="M20 180 L90 180 L105 150 L120 195 L135 165 L150 180 L380 180" fill="none" ' +
      'stroke="#10B981" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<rect x="146" y="60" width="28" height="18" rx="3" fill="rgba(16,185,129,0.2)" stroke="#10B981" stroke-width="1.4"/>' +
      "</svg>"
    );
  }

  function genericArt() {
    var id = "genGrad" + artUid++;
    return (
      '<svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#132032"/><stop offset="100%" stop-color="#0B0F17"/>' +
      "</linearGradient></defs>" +
      '<rect width="400" height="225" fill="url(#' + id + ')"/>' +
      '<g stroke="rgba(56,189,248,0.35)" stroke-width="1.4" fill="none">' +
      '<path d="M20 180 H120 V120 H200 V160 H300 V60 H380"/>' +
      '<path d="M60 40 V90 H160 V40"/>' +
      "</g>" +
      '<g fill="#38BDF8"><circle cx="20" cy="180" r="3.5"/><circle cx="200" cy="120" r="3.5"/>' +
      '<circle cx="300" cy="60" r="3.5"/><circle cx="160" cy="40" r="3.5"/></g>' +
      "</svg>"
    );
  }

  function categoryArt(category) {
    if (category === "Hardware & PCB") return pcbArt();
    if (category === "Software & Data") return orbitArt();
    if (category === "Embedded & Firmware") return sensorArt();
    return genericArt();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ---------- Build category filter pills from PROJECTS data ---------- */
  var categories = ["All"];
  PROJECTS.forEach(function (p) {
    if (categories.indexOf(p.category) === -1) categories.push(p.category);
  });

  var activeCategory = "All";
  var filtersEl = document.getElementById("filters");
  var gridEl = document.getElementById("projectGrid");

  function renderFilters() {
    filtersEl.innerHTML = "";
    categories.forEach(function (cat) {
      var btn = document.createElement("button");
      btn.className = "filter-pill";
      btn.type = "button";
      btn.textContent = cat;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(cat === activeCategory));
      btn.addEventListener("click", function () {
        activeCategory = cat;
        renderFilters();
        renderGrid();
      });
      filtersEl.appendChild(btn);
    });
  }

  function renderGrid() {
    gridEl.innerHTML = "";
    var list = PROJECTS.filter(function (p) {
      return activeCategory === "All" || p.category === activeCategory;
    });

    list.forEach(function (p) {
      var card = document.createElement("article");
      card.className = "card";

      var media = document.createElement("div");
      media.className = "card-media";
      if (p.image) {
        var img = document.createElement("img");
        img.src = p.image;
        img.alt = p.title;
        img.loading = "lazy";
        media.appendChild(img);
      } else {
        media.innerHTML = categoryArt(p.category);
      }
      card.appendChild(media);

      var body = document.createElement("div");
      body.className = "card-body";

      var top = document.createElement("div");
      top.className = "card-top";
      if (p.badge) {
        var badge = document.createElement("span");
        badge.className = "badge-award";
        badge.textContent = p.badge;
        top.appendChild(badge);
      } else {
        top.appendChild(document.createElement("span"));
      }
      var date = document.createElement("span");
      date.className = "card-date";
      date.textContent = p.date;
      top.appendChild(date);
      body.appendChild(top);

      var h3 = document.createElement("h3");
      h3.textContent = p.title;
      body.appendChild(h3);

      var summary = document.createElement("p");
      summary.className = "summary";
      summary.textContent = p.summary;
      body.appendChild(summary);

      var pills = document.createElement("div");
      pills.className = "tech-pills";
      p.tech.forEach(function (t) {
        var pill = document.createElement("span");
        pill.className = "pill";
        pill.textContent = t;
        pills.appendChild(pill);
      });
      body.appendChild(pills);

      var actions = document.createElement("div");
      actions.className = "card-actions";

      var detailBtn = document.createElement("button");
      detailBtn.className = "btn btn-ghost";
      detailBtn.type = "button";
      detailBtn.textContent = "View Technical Details";
      detailBtn.addEventListener("click", function () {
        openModal(p);
      });
      actions.appendChild(detailBtn);

      if (p.github) {
        var gh = document.createElement("a");
        gh.className = "card-gh";
        gh.href = p.github;
        gh.target = "_blank";
        gh.rel = "noopener";
        gh.setAttribute("aria-label", "View " + p.title + " on GitHub");
        gh.innerHTML =
          '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.26.8-.58v-2.17c-3.34.73-4.04-1.41-4.04-1.41-.55-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.66-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.53.12-3.18 0 0 1-.32 3.3 1.23a11.4 11.4 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.66 1.65.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.6-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.69.81.57A12 12 0 0 0 12 .5z"/></svg>';
        actions.appendChild(gh);
      }

      body.appendChild(actions);
      card.appendChild(body);
      gridEl.appendChild(card);
    });
  }

  renderFilters();
  renderGrid();

  /* ---------- Modal ---------- */
  var backdrop = document.getElementById("modalBackdrop");
  var modalBody = document.getElementById("modalBody");
  var modalClose = document.getElementById("modalClose");
  var lastFocused = null;

  function openModal(p) {
    lastFocused = document.activeElement;
    var html = "";
    html += "<h3 id=\"modalTitle\">" + escapeHtml(p.title) + "</h3>";
    html += "<p class=\"modal-meta\">" + escapeHtml(p.date) + "</p>";
    html += "<ul>";
    p.details.forEach(function (d) {
      html += "<li>" + escapeHtml(d) + "</li>";
    });
    html += "</ul>";
    html += "<div class=\"tech-pills\">";
    p.tech.forEach(function (t) {
      html += "<span class=\"pill\">" + escapeHtml(t) + "</span>";
    });
    html += "</div>";
    if (p.github) {
      html +=
        "<a class=\"btn btn-primary\" href=\"" +
        escapeHtml(p.github) +
        "\" target=\"_blank\" rel=\"noopener\">View on GitHub</a>";
    }
    modalBody.innerHTML = html;
    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    backdrop.classList.remove("open");
    document.body.style.overflow = "";
    modalBody.innerHTML = "";
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  modalClose.addEventListener("click", closeModal);
  backdrop.addEventListener("click", function (e) {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && backdrop.classList.contains("open")) closeModal();
  });

  /* ---------- Mobile nav ---------- */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");

  navToggle.addEventListener("click", function () {
    var open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Copy email ---------- */
  var copyBtn = document.getElementById("copyEmailBtn");
  var toast = document.getElementById("copyToast");
  var toastTimer = null;

  copyBtn.addEventListener("click", function () {
    var email = copyBtn.getAttribute("data-email");
    var showToast = function (msg) {
      toast.textContent = msg;
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        toast.classList.remove("show");
      }, 2500);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(function () {
          showToast("Copied " + email + " to your clipboard.");
        })
        .catch(function () {
          showToast("Could not copy automatically - email is " + email);
        });
    } else {
      showToast("Email is " + email);
    }
  });

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Hero visual: PCB trace + orbit motif ---------- */
  var heroVisual = document.getElementById("heroVisual");
  if (heroVisual) {
    heroVisual.innerHTML =
      '<svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><radialGradient id="heroGrad" cx="50%" cy="42%" r="65%">' +
      '<stop offset="0%" stop-color="#15293a"/><stop offset="100%" stop-color="#0B0F17" stop-opacity="0"/>' +
      "</radialGradient></defs>" +
      '<circle cx="160" cy="150" r="150" fill="url(#heroGrad)"/>' +
      '<g stroke="rgba(56,189,248,0.45)" stroke-width="2" fill="none" stroke-linecap="round">' +
      '<path d="M40 230 H120 V170 H190 V210 H280"/>' +
      '<path d="M70 90 V140 H160 V90"/>' +
      '<path d="M220 60 V110 H270"/>' +
      "</g>" +
      '<rect x="140" y="140" width="64" height="40" rx="6" fill="#111827" stroke="#38BDF8" stroke-width="1.8"/>' +
      '<g stroke="#38BDF8" stroke-width="1.8">' +
      '<path d="M140 150 H126 M140 162 H126 M140 174 H126"/>' +
      '<path d="M204 150 H218 M204 162 H218 M204 174 H218"/>' +
      "</g>" +
      '<g fill="#38BDF8">' +
      '<circle cx="40" cy="230" r="4.5"/><circle cx="120" cy="230" r="4.5"/><circle cx="120" cy="170" r="4.5"/>' +
      '<circle cx="190" cy="170" r="4.5"/><circle cx="190" cy="210" r="4.5"/><circle cx="280" cy="210" r="4.5"/>' +
      '<circle cx="70" cy="90" r="4.5"/><circle cx="160" cy="90" r="4.5"/><circle cx="220" cy="60" r="4.5"/>' +
      '<circle cx="270" cy="110" r="4.5"/>' +
      "</g>" +
      '<ellipse cx="172" cy="162" rx="118" ry="46" fill="none" stroke="rgba(148,163,184,0.3)" stroke-width="1.2"/>' +
      '<circle cx="268" cy="188" r="3" fill="#10B981"/>' +
      '<circle cx="78" cy="138" r="2.4" fill="#10B981"/>' +
      '<circle cx="268" cy="188" r="9" fill="none" stroke="#10B981" stroke-width="1.4">' +
      '<animate attributeName="r" values="7;13;7" dur="2.6s" repeatCount="indefinite"/>' +
      '<animate attributeName="opacity" values="0.8;0;0.8" dur="2.6s" repeatCount="indefinite"/>' +
      "</circle>" +
      "</svg>";
  }

  /* ---------- Small line icons for skills and quick facts ---------- */
  var ICONS = {
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5 2 12l6 7M16 5l6 7-6 7"/></svg>',
    chip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M12 20V4M20 20v-7"/></svg>',
    tools: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 7a4 4 0 0 1-5.3 4L4 16.7a2 2 0 0 0 2.3 2.3L11 14a4 4 0 0 1 4-5.3l-2.5 2.5 1.3 1.3L16 10z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-7.5 7-12.5A7 7 0 0 0 5 9.5C5 14.5 12 22 12 22z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    school: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5-10-5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></svg>'
  };
  document.querySelectorAll("[data-icon]").forEach(function (el) {
    var name = el.getAttribute("data-icon");
    if (ICONS[name]) el.innerHTML = ICONS[name];
  });
})();
