/**
 * Dynamic Application Engine
 * Handles rendering from config, interactive calculator, before-after slider,
 * coverage checker, modal, and live niche switching.
 */

document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

function initApp() {
  renderActiveNiche();
  setupEventListeners();
  setupBeforeAfterSlider();
  setupCoverageChecker();
  setupCalculator();
  setupLivePulse();
}

/**
 * Renders the entire website based on CURRENT_NICHE
 */
function renderActiveNiche() {
  const config = getActiveConfig();
  if (!config) return;

  // 1. Apply Dynamic CSS Theme Variables
  applyThemeColors(config.theme);

  // 2. Update Header & Branding
  const brandLogos = document.querySelectorAll(".brand-logo");
  brandLogos.forEach(el => {
    el.innerHTML = `<span class="brand-main">${config.brandName}</span><span class="brand-sub">${config.brandHighlight}</span>`;
  });

  document.title = `${config.brandName} ${config.brandHighlight} - ${config.tagline}`;

  // 3. Update Top Urgency Bar
  const urgencyBar = document.getElementById("top-urgency-text");
  if (urgencyBar) {
    urgencyBar.innerHTML = config.hero.statusText;
  }

  // 4. Update Hero Section
  const heroBadge = document.getElementById("hero-badge-text");
  if (heroBadge) heroBadge.textContent = config.badge;

  const heroTitle = document.getElementById("hero-title");
  if (heroTitle) {
    heroTitle.innerHTML = `${config.hero.titlePrefix} <span class="text-glow text-highlight">${config.hero.titleHighlight}</span> ${config.hero.titleSuffix}`;
  }

  const heroDesc = document.getElementById("hero-desc");
  if (heroDesc) heroDesc.textContent = config.hero.description;

  const heroCtaPrimary = document.getElementById("hero-cta-primary");
  if (heroCtaPrimary) {
    heroCtaPrimary.textContent = config.hero.ctaPrimary;
    heroCtaPrimary.setAttribute("href", getWhatsAppLink(`Halo ${config.brandName}, saya butuh penanganan DARURAT untuk ${config.nicheName}. Mohon segera kirim teknisi.`));
  }

  const heroImage = document.getElementById("hero-main-img");
  if (heroImage && config.hero.heroImage) {
    heroImage.src = config.hero.heroImage;
  }

  const floatCardTitle = document.getElementById("float-card-title");
  const floatCardSub = document.getElementById("float-card-sub");
  const floatCardVal = document.getElementById("float-card-val");
  if (floatCardTitle) floatCardTitle.textContent = config.hero.floatingCard.title;
  if (floatCardSub) floatCardSub.textContent = config.hero.floatingCard.subtitle;
  if (floatCardVal) floatCardVal.textContent = config.hero.floatingCard.value;

  // Stat numbers
  const statCompleted = document.getElementById("stat-completed");
  const statRating = document.getElementById("stat-rating");
  const statWarranty = document.getElementById("stat-warranty");
  const statResponse = document.getElementById("stat-response");
  if (statCompleted) statCompleted.textContent = config.completedJobs;
  if (statRating) statRating.textContent = `${config.rating} (${config.reviewCount})`;
  if (statWarranty) statWarranty.textContent = config.warrantyDays;
  if (statResponse) statResponse.textContent = config.arrivalEstimate;

  // 5. Trust Points
  const trustGrid = document.getElementById("trust-points-grid");
  if (trustGrid && config.trustPoints) {
    trustGrid.innerHTML = config.trustPoints.map(tp => `
      <div class="trust-card">
        <div class="trust-icon-box">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            ${getIconPath(tp.icon)}
          </svg>
        </div>
        <div class="trust-content">
          <h4 class="trust-title">${tp.title}</h4>
          <p class="trust-desc">${tp.desc}</p>
        </div>
      </div>
    `).join("");
  }

  // 6. Pain Points Section
  const painTitle = document.getElementById("pain-section-title");
  const painSub = document.getElementById("pain-section-subtitle");
  const painGrid = document.getElementById("pain-points-grid");
  if (painTitle) painTitle.textContent = config.painPoints.title;
  if (painSub) painSub.textContent = config.painPoints.subtitle;
  if (painGrid && config.painPoints.items) {
    painGrid.innerHTML = config.painPoints.items.map(item => `
      <div class="pain-card">
        <div class="pain-icon-badge">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            ${getIconPath(item.icon)}
          </svg>
        </div>
        <h3 class="pain-card-title">${item.title}</h3>
        <p class="pain-card-desc">${item.desc}</p>
      </div>
    `).join("");
  }

  // 7. Comparison Section
  const compTitle = document.getElementById("comp-title");
  const compSub = document.getElementById("comp-subtitle");
  const compBeforeLabel = document.getElementById("comp-before-label");
  const compAfterLabel = document.getElementById("comp-after-label");
  const compBeforeImg = document.getElementById("comp-img-before");
  const compAfterImg = document.getElementById("comp-img-after");
  const compTechSpecs = document.getElementById("comp-tech-specs");

  if (compTitle) compTitle.textContent = config.comparison.title;
  if (compSub) compSub.textContent = config.comparison.subtitle;
  if (compBeforeLabel) compBeforeLabel.textContent = config.comparison.beforeLabel;
  if (compAfterLabel) compAfterLabel.textContent = config.comparison.afterLabel;
  if (compBeforeImg) compBeforeImg.src = config.comparison.beforeImage;
  if (compAfterImg) compAfterImg.src = config.comparison.afterImage;
  if (compTechSpecs && config.comparison.techSpecs) {
    compTechSpecs.innerHTML = config.comparison.techSpecs.map(spec => `
      <div class="spec-pill">
        <svg class="spec-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span>${spec}</span>
      </div>
    `).join("");
  }

  // 8. Services Grid
  renderServices(config.services);

  // 9. Calculator
  renderCalculatorOptions(config.calculator);

  // 10. Workflow Steps
  const workflowGrid = document.getElementById("workflow-grid");
  if (workflowGrid && config.workflow) {
    workflowGrid.innerHTML = config.workflow.map(item => `
      <div class="workflow-card">
        <div class="workflow-step-num">${item.step}</div>
        <h3 class="workflow-card-title">${item.title}</h3>
        <p class="workflow-card-desc">${item.desc}</p>
      </div>
    `).join("");
  }

  // 11. Pricing Packages
  renderPricing(config.pricingPackages);

  // 12. Testimonials
  renderTestimonials(config.testimonials);

  // 13. FAQs
  renderFaqs(config.faqs);

  // 14. Contact Info & Global WA Triggers
  updateContactInfo(config);

  // 15. Update Demo Selector Highlight
  updateDemoBarActive();
}

