/* =========================================================
   js/catalog.js — عرض بطاقة واحدة بغلاف أمامي حقيقي لكل كتاب
   ========================================================= */

window.CatalogView = (function () {
  function resolveAuthor(book, lang) {
    const fallback = window.SITE_CONFIG.author;
    const src = book.author || fallback;
    return {
      name: (src.name && (src.name[lang] || src.name.ar)) || fallback.name[lang],
      role: (src.role && (src.role[lang] || src.role.ar)) || fallback.role[lang],
      initials: (src.initials && (src.initials[lang] || src.initials.ar)) || fallback.initials[lang],
      bio: (src.bio && (src.bio[lang] || src.bio.ar)) || fallback.bio[lang],
      phoneDisplay: src.phoneDisplay || fallback.phoneDisplay,
      whatsappNumber: src.whatsappNumber || fallback.whatsappNumber,
      email: src.email || fallback.email
    };
  }

  function renderCoverElement(book, data, author, lang, isDetail) {
    const imgSrc = book.coverImage && (book.coverImage[lang] || book.coverImage.ar || book.coverImage.en);
    if (imgSrc) {
      const cls = isDetail ? "detail-front-cover" : "book-front-cover";
      return '<img class="' + cls + '" src="' + imgSrc + '" alt="' + data.title + '" loading="lazy" />';
    }
    return (
      '<div class="book-fallback-cover">' +
        '<div>' +
          '<span class="fb-cat">' + data.category + '</span>' +
          '<h3 class="fb-title">' + data.title + '</h3>' +
        '</div>' +
        '<div class="fb-author">' + author.name + '</div>' +
      '</div>'
    );
  }

  function createBookCard(book, lang, t, onOpenBook) {
    const data = book[lang] || book.ar;
    const author = resolveAuthor(book, lang);
    const freeEd = data.freeEdition;
    const paidEd = data.paidEdition;

    const card = document.createElement("article");
    card.className = "book-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", data.title);

    card.innerHTML =
      '<div class="book-cover-stage">' +
        renderCoverElement(book, data, author, lang, false) +
      '</div>' +
      '<div class="book-card-body">' +
        '<div class="book-badges-row">' +
          '<span class="badge badge-free">' + t.editionsBadge + '</span>' +
          '<span class="badge badge-lang">' + data.level + '</span>' +
        '</div>' +
        '<h3 class="book-card-title">' + data.title + '</h3>' +
        '<p class="book-card-sub">' + data.subtitle + '</p>' +
        '<div class="book-author-row">' +
          '<span>' + t.authorLabel + '</span>' +
          '<strong>' + author.name + '</strong>' +
        '</div>' +
        '<p class="book-desc">' + data.shortDesc + '</p>' +
        '<div class="book-card-footer">' +
          '<span class="editions-summary">' +
            '<span class="free-tag">' + (freeEd ? freeEd.priceText : t.freeTag) + '</span>' +
            (paidEd ? ' &nbsp;•&nbsp; ' + t.paidFrom + ' ' + paidEd.priceText : '') +
          '</span>' +
          '<span class="open-link">' + t.openBook + '</span>' +
        '</div>' +
      '</div>';

    card.addEventListener("click", function () {
      onOpenBook(book.id);
    });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onOpenBook(book.id);
      }
    });

    return card;
  }

  function renderStats(books, t, container) {
    container.innerHTML =
      '<div class="stat-pill"><strong>' + books.length + '</strong> ' + t.statBooks + '</div>' +
      '<div class="stat-pill">' + t.statEditions + '</div>' +
      '<div class="stat-pill">' + t.statPractical + '</div>';
  }

  function renderGrid(books, lang, t, gridEl, countEl, emptyEl, onOpenBook) {
    gridEl.innerHTML = "";
    countEl.textContent = t.resultsPrefix + " " + books.length + " " + t.resultsSuffix;

    if (!books.length) {
      emptyEl.classList.remove("hidden");
      return;
    }

    emptyEl.classList.add("hidden");
    const frag = document.createDocumentFragment();
    books.forEach(function (book) {
      frag.appendChild(createBookCard(book, lang, t, onOpenBook));
    });
    gridEl.appendChild(frag);
  }

  return {
    resolveAuthor: resolveAuthor,
    renderCoverElement: renderCoverElement,
    createBookCard: createBookCard,
    renderStats: renderStats,
    renderGrid: renderGrid
  };
})();
