/* ============================================================================
   SRI SATHEESHKUMAR JEWELLERY — Interactive Site Behavior
   Supports all 20 unique jewellery photos, category filters, lightbox viewer,
   dual WhatsApp enquiry options, blog article reader, and honest contact form.
   ============================================================================ */

(function () {
  "use strict";

  const ICONS = {
    whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.55 2 2.09 6.46 2.09 11.95c0 1.75.46 3.46 1.33 4.97L2 22l5.22-1.37a9.92 9.92 0 0 0 4.82 1.24h.01c5.48 0 9.95-4.46 9.95-9.95 0-2.66-1.04-5.16-2.92-7.04A9.88 9.88 0 0 0 12.04 2zm0 18.2a8.23 8.23 0 0 1-4.2-1.15l-.3-.18-3.1.81.83-3.02-.2-.31a8.24 8.24 0 0 1-1.26-4.4c0-4.56 3.71-8.27 8.27-8.27 2.21 0 4.29.86 5.85 2.43a8.21 8.21 0 0 1 2.42 5.85c0 4.56-3.71 8.24-8.27 8.24zm4.54-6.19c-.25-.13-1.47-.73-1.7-.81-.23-.08-.39-.13-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.24-1.48-1.39-1.73-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.08s.89 2.41 1.02 2.58c.12.17 1.76 2.69 4.26 3.77.6.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.29z"/></svg>`,
    zoom: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
    arrowLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`
  };

  /* ---------- Utilities ---------- */
  let toastTimer = null;
  function showToast(msg) {
    let el = document.getElementById("ssk-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "ssk-toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("visible"), 3000);
  }

  function cleanDigits(str) {
    return (str || "").replace(/\D+/g, "");
  }

  function buildWhatsAppUrl(message, numberOverride) {
    const digits = cleanDigits(numberOverride || SSK_CONFIG.whatsappNumber);
    if (!digits) return null;
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  }

  function buildMailtoUrl(subject, body) {
    return `mailto:${SSK_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch {
      showToast("Please copy the message text manually.");
    }
    document.body.removeChild(ta);
  }

  /* ---------- Shared Modal Manager ---------- */
  let activeModal = null;
  let lastFocused = null;

  function openModal(modalEl) {
    if (activeModal && activeModal !== modalEl) closeModal(activeModal);
    lastFocused = document.activeElement;
    activeModal = modalEl;
    modalEl.classList.add("open");
    modalEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const closeBtn = modalEl.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove("open");
    modalEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    activeModal = null;
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  function ensureModalRoot() {
    if (document.getElementById("ssk-lightbox-modal")) return;

    const html = `
      <!-- Lightbox Modal -->
      <div class="modal-overlay" id="ssk-lightbox-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Jewellery photograph viewer">
        <div class="modal-dialog">
          <button type="button" class="modal-close" data-close-modal aria-label="Close preview">${ICONS.close}</button>
          <div class="lightbox-grid">
            <div class="lightbox-media">
              <button type="button" class="lightbox-nav lightbox-nav--prev" id="lightbox-prev" aria-label="Previous design">${ICONS.arrowLeft}</button>
              <picture id="lightbox-picture">
                <source id="lightbox-source" srcset="" type="image/webp">
                <img id="lightbox-img" src="" alt="">
              </picture>
              <button type="button" class="lightbox-nav lightbox-nav--next" id="lightbox-next" aria-label="Next design">${ICONS.arrowRight}</button>
            </div>
            <div class="lightbox-info">
              <div class="lightbox-meta" id="lightbox-category"></div>
              <h3 id="lightbox-title"></h3>
              <p id="lightbox-desc"></p>
              <div class="btn-group btn-group--left" style="margin-top: 1.25rem; gap: 0.65rem;">
                <a href="#" id="lightbox-wa-primary" class="btn btn--whatsapp" target="_blank" rel="noopener noreferrer">
                  ${ICONS.whatsapp} WhatsApp ${SSK_CONFIG.phoneDisplay}
                </a>
                <a href="#" id="lightbox-wa-secondary" class="btn btn--outline" target="_blank" rel="noopener noreferrer">
                  ${ICONS.whatsapp} ${SSK_CONFIG.phoneSecondaryDisplay}
                </a>
                <a href="${SSK_CONFIG.phoneHref}" class="btn btn--subtle">
                  ${ICONS.phone} Call Now
                </a>
              </div>
              <div class="lightbox-counter" id="lightbox-counter"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Blog Article Reader Modal -->
      <div class="modal-overlay" id="ssk-article-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Jewellery journal article">
        <div class="modal-dialog modal-dialog--narrow" style="max-width: 740px;">
          <button type="button" class="modal-close" data-close-modal aria-label="Close article">${ICONS.close}</button>
          <div class="modal-content-pad">
            <div class="blog-card__meta" id="article-meta"></div>
            <h2 id="article-title" style="font-size: clamp(1.7rem, 3.2vw, 2.35rem); margin-bottom: 1.25rem;"></h2>
            <div style="border-radius: 10px; overflow: hidden; border: 1px solid var(--border-gold); margin-bottom: 1.5rem; max-height: 360px;">
              <picture>
                <source id="article-source" srcset="" type="image/webp">
                <img id="article-img" src="" alt="" style="width: 100%; height: 100%; max-height: 360px; object-fit: cover;">
              </picture>
            </div>
            <div class="article-body" id="article-body"></div>
            <div class="ornament-divider" style="margin-top: 2rem;"><span class="ornament-diamond"></span></div>
            <div class="btn-group">
              <a href="collections.html" class="btn btn--gold">Explore All 20 Designs</a>
              <button type="button" class="btn btn--whatsapp" id="article-enquire-btn">${ICONS.whatsapp} Ask About a Design</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const wrapper = document.createElement("div");
    wrapper.innerHTML = html;
    document.body.appendChild(wrapper);

    document.querySelectorAll(".modal-overlay").forEach((overlay) => {
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay || e.target.closest("[data-close-modal]")) {
          closeModal(overlay);
        }
      });
    });

    document.addEventListener("keydown", (e) => {
      if (!activeModal) return;
      if (e.key === "Escape") {
        closeModal(activeModal);
      } else if (activeModal.id === "ssk-lightbox-modal") {
        if (e.key === "ArrowRight") stepLightbox(1);
        if (e.key === "ArrowLeft") stepLightbox(-1);
      }
    });

    document.getElementById("lightbox-prev").addEventListener("click", () => stepLightbox(-1));
    document.getElementById("lightbox-next").addEventListener("click", () => stepLightbox(1));
    document.getElementById("article-enquire-btn").addEventListener("click", () => {
      triggerWhatsAppEnquiry(`Hello ${SSK_CONFIG.businessName}, I read your jewellery journal and would like to enquire about your gold, silver, bridal, or customised jewellery collections.`);
    });
  }

  /* ---------- Enquiry Handler ---------- */
  function triggerWhatsAppEnquiry(customMessage, numberOverride) {
    const message =
      customMessage ||
      `Hello ${SSK_CONFIG.businessName}, I would like to enquire about your jewellery collections and customised designs.`;
    const waUrl = buildWhatsAppUrl(message, numberOverride);
    if (waUrl) {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  }

  /* ---------- Lightbox Viewer ---------- */
  let currentGalleryItems = [...SSK_PRODUCTS];
  let currentLightboxIndex = 0;

  function openLightbox(index, items) {
    ensureModalRoot();
    currentGalleryItems = items && items.length ? items : [...SSK_PRODUCTS];
    currentLightboxIndex = Math.max(0, Math.min(index, currentGalleryItems.length - 1));
    renderLightboxItem();
    openModal(document.getElementById("ssk-lightbox-modal"));
  }

  function stepLightbox(delta) {
    if (!currentGalleryItems.length) return;
    currentLightboxIndex = (currentLightboxIndex + delta + currentGalleryItems.length) % currentGalleryItems.length;
    renderLightboxItem();
  }

  function renderLightboxItem() {
    const item = currentGalleryItems[currentLightboxIndex];
    if (!item) return;
    document.getElementById("lightbox-source").srcset = item.imageWebp;
    const img = document.getElementById("lightbox-img");
    img.src = item.imageJpg;
    img.alt = `${item.title} — ${SSK_CONFIG.businessName}`;
    document.getElementById("lightbox-category").textContent = item.categoryLabel;
    document.getElementById("lightbox-title").textContent = item.title;
    document.getElementById("lightbox-desc").textContent = item.description;
    document.getElementById("lightbox-counter").textContent = `Design ${currentLightboxIndex + 1} of ${currentGalleryItems.length}`;

    const msg = `Hello ${SSK_CONFIG.businessName}, I would like to enquire about "${item.title}" (${item.categoryLabel}) shown on your website.`;
    document.getElementById("lightbox-wa-primary").href = buildWhatsAppUrl(msg, SSK_CONFIG.whatsappNumber);
    document.getElementById("lightbox-wa-secondary").href = buildWhatsAppUrl(msg, SSK_CONFIG.whatsappSecondaryNumber);
  }

  /* ---------- Gallery Renderer & Filter (All 20 Unique Designs) ---------- */
  function initGalleries() {
    const containers = document.querySelectorAll("[data-gallery-container]");
    if (!containers.length) return;

    containers.forEach((container) => {
      const mode = container.getAttribute("data-gallery-mode") || "showcase";
      const filterGroupId = container.getAttribute("data-filter-target");
      let activeFilter = "all";

      function updateFilterButtons(filterBar, value) {
        if (!filterBar) return;
        filterBar.querySelectorAll(".filter-btn").forEach((b) => {
          b.classList.toggle("active", (b.getAttribute("data-filter") || "all") === value);
        });
      }

      function render() {
        const filtered =
          activeFilter === "all"
            ? SSK_PRODUCTS
            : SSK_PRODUCTS.filter((p) => p.category === activeFilter);

        container.innerHTML = filtered
          .map((item, idx) => {
            return `
          <article class="jewellery-card reveal in-view" data-category="${item.category}">
            <div class="jewellery-card__media" data-open-lightbox="${idx}" role="button" tabindex="0" aria-label="View ${item.title} in full screen">
              <picture>
                <source srcset="${item.imageWebp}" type="image/webp">
                <img src="${item.imageJpg}" alt="${item.title} — ${SSK_CONFIG.businessName}" loading="lazy" width="1200" height="1200">
              </picture>
              <span class="jewellery-card__badge">${item.categoryLabel}</span>
              <span class="jewellery-card__zoom" aria-hidden="true">${ICONS.zoom}</span>
            </div>
            <div class="jewellery-card__body">
              <h3 class="jewellery-card__title">${item.title}</h3>
              <p class="jewellery-card__desc">${item.description}</p>
              <div class="jewellery-card__actions">
                <button type="button" class="btn btn--subtle" data-open-lightbox="${idx}">
                  View Design
                </button>
              </div>
            </div>
          </article>
        `;
          })
          .join("");

        const countEl = container.parentElement && container.parentElement.querySelector("[data-gallery-count]");
        if (countEl) {
          countEl.textContent = `Showing ${filtered.length} of ${SSK_PRODUCTS.length} original designs`;
        }

        container.querySelectorAll("[data-open-lightbox]").forEach((el) => {
          const handler = () => openLightbox(parseInt(el.getAttribute("data-open-lightbox"), 10), filtered);
          el.addEventListener("click", handler);
          el.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handler();
            }
          });
        });
      }

      const filterBar = filterGroupId ? document.getElementById(filterGroupId) : null;
      if (filterBar) {
        filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeFilter = btn.getAttribute("data-filter") || "all";
            updateFilterButtons(filterBar, activeFilter);
            render();
          });
        });
      }

      // Allow category buttons on collections page to jump directly to filtered gallery
      document.querySelectorAll("[data-jump-filter]").forEach((trigger) => {
        trigger.addEventListener("click", () => {
          const targetFilter = trigger.getAttribute("data-jump-filter");
          if (filterBar && targetFilter) {
            activeFilter = targetFilter;
            updateFilterButtons(filterBar, activeFilter);
            render();
          }
        });
      });

      render();
    });
  }

  /* ---------- Blog Grid & Article Reader ---------- */
  function initBlog() {
    const blogContainer = document.getElementById("ssk-blog-grid");
    if (!blogContainer) return;

    blogContainer.innerHTML = SSK_ARTICLES.map(
      (article, idx) => `
      <article class="blog-card ${idx === 0 ? "blog-card--featured" : ""} reveal in-view">
        <div class="blog-card__media">
          <picture>
            <source srcset="${article.imageWebp}" type="image/webp">
            <img src="${article.imageJpg}" alt="${article.title} — SSK Jewellery Journal" loading="lazy" width="1200" height="1200">
          </picture>
          <span class="blog-card__tag">${article.category}</span>
        </div>
        <div class="blog-card__body">
          <div class="blog-card__meta">Article ${article.number} &bull; ${article.readTime}</div>
          <h3>${article.title}</h3>
          <p>${article.excerpt}</p>
          <button type="button" class="blog-card__link" data-read-article="${article.id}">
            Read Article ${ICONS.arrowRight}
          </button>
        </div>
      </article>
    `
    ).join("");

    blogContainer.querySelectorAll("[data-read-article]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const article = SSK_ARTICLES.find((a) => a.id === btn.getAttribute("data-read-article"));
        if (!article) return;
        ensureModalRoot();
        document.getElementById("article-meta").textContent = `${article.category} • Article ${article.number} • ${article.readTime}`;
        document.getElementById("article-title").textContent = article.title;
        document.getElementById("article-source").srcset = article.imageWebp;
        const img = document.getElementById("article-img");
        img.src = article.imageJpg;
        img.alt = article.title;
        document.getElementById("article-body").innerHTML = article.sections
          .map((s) => `<h4>${s.heading}</h4><p>${s.text}</p>`)
          .join("");
        openModal(document.getElementById("ssk-article-modal"));
      });
    });
  }

  /* ---------- Contact Form Handling (Honest, No Fake Server Claim) ---------- */
  function initContactForm() {
    const form = document.getElementById("ssk-contact-form");
    if (!form) return;

    const status = document.getElementById("ssk-form-status");
    const waPrepBtn = document.getElementById("ssk-form-wa-btn");

    function buildFormMessage() {
      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const email = form.email.value.trim();
      const interest = form.interest ? form.interest.value : "Jewellery Enquiry";
      const message = form.message.value.trim();
      return [
        `Hello ${SSK_CONFIG.businessName},`,
        `Name: ${name || "Not provided"}`,
        `Phone: ${phone || "Not provided"}`,
        `Email: ${email || "Not provided"}`,
        `Category: ${interest}`,
        `Message: ${message || "I would like to know more about your jewellery collections."}`
      ].join("\n");
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const msg = buildFormMessage();
      const interest = form.interest ? form.interest.value : "Jewellery Enquiry";
      const waPrimary = buildWhatsAppUrl(msg, SSK_CONFIG.whatsappNumber);
      const waSecondary = buildWhatsAppUrl(msg, SSK_CONFIG.whatsappSecondaryNumber);
      const mailUrl = buildMailtoUrl(`Jewellery Enquiry: ${interest}`, msg);

      status.classList.add("visible");
      status.innerHTML = `
        <strong>Your enquiry message is ready!</strong><br>
        Please note: this website does not automatically send form submissions to a server. Choose any option below to send your enquiry directly to ${SSK_CONFIG.businessName}.<br>
        <div class="btn-group btn-group--left" style="margin-top: 1rem; gap: 0.65rem;">
          <a href="${waPrimary}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp">${ICONS.whatsapp} WhatsApp ${SSK_CONFIG.phoneDisplay}</a>
          <a href="${waSecondary}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp">${ICONS.whatsapp} WhatsApp ${SSK_CONFIG.phoneSecondaryDisplay}</a>
          <a href="${mailUrl}" class="btn btn--gold">${ICONS.mail} Send via Email App</a>
          <button type="button" class="btn btn--subtle" id="status-copy-btn">${ICONS.copy} Copy Message</button>
        </div>
      `;
      document.getElementById("status-copy-btn").addEventListener("click", () => copyText(msg, "Enquiry details copied!"));
      showToast("Enquiry message ready to send via WhatsApp or Email.");
    });

    if (waPrepBtn) {
      waPrepBtn.addEventListener("click", () => {
        if (!form.name.value.trim() && !form.message.value.trim()) {
          triggerWhatsAppEnquiry();
          return;
        }
        triggerWhatsAppEnquiry(buildFormMessage(), SSK_CONFIG.whatsappNumber);
      });
    }
  }

  /* ---------- Official Links & Contact Bindings ---------- */
  function initConfigBindings() {
    document.querySelectorAll("[data-whatsapp-trigger]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        const customMsg = el.getAttribute("data-whatsapp-msg");
        const num = el.getAttribute("data-whatsapp-num");
        triggerWhatsAppEnquiry(customMsg, num);
      });
    });

    document.querySelectorAll("[data-social]").forEach((el) => {
      const platform = el.getAttribute("data-social");
      if (platform === "instagram") {
        el.href = SSK_CONFIG.instagramUrl;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      } else if (platform === "facebook") {
        el.href = SSK_CONFIG.facebookUrl;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      } else if (platform === "whatsapp") {
        const defaultMsg = `Hello ${SSK_CONFIG.businessName}, I would like to enquire about your jewellery collections and customised designs.`;
        el.href = buildWhatsAppUrl(defaultMsg, SSK_CONFIG.whatsappNumber);
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      }
    });
  }

  /* ---------- Header, Mobile Drawer, Back-to-Top, Reveal ---------- */
  function initChrome() {
    const header = document.querySelector(".site-header");
    const topBtn = document.getElementById("back-to-top");

    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("scrolled", y > 24);
      if (topBtn) topBtn.classList.toggle("visible", y > 380);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (topBtn) {
      topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    const toggleBtn = document.querySelector(".nav-toggle");
    const drawer = document.querySelector(".mobile-nav");
    const backdrop = document.querySelector(".mobile-nav-backdrop");
    const closeBtn = document.querySelector(".mobile-nav__close");

    function setDrawer(open) {
      if (!drawer || !backdrop) return;
      drawer.classList.toggle("open", open);
      backdrop.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      if (toggleBtn) toggleBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    if (toggleBtn) toggleBtn.addEventListener("click", () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
    if (backdrop) backdrop.addEventListener("click", () => setDrawer(false));
    if (drawer) {
      drawer.querySelectorAll("a, button[data-whatsapp-trigger]").forEach((link) => {
        link.addEventListener("click", () => setDrawer(false));
      });
    }

    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && reveals.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("in-view"));
    }
  }

  /* ---------- Initialize ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initChrome();
    initConfigBindings();
    initGalleries();
    initBlog();
    initContactForm();
  });
})();