/**
 * Injects CSS Variables for Dynamic Color Theming
 */
function applyThemeColors(theme) {
  const root = document.documentElement;
  root.style.setProperty("--color-primary", theme.primary);
  root.style.setProperty("--color-primary-dark", theme.primaryDark);
  root.style.setProperty("--color-primary-light", theme.primaryLight);
  root.style.setProperty("--color-primary-glow", theme.primaryGlow);
  root.style.setProperty("--color-secondary", theme.secondary);
  root.style.setProperty("--color-accent", theme.accent);
  root.style.setProperty("--color-accent-glow", theme.accentGlow);
  root.style.setProperty("--color-bg-dark", theme.bgDark);
  root.style.setProperty("--color-bg-card", theme.bgCard);
  root.style.setProperty("--color-bg-glass", theme.bgGlass);
}

/**
 * Render Services Grid
 */
function renderServices(services) {
  const grid = document.getElementById("services-grid");
  if (!grid || !services) return;

  const config = getActiveConfig();

  grid.innerHTML = services.map(svc => `
    <div class="service-card glass-panel" id="service-${svc.id}">
      <div class="service-top">
        <span class="service-tag">${svc.tag}</span>
        <span class="service-est-time">
          <svg class="icon-tiny" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
          ${svc.timeEst}
        </span>
      </div>
      <h3 class="service-title">${svc.name}</h3>
      <p class="service-desc">${svc.desc}</p>
      
      <ul class="service-feature-list">
        ${svc.features.map(f => `
          <li>
            <svg class="icon-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            ${f}
          </li>
        `).join("")}
      </ul>

      <div class="service-footer">
        <div class="service-price-block">
          <span class="price-label">Mulai Dari</span>
          <span class="price-amount">${svc.priceStart}</span>
        </div>
        <button class="btn btn-sm btn-primary order-service-btn" 
          onclick="quickOrderService('${encodeURIComponent(svc.name)}')">
          Order Cepat
        </button>
      </div>
    </div>
  `).join("");
}

