/* =========================================================
   js/app.js — نقطة التشغيل الرئيسية، البحث، البريد، والتنقل
   ========================================================= */

(function () {
  const state = {
    lang: (window.localStorage && localStorage.getItem("site_lang")) || window.SITE_CONFIG.defaultLang || "ar",
    query: ""
  };

  const els = {};
  let toastTimer = null;

  function cacheElements() {
    els.catalogView = document.getElementById("catalogView");
    els.bookDetailView = document.getElementById("bookDetailView");
    els.booksGrid = document.getElementById("booksGrid");
    els.resultsCount = document.getElementById("resultsCount");
    els.emptyState = document.getElementById("emptyState");
    els.searchInput = document.getElementById("searchInput");
    els.resetFiltersBtn = document.getElementById("resetFiltersBtn");
    els.backToCatalogBtn = document.getElementById("backToCatalogBtn");
    els.menuToggle = document.getElementById("menuToggle");
    els.navLinks = document.querySelector(".nav-links");
    els.langSwitchBtn = document.getElementById("langSwitchBtn");
    els.toast = document.getElementById("toast");
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      els.toast.classList.add("hidden");
    }, 3200);
  }

  function applyLanguageAndConfig() {
    const lang = state.lang;
    const t = window.UI_TEXT[lang];
    const site = window.SITE_CONFIG.site[lang];
    const author = window.SITE_CONFIG.author;

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.getElementById("brandMark").textContent = site.brandMark;
    document.getElementById("siteName").textContent = site.name;
    document.getElementById("siteTagline").textContent = site.tagline;
    document.getElementById("heroBadge").textContent = site.heroBadge;
    document.getElementById("heroTitle").textContent = site.heroTitle;
    document.getElementById("heroSubtitle").textContent = site.heroSubtitle;

    els.langSwitchBtn.textContent = t.switchLangBtn;
    document.getElementById("navHomeBtn").textContent = t.navHome;
    document.getElementById("navAboutBtn").textContent = t.navAbout;

    els.searchInput.placeholder = t.searchPlaceholder;
    document.getElementById("emptyText").textContent = t.emptyText;
    els.resetFiltersBtn.textContent = t.resetBtn;
    els.backToCatalogBtn.textContent = t.backToCatalog;

    // قسم المؤلف والتواصل (بدون زر نسخ)
    document.getElementById("aboutEyebrow").textContent = t.aboutEyebrow;
    document.getElementById("authorInitials").textContent = author.initials[lang];
    document.getElementById("authorName").textContent = author.name[lang];
    document.getElementById("authorBio").textContent = author.bio[lang];

    const telClean = (author.phoneDisplay || "").replace(/[^0-9+]/g, "");
    const waNum = (author.whatsappNumber || "").replace(/[^0-9]/g, "");
    const gmailUrl = window.BookPageView.buildGmailComposeUrl(author.email, t.mailSubjectPrefix);

    document.getElementById("authorContactStrip").innerHTML =
      '<div class="contact-pill"><strong>' + t.phoneLabel + '</strong> <a class="ltr-inline" href="tel:' + telClean + '">' + author.phoneDisplay + '</a></div>' +
      '<div class="contact-pill"><strong>' + t.emailLabel + '</strong> <a class="ltr-inline" href="' + gmailUrl + '" target="_blank" rel="noopener">' + author.email + '</a></div>';

    document.getElementById("authorLinks").innerHTML =
      '<a class="btn btn-whatsapp" href="https://wa.me/' + waNum + '" target="_blank" rel="noopener">' + t.whatsappBtn + '</a>' +
      '<a class="btn btn-outline" href="' + gmailUrl + '" target="_blank" rel="noopener">' + t.emailBtn + '</a>';

    document.getElementById("footerCopy").textContent =
      "© " + window.SITE_CONFIG.copyrightYear + " " + site.name + " — " + t.footerRights;

    window.CatalogView.renderStats(window.BOOKS_DATA, t, document.getElementById("heroStats"));
    window.SiteAuth.setLang(lang);
  }

  function getFilteredBooks() {
    const lang = state.lang;
    const q = state.query.trim().toLowerCase();
    return window.BOOKS_DATA.filter(function (book) {
      if (!q) return true;
      const author = window.CatalogView.resolveAuthor(book, lang);
      const ar = book.ar || {};
      const en = book.en || {};
      const haystack = [
        ar.title, ar.subtitle, ar.shortDesc, ar.category,
        ar.freeEdition && ar.freeEdition.title, ar.paidEdition && ar.paidEdition.title,
        en.title, en.subtitle, en.shortDesc, en.category,
        en.freeEdition && en.freeEdition.title, en.paidEdition && en.paidEdition.title,
        author.name
      ].join(" ").toLowerCase();
      return haystack.indexOf(q) !== -1;
    });
  }

  function refreshCatalog() {
    window.CatalogView.renderGrid(
      getFilteredBooks(),
      state.lang,
      window.UI_TEXT[state.lang],
      els.booksGrid,
      els.resultsCount,
      els.emptyState,
      openBookById
    );
  }

  function openBookById(bookId) {
    window.location.hash = "book/" + encodeURIComponent(bookId);
  }

  function openPreview(payload) {
    window.SiteModals.openPreview(payload, window.UI_TEXT[state.lang]);
  }

  function openDownload(freeEd) {
    window.SiteModals.openDownload(freeEd, window.UI_TEXT[state.lang]);
  }

  function showCatalog() {
    els.bookDetailView.classList.add("hidden");
    els.catalogView.classList.remove("hidden");
    document.title = window.SITE_CONFIG.site[state.lang].name;
  }

  function showBook(bookId) {
    const book = window.BOOKS_DATA.find(function (b) { return b.id === bookId; });
    if (!book) {
      showCatalog();
      return;
    }
    const lang = state.lang;
    const t = window.UI_TEXT[lang];
    window.BookPageView.render(book, window.BOOKS_DATA, lang, t, openBookById, openPreview, openDownload);
    els.catalogView.classList.add("hidden");
    els.bookDetailView.classList.remove("hidden");
    document.title = (book[lang] || book.ar).title + " | " + window.SITE_CONFIG.site[lang].name;
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function handleRoute() {
    const hash = window.location.hash || "#home";
    if (hash.indexOf("#book/") === 0) {
      showBook(decodeURIComponent(hash.slice(6)));
    } else {
      showCatalog();
      if (hash === "#about") {
        const target = document.getElementById("about");
        if (target) target.scrollIntoView({ behavior: "smooth" });
      }
    }
    els.navLinks.classList.remove("open");
    els.menuToggle.setAttribute("aria-expanded", "false");
  }

  function toggleLanguage() {
    state.lang = state.lang === "ar" ? "en" : "ar";
    if (window.localStorage) localStorage.setItem("site_lang", state.lang);
    applyLanguageAndConfig();
    refreshCatalog();
    handleRoute();
  }

  function bindEvents() {
    els.langSwitchBtn.addEventListener("click", toggleLanguage);

    els.searchInput.addEventListener("input", function (e) {
      state.query = e.target.value;
      refreshCatalog();
    });

    els.resetFiltersBtn.addEventListener("click", function () {
      state.query = "";
      els.searchInput.value = "";
      refreshCatalog();
    });

    els.backToCatalogBtn.addEventListener("click", function () {
      window.location.hash = "home";
      window.scrollTo({ top: 0, behavior: "instant" });
    });

    els.menuToggle.addEventListener("click", function () {
      const isOpen = els.navLinks.classList.toggle("open");
      els.menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    window.addEventListener("hashchange", handleRoute);
  }

  function init() {
    cacheElements();
    window.SiteModals.init();
    window.SiteAuth.init(state.lang, showToast);
    applyLanguageAndConfig();
    refreshCatalog();
    bindEvents();
    handleRoute();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
