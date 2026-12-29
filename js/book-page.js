/* =========================================================
   js/book-page.js — صفحة الكتاب الموحّدة (للكتاب الحالي وجميع الكتب القادمة)
   ========================================================= */

window.BookPageView = (function () {
  function buildWhatsappPurchaseUrl(whatsappNumber, bookTitle, priceText, t) {
    const num = (whatsappNumber || "").replace(/[^0-9]/g, "");
    const msg = t.waBuyTemplate
      .replace("{TITLE}", bookTitle)
      .replace("{PRICE}", priceText);
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(msg);
  }

  function buildWhatsappContactUrl(whatsappNumber, bookTitle, lang) {
    const num = (whatsappNumber || "").replace(/[^0-9]/g, "");
    const text =
      lang === "en"
        ? "Hello, I have a question about the book: " + bookTitle
        : "مرحباً، لدي استفسار بخصوص كتاب: " + bookTitle;
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(text);
  }

  function buildGmailComposeUrl(email, subject) {
    return (
      "https://mail.google.com/mail/?view=cm&fs=1&to=" +
      encodeURIComponent(email) +
      "&su=" +
      encodeURIComponent(subject)
    );
  }

  function renderChaptersList(chapters, openFirst) {
    return (chapters || [])
      .map(function (ch, idx) {
        const topicsHtml = (ch.topics || []).map(function (item) { return "<li>" + item + "</li>"; }).join("");
        return (
          '<details class="chapter-item"' + (openFirst && idx === 0 ? " open" : "") + '>' +
            '<summary>' + ch.title + '</summary>' +
            '<ul class="chapter-topics">' + topicsHtml + '</ul>' +
          '</details>'
        );
      })
      .join("");
  }

  function renderPaidTocHtml(freeEd, paidEd, t) {
    if (paidEd.includeFreeChapters !== false && freeEd && freeEd.chapters && freeEd.chapters.length) {
      return (
        '<div class="toc-part-label">' + t.partFoundation + '</div>' +
        renderChaptersList(freeEd.chapters, true) +
        '<div class="toc-part-label">' + t.partAdvanced + '</div>' +
        renderChaptersList(paidEd.chapters, false)
      );
    }
    return renderChaptersList(paidEd.chapters, true);
  }

  function render(book, allBooks, lang, t, onOpenBook, onOpenPreview, onOpenDownload) {
    const data = book[lang] || book.ar;
    const freeEd = data.freeEdition;
    const paidEd = data.paidEdition;
    const author = window.CatalogView.resolveAuthor(book, lang);

    const contentEl = document.getElementById("bookDetailContent");
    const breadcrumbEl = document.getElementById("breadcrumbTitle");
    const relatedGrid = document.getElementById("relatedGrid");
    const relatedSection = document.getElementById("relatedSection");
    const relatedHeading = document.getElementById("relatedHeading");

    breadcrumbEl.textContent = data.title;
    relatedHeading.textContent = t.relatedTitle;

    const waBuyUrl = buildWhatsappPurchaseUrl(author.whatsappNumber, paidEd.title, paidEd.priceText, t);
    const waContactUrl = buildWhatsappContactUrl(author.whatsappNumber, data.title, lang);
    const gmailUrl = buildGmailComposeUrl(author.email, t.mailSubjectPrefix + " - " + data.title);
    const telClean = (author.phoneDisplay || "").replace(/[^0-9+]/g, "");

    const freeHighlights = (freeEd.highlights || []).map(function (h) { return "<li>" + h + "</li>"; }).join("");
    const paidHighlights = (paidEd.highlights || []).map(function (h) { return "<li>" + h + "</li>"; }).join("");

    contentEl.innerHTML =
      '<div class="detail-hero">' +
        '<div class="detail-cover-wrap">' +
          window.CatalogView.renderCoverElement(book, data, author, lang, true) +
        '</div>' +
        '<div class="detail-info">' +
          '<div class="detail-badges">' +
            '<span class="badge badge-free">' + t.editionsBadge + '</span>' +
          '</div>' +
          '<h1>' + data.title + '</h1>' +
          '<p class="detail-subtitle">' + data.subtitle + '</p>' +
          '<p class="detail-summary">' + data.fullDesc + '</p>' +
          '<div class="specs-grid">' +
            '<div class="spec-item"><span>' + t.specAuthor + '</span><strong>' + author.name + '</strong></div>' +
            '<div class="spec-item"><span>' + t.specCategory + '</span><strong>' + data.category + '</strong></div>' +
            '<div class="spec-item"><span>' + t.specLevel + '</span><strong>' + data.level + '</strong></div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      /* بطاقتا النسخة المجانية والنسخة المدفوعة — بدون تكرار اللغات أو صيغة الملفات */
      '<div class="editions-grid">' +
        '<article class="edition-card is-free">' +
          '<div class="edition-header">' +
            '<span class="badge badge-free">' + t.freeEditionBadge + '</span>' +
            '<span class="edition-price">' + freeEd.priceText + '</span>' +
          '</div>' +
          '<h2>' + freeEd.title + '</h2>' +
          '<p class="edition-sub">' + freeEd.subtitle + '</p>' +
          '<div class="edition-meta">' +
            '<span>' + freeEd.pages + '</span>' +
          '</div>' +
          '<p class="edition-desc">' + freeEd.desc + '</p>' +
          '<ul class="check-list">' + freeHighlights + '</ul>' +
          '<div class="edition-actions">' +
            '<button type="button" class="btn btn-free" id="openDownloadBtn">' + t.downloadBtn + '</button>' +
            '<button type="button" class="btn btn-outline" id="previewFreeBtn">' + t.previewBtn + '</button>' +
          '</div>' +
        '</article>' +

        '<article class="edition-card is-paid">' +
          '<div class="edition-header">' +
            '<span class="badge badge-paid">' + t.paidEditionBadge + '</span>' +
            '<span class="edition-price">' + paidEd.priceText + '</span>' +
          '</div>' +
          '<h2>' + paidEd.title + '</h2>' +
          '<p class="edition-sub">' + paidEd.subtitle + '</p>' +
          '<div class="edition-meta">' +
            '<span>' + paidEd.pages + '</span>' +
          '</div>' +
          '<p class="edition-desc">' + paidEd.desc + '</p>' +
          '<ul class="check-list">' + paidHighlights + '</ul>' +
          '<div class="edition-actions">' +
            '<a class="btn btn-whatsapp" href="' + waBuyUrl + '" target="_blank" rel="noopener">' + t.orderWhatsappBtn + '</a>' +
            '<button type="button" class="btn btn-outline" id="previewPaidBtn">' + t.previewBtn + '</button>' +
          '</div>' +
        '</article>' +
      '</div>' +

      /* الفهرس التفاعلي (مع فصول المجاني داخل المدفوع) + بطاقة المؤلف بدون زر نسخ */
      '<div class="detail-layout">' +
        '<div class="panel-card">' +
          '<h2>' + t.chaptersTitle + '</h2>' +
          '<div class="toc-tabs">' +
            '<button type="button" class="toc-tab-btn active" data-toc="free">' + t.tabFreeToc + '</button>' +
            '<button type="button" class="toc-tab-btn" data-toc="paid">' + t.tabPaidToc + '</button>' +
          '</div>' +
          '<div id="tocFreePanel">' + renderChaptersList(freeEd.chapters, true) + '</div>' +
          '<div id="tocPaidPanel" class="hidden">' + renderPaidTocHtml(freeEd, paidEd, t) + '</div>' +
        '</div>' +

        '<div class="panel-card author-book-box">' +
          '<h2>' + t.authorCardTitle + '</h2>' +
          '<div class="author-book-header">' +
            '<div class="author-mini-avatar" aria-hidden="true">' + author.initials + '</div>' +
            '<div>' +
              '<h3>' + author.name + '</h3>' +
              '<small>' + author.role + '</small>' +
            '</div>' +
          '</div>' +
          '<p style="margin:0;color:var(--muted);font-size:0.9rem;">' + author.bio + '</p>' +
          '<ul class="author-contact-list">' +
            '<li>' +
              '<span>' + t.phoneLabel + '</span>' +
              '<a class="ltr-inline" href="tel:' + telClean + '">' + author.phoneDisplay + '</a>' +
            '</li>' +
            '<li>' +
              '<span>' + t.emailLabel + '</span>' +
              '<a class="ltr-inline" href="' + gmailUrl + '" target="_blank" rel="noopener">' + author.email + '</a>' +
            '</li>' +
          '</ul>' +
          '<div class="detail-actions">' +
            '<a class="btn btn-whatsapp btn-sm" href="' + waContactUrl + '" target="_blank" rel="noopener">' + t.whatsappBtn + '</a>' +
            '<a class="btn btn-outline btn-sm" href="' + gmailUrl + '" target="_blank" rel="noopener">' + t.emailBtn + '</a>' +
          '</div>' +
        '</div>' +
      '</div>';

    // تبديل تبويب الفهرس
    const tocTabs = contentEl.querySelectorAll(".toc-tab-btn");
    const freePanel = document.getElementById("tocFreePanel");
    const paidPanel = document.getElementById("tocPaidPanel");
    tocTabs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const which = btn.getAttribute("data-toc");
        tocTabs.forEach(function (b) { b.classList.toggle("active", b === btn); });
        freePanel.classList.toggle("hidden", which !== "free");
        paidPanel.classList.toggle("hidden", which !== "paid");
      });
    });

    // زر "تحميل" الواحد — يفتح نافذة اختيار العربية أو الإنجليزية
    document.getElementById("openDownloadBtn").addEventListener("click", function () {
      onOpenDownload(freeEd);
    });

    // أزرار المعاينة
    document.getElementById("previewFreeBtn").addEventListener("click", function () {
      onOpenPreview({
        title: freeEd.title,
        previewTitle: freeEd.previewTitle,
        previewParagraphs: freeEd.previewParagraphs,
        actionType: "download",
        freeEd: freeEd,
        actionLabel: t.downloadBtn
      });
    });

    document.getElementById("previewPaidBtn").addEventListener("click", function () {
      onOpenPreview({
        title: paidEd.title,
        previewTitle: paidEd.previewTitle,
        previewParagraphs: paidEd.previewParagraphs,
        actionType: "whatsapp",
        actionUrl: waBuyUrl,
        actionLabel: t.orderWhatsappBtn
      });
    });

    // الكتب الأخرى المقترحة
    const others = allBooks.filter(function (b) { return b.id !== book.id; }).slice(0, 3);
    relatedGrid.innerHTML = "";
    if (!others.length) {
      relatedSection.classList.add("hidden");
    } else {
      relatedSection.classList.remove("hidden");
      const frag = document.createDocumentFragment();
      others.forEach(function (other) {
        frag.appendChild(window.CatalogView.createBookCard(other, lang, t, onOpenBook));
      });
      relatedGrid.appendChild(frag);
    }
  }

  return {
    buildGmailComposeUrl: buildGmailComposeUrl,
    buildWhatsappPurchaseUrl: buildWhatsappPurchaseUrl,
    render: render
  };
})();