/**
 * Render Pricing Packages
 */
function renderPricing(packages) {
  const grid = document.getElementById("pricing-grid");
  if (!grid || !packages) return;

  grid.innerHTML = packages.map(pkg => `
    <div class="pricing-card glass-panel ${pkg.popular ? 'popular' : ''}">
      ${pkg.popular ? `<div class="popular-ribbon">Paling Banyak Dipilih</div>` : ''}
      <div class="pricing-header">
        <span class="pricing-badge">${pkg.badge}</span>
        <h3 class="pricing-name">${pkg.name}</h3>
        <p class="pricing-desc">${pkg.desc}</p>
      </div>
      
      <div class="pricing-price-wrap">
        <span class="pricing-price">${pkg.price}</span>
        <span class="pricing-period">${pkg.period}</span>
      </div>

      <ul class="pricing-feature-list">
        ${pkg.features.map(feat => `
          <li>
            <svg class="icon-check-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            ${feat}
          </li>
        `).join("")}
      </ul>

      <div class="pricing-cta-wrap">
        <button class="btn ${pkg.popular ? 'btn-primary' : 'btn-outline'} btn-block" 
          onclick="quickOrderService('${encodeURIComponent(pkg.name)}')">
          ${pkg.cta}
        </button>
      </div>
    </div>
  `).join("");
}

/**
 * Render Testimonials
 */
function renderTestimonials(testimonials) {
  const grid = document.getElementById("testimonials-grid");
  if (!grid || !testimonials) return;

  grid.innerHTML = testimonials.map(t => `
    <div class="testimonial-card glass-panel">
      <div class="testimonial-rating">
        <div class="stars">★★★★★</div>
        <span class="verified-badge">
          <svg class="icon-tiny" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
          Terverifikasi
        </span>
      </div>
      <p class="testimonial-text">"${t.review}"</p>
      <div class="testimonial-author">
        <img src="${t.avatar}" alt="${t.name}" class="author-avatar" loading="lazy" />
        <div class="author-info">
          <h4 class="author-name">${t.name}</h4>
          <span class="author-role">${t.role}</span>
        </div>
      </div>
    </div>
  `).join("");
}

/**
 * Render FAQs
 */
function renderFaqs(faqs) {
  const container = document.getElementById("faq-accordion");
  if (!container || !faqs) return;

  container.innerHTML = faqs.map((faq, idx) => `
    <div class="faq-item ${idx === 0 ? 'active' : ''}">
      <button class="faq-question" onclick="toggleFaq(this)">
        <span>${faq.q}</span>
        <svg class="faq-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>
      <div class="faq-answer">
        <div class="faq-answer-inner">${faq.a}</div>
      </div>
    </div>
  `).join("");
}

/**
 * Update All Contact Points & Links
 */
function updateContactInfo(config) {
  // WhatsApp Elements
  const waLinks = document.querySelectorAll(".wa-contact-link");
  const defaultMsg = `Halo ${config.brandName}, saya ingin konsultasi layanan ${config.nicheName}.`;
  waLinks.forEach(el => {
    el.href = getWhatsAppLink(defaultMsg);
  });

  const phoneEls = document.querySelectorAll(".phone-display");
  phoneEls.forEach(el => {
    el.textContent = config.phone;
    if (el.tagName === 'A') el.href = `tel:${config.phone.replace(/[^0-9]/g, '')}`;
  });

  const addressEl = document.getElementById("footer-address");
  if (addressEl) addressEl.textContent = config.address;

  const hoursEl = document.getElementById("footer-hours");
  if (hoursEl) hoursEl.textContent = config.operatingHours;

  const brandCopy = document.getElementById("footer-brand-name");
  if (brandCopy) brandCopy.textContent = config.brandName;
}

/**
 * Helper to build formatted WhatsApp URL
 */
function getWhatsAppLink(message) {
  const config = getActiveConfig();
  const phone = config.whatsapp;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/**
 * Quick Service Order action
 */
function quickOrderService(serviceNameDecoded) {
  const serviceName = decodeURIComponent(serviceNameDecoded);
  const config = getActiveConfig();
  const msg = `Halo ${config.brandName}, saya ingin order layanan: *${serviceName}*.\n\nMohon info ketersediaan teknisi terdekat dan estimasi waktu tiba.`;
  window.open(getWhatsAppLink(msg), "_blank");
}

/**
 * Dynamic Cost Calculator Logic
 */
function renderCalculatorOptions(calcConfig) {
  if (!calcConfig) return;

  const titleEl = document.getElementById("calc-title");
  const subEl = document.getElementById("calc-subtitle");
  if (titleEl) titleEl.textContent = calcConfig.title;
  if (subEl) subEl.textContent = calcConfig.subtitle;

  const s1Title = document.getElementById("calc-step1-title");
  const s1Container = document.getElementById("calc-step1-options");
  if (s1Title) s1Title.textContent = calcConfig.step1Title;
  if (s1Container) {
    s1Container.innerHTML = calcConfig.step1Options.map((opt, idx) => `
      <label class="calc-option-card ${idx === 0 ? 'selected' : ''}">
        <input type="radio" name="calc_step1" value="${opt.basePrice}" data-name="${opt.name}" ${idx === 0 ? 'checked' : ''} onchange="calculateEstimate()">
        <span class="calc-opt-radio"></span>
        <span class="calc-opt-text">${opt.name}</span>
      </label>
    `).join("");
  }

  const s2Title = document.getElementById("calc-step2-title");
  const s2Container = document.getElementById("calc-step2-options");
  if (s2Title) s2Title.textContent = calcConfig.step2Title;
  if (s2Container) {
    s2Container.innerHTML = calcConfig.step2Options.map((opt, idx) => `
      <label class="calc-option-card ${idx === 0 ? 'selected' : ''}">
        <input type="radio" name="calc_step2" value="${opt.multiplier}" data-name="${opt.name}" ${idx === 0 ? 'checked' : ''} onchange="calculateEstimate()">
        <span class="calc-opt-radio"></span>
        <span class="calc-opt-text">${opt.name}</span>
      </label>
    `).join("");
  }

  const s3Title = document.getElementById("calc-step3-title");
  const s3Container = document.getElementById("calc-step3-options");
  if (s3Title) s3Title.textContent = calcConfig.step3Title;
  if (s3Container) {
    s3Container.innerHTML = calcConfig.step3Options.map((opt, idx) => `
      <label class="calc-option-card ${idx === 0 ? 'selected' : ''}">
        <input type="radio" name="calc_step3" value="${opt.extra}" data-name="${opt.name}" ${idx === 0 ? 'checked' : ''} onchange="calculateEstimate()">
        <span class="calc-opt-radio"></span>
        <span class="calc-opt-text">${opt.name}</span>
        ${opt.tag ? `<span class="opt-tag">${opt.tag}</span>` : ''}
      </label>
    `).join("");
  }

  calculateEstimate();
}

function setupCalculator() {
  document.addEventListener("change", (e) => {
    if (e.target.name && e.target.name.startsWith("calc_step")) {
      const parentLabel = e.target.closest("label");
      if (parentLabel) {
        const siblings = parentLabel.parentElement.querySelectorAll(".calc-option-card");
        siblings.forEach(s => s.classList.remove("selected"));
        parentLabel.classList.add("selected");
      }
      calculateEstimate();
    }
  });
}

function calculateEstimate() {
  const step1 = document.querySelector('input[name="calc_step1"]:checked');
  const step2 = document.querySelector('input[name="calc_step2"]:checked');
  const step3 = document.querySelector('input[name="calc_step3"]:checked');

  if (!step1 || !step2 || !step3) return;

  const basePrice = parseFloat(step1.value) || 350000;
  const multiplier = parseFloat(step2.value) || 1.0;
  const extra = parseFloat(step3.value) || 0;

  const calculatedTotal = Math.round((basePrice * multiplier) + extra);

  // Format to IDR
  const totalFormatted = "Rp " + calculatedTotal.toLocaleString("id-ID");
  const totalEl = document.getElementById("calc-total-result");
  if (totalEl) {
    totalEl.textContent = totalFormatted;
    totalEl.classList.add("pulse-glow");
    setTimeout(() => totalEl.classList.remove("pulse-glow"), 500);
  }

  // Update Calc WA CTA Button
  const calcWaBtn = document.getElementById("calc-wa-btn");
  if (calcWaBtn) {
    const config = getActiveConfig();
    const serviceName = step1.getAttribute("data-name") || "Saluran";
    const propertyType = step2.getAttribute("data-name") || "Rumah";
    const urgency = step3.getAttribute("data-name") || "Standar";

    const msg = `Halo ${config.brandName}, saya telah menghitung estimasi di website:\n\n` +
      `• Layanan: *${serviceName}*\n` +
      `• Tipe Properti: *${propertyType}*\n` +
      `• Waktu/Urgensi: *${urgency}*\n` +
      `• Estimasi Biaya: *${totalFormatted}*\n\n` +
      `Saya ingin konfirmasi jadwal kedatangan teknisi ke lokasi saya.`;

    calcWaBtn.href = getWhatsAppLink(msg);
  }
}

/**
 * Before/After Interactive Comparison Slider Logic
 */
function setupBeforeAfterSlider() {
  const container = document.getElementById("before-after-container");
  const slider = document.getElementById("before-after-slider");
  const afterWrapper = document.getElementById("comp-after-wrapper");
  const handle = document.getElementById("slider-handle");

  if (!container || !slider || !afterWrapper || !handle) return;

  function updateSlider(val) {
    const percentage = Math.max(0, Math.min(100, val));
    afterWrapper.style.width = `${percentage}%`;
    handle.style.left = `${percentage}%`;
  }

  slider.addEventListener("input", (e) => {
    updateSlider(e.target.value);
  });

  // Touch & Drag Support
  let isDragging = false;
  function handleDrag(e) {
    if (!isDragging) return;
    const rect = container.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const offsetX = clientX - rect.left;
    const percentage = (offsetX / rect.width) * 100;
    slider.value = percentage;
    updateSlider(percentage);
  }

  container.addEventListener("mousedown", () => { isDragging = true; });
  window.addEventListener("mouseup", () => { isDragging = false; });
  container.addEventListener("mousemove", handleDrag);

  container.addEventListener("touchstart", () => { isDragging = true; }, { passive: true });
  window.addEventListener("touchend", () => { isDragging = false; });
  container.addEventListener("touchmove", handleDrag, { passive: true });

  // Initial 50%
  updateSlider(50);
}

/**
 * Coverage Area Search / Checker
 */
function setupCoverageChecker() {
  const input = document.getElementById("coverage-search-input");
  const resultBox = document.getElementById("coverage-result-box");
  const checkBtn = document.getElementById("coverage-check-btn");

  if (!input || !resultBox || !checkBtn) return;

  function checkArea() {
    const query = input.value.trim().toLowerCase();
    const config = getActiveConfig();

    if (!query) {
      resultBox.innerHTML = `<span class="text-muted">Ketik nama kecamatan atau kota Anda di atas.</span>`;
      return;
    }

    const matched = config.coverageCities.some(city => city.toLowerCase().includes(query)) ||
      ["jakarta", "bogor", "depok", "tangerang", "bekasi", "surabaya", "bandung", "serpong", "bsd", "bintaro", "kelapa gading", "pik", "cibubur"].some(k => query.includes(k));

    if (matched) {
      resultBox.innerHTML = `
        <div class="area-status-success">
          <svg class="icon-tiny" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
          <strong>Area Terjangkau!</strong> ${config.arrivalEstimate} teknisi tiba di lokasi Anda.
        </div>
      `;
    } else {
      resultBox.innerHTML = `
        <div class="area-status-pending">
          <svg class="icon-tiny" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
          </svg>
          <span>Wilayah Anda sedang dalam verifikasi rute armada. Hubungi kami via WA untuk konfirmasi teknisi.</span>
        </div>
      `;
    }
  }

  checkBtn.addEventListener("click", checkArea);
  input.addEventListener("keyup", (e) => {
    if (e.key === "Enter") checkArea();
  });
}

/**
 * FAQ Accordion Toggle
 */
function toggleFaq(button) {
  const item = button.parentElement;
  const wasActive = item.classList.contains("active");

  // Close other open faqs
  const allFaqs = document.querySelectorAll(".faq-item");
  allFaqs.forEach(f => f.classList.remove("active"));

  if (!wasActive) {
    item.classList.add("active");
  }
}

/**
 * Live Pulse Indicator (Dynamic active techs)
 */
function setupLivePulse() {
  const pulseEl = document.getElementById("active-tech-counter");
  if (!pulseEl) return;

  let currentCount = 18;
  setInterval(() => {
    // Random slight variation 16-24
    const delta = Math.random() > 0.5 ? 1 : -1;
    currentCount = Math.min(24, Math.max(14, currentCount + delta));
    pulseEl.textContent = currentCount;
  }, 12000);
}

/**
 * Niche Switcher Functionality
 */
function switchNiche(nicheKey) {
  if (setNiche(nicheKey)) {
    renderActiveNiche();
    
    // Smooth transition flash
    document.body.classList.add("theme-transitioning");
    setTimeout(() => document.body.classList.remove("theme-transitioning"), 400);
  }
}

function updateDemoBarActive() {
  const buttons = document.querySelectorAll(".niche-switch-btn");
  buttons.forEach(btn => {
    if (btn.getAttribute("data-niche") === CURRENT_NICHE) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

/**
 * Booking Modal Logic
 */
function openBookingModal() {
  const modal = document.getElementById("booking-modal");
  if (modal) {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}

function closeBookingModal() {
  const modal = document.getElementById("booking-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

function submitBookingForm(e) {
  e.preventDefault();
  const name = document.getElementById("modal-name").value.trim();
  const phone = document.getElementById("modal-phone").value.trim();
  const address = document.getElementById("modal-address").value.trim();
  const problem = document.getElementById("modal-problem").value.trim();
  const config = getActiveConfig();

  const msg = `Halo ${config.brandName}, saya ingin booking penanganan teknisi:\n\n` +
    `• Nama: *${name}*\n` +
    `• Kontak / WA: *${phone}*\n` +
    `• Alamat Lokasi: *${address}*\n` +
    `• Masalah: *${problem}*\n\n` +
    `Mohon info jadwal dan konfirmasi kedatangan teknisi.`;

  window.open(getWhatsAppLink(msg), "_blank");
  closeBookingModal();
}

/**
 * Setup Global Event Listeners
 */
function setupEventListeners() {
  // Mobile Nav Toggle
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      mobileToggle.classList.toggle("open");
    });

    // Close menu when clicking nav links
    navMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        mobileToggle.classList.remove("open");
      });
    });
  }

  // Booking Modal Triggers
  const openModalBtns = document.querySelectorAll(".open-booking-modal-btn");
  openModalBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openBookingModal();
    });
  });

  const closeModalBtn = document.getElementById("modal-close-btn");
  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeBookingModal);
  }

  const modalOverlay = document.getElementById("booking-modal");
  if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) closeBookingModal();
    });
  }

  const bookingForm = document.getElementById("quick-booking-form");
  if (bookingForm) {
    bookingForm.addEventListener("submit", submitBookingForm);
  }

  // Keyboard Escape for modal
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeBookingModal();
  });
}

/**
 * SVG Icon helper definitions
 */
function getIconPath(iconName) {
  switch (iconName) {
    case "shield-check":
      return '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path>';
    case "clock-bolt":
      return '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 14 14"></polyline><path d="M13 10l-2 4h3l-2 4"></path>';
    case "wrench-hammer":
      return '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>';
    case "badge-percent":
      return '<circle cx="12" cy="12" r="10"></circle><line x1="9" y1="9" x2="15" y2="15"></line><circle cx="9.5" cy="9.5" r=".5" fill="currentColor"></circle><circle cx="14.5" cy="14.5" r=".5" fill="currentColor"></circle>';
    case "alert-triangle":
      return '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>';
    case "wind-ban":
      return '<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"></path><path d="M9.6 4.6A2 2 0 1 1 11 8H2"></path><path d="M12.6 19.4A2 2 0 1 0 14 16H2"></path>';
    case "flame-damage":
      return '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>';
    case "wallet-down":
      return '<rect x="2" y="6" width="20" height="12" rx="2"></rect><circle cx="16" cy="12" r="2"></circle><path d="m6 12 3 3 3-3"></path>';
    default:
      return '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>';
  }
}
