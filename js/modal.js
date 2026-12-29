/* =========================================================
   js/modal.js — نافذة معاينة المقتطف + نافذة اختيار لغة التحميل
   ========================================================= */

window.SiteModals = (function () {
  let prevModal, prevEyebrow, prevTitle, prevBody, prevFooter;
  let dlModal, dlEyebrow, dlTitle, dlBody;

  function init() {
    prevModal = document.getElementById("previewModal");
    prevEyebrow = document.getElementById("modalEyebrow");
    prevTitle = document.getElementById("modalTitle");
    prevBody = document.getElementById("modalBody");
    prevFooter = document.getElementById("modalFooter");

    dlModal = document.getElementById("downloadModal");
    dlEyebrow = document.getElementById("dlModalEyebrow");
    dlTitle = document.getElementById("dlModalTitle");
    dlBody = document.getElementById("dlModalBody");

    document.getElementById("closeModalBtn").addEventListener("click", closePreview);
    prevModal.addEventListener("click", function (e) { if (e.target === prevModal) closePreview(); });

    document.getElementById("closeDlModalBtn").addEventListener("click", closeDownload);
    dlModal.addEventListener("click", function (e) { if (e.target === dlModal) closeDownload(); });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (!prevModal.classList.contains("hidden")) closePreview();
        if (!dlModal.classList.contains("hidden")) closeDownload();
      }
    });
  }

  function openDownload(freeEd, t) {
    dlEyebrow.textContent = t.dlModalEyebrow;
    dlTitle.textContent = t.dlModalTitle + " — " + freeEd.title;

    const arPages = (freeEd.pagesByLang && freeEd.pagesByLang.ar) || freeEd.pages || "";
    const enPages = (freeEd.pagesByLang && freeEd.pagesByLang.en) || freeEd.pages || "";

    let html = '<div class="dl-choices">';
    if (freeEd.files && freeEd.files.ar) {
      html +=
        '<a class="dl-choice-card" href="' + freeEd.files.ar + '" download>' +
          '<div>' +
            '<div>' + t.dlArabicTitle + '</div>' +
            '<div class="dl-choice-meta">' + arPages + ' • ' + t.dlClickHint + '</div>' +
          '</div>' +
          '<span class="btn btn-free btn-sm">' + t.downloadBtn + '</span>' +
        '</a>';
    }
    if (freeEd.files && freeEd.files.en) {
      html +=
        '<a class="dl-choice-card" href="' + freeEd.files.en + '" download>' +
          '<div>' +
            '<div>' + t.dlEnglishTitle + '</div>' +
            '<div class="dl-choice-meta">' + enPages + ' • ' + t.dlClickHint + '</div>' +
          '</div>' +
          '<span class="btn btn-navy btn-sm">' + t.downloadBtn + '</span>' +
        '</a>';
    }
    html += '</div>';

    dlBody.innerHTML = html;
    dlModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeDownload() {
    dlModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function openPreview(payload, t) {
    prevEyebrow.textContent = t.modalEyebrow;
    prevTitle.textContent = payload.title;

    const parasHtml = (payload.previewParagraphs || [])
      .map(function (p) { return "<p>" + p + "</p>"; })
      .join("");
    prevBody.innerHTML = "<h4>" + (payload.previewTitle || "") + "</h4>" + parasHtml;

    let actionBtn = "";
    if (payload.actionType === "download") {
      actionBtn = '<button type="button" class="btn btn-free" id="modalDownloadTrigger">' + payload.actionLabel + '</button>';
    } else if (payload.actionType === "whatsapp" && payload.actionUrl) {
      actionBtn = '<a class="btn btn-whatsapp" href="' + payload.actionUrl + '" target="_blank" rel="noopener">' + payload.actionLabel + '</a>';
    }

    prevFooter.innerHTML =
      actionBtn +
      '<button type="button" class="btn btn-outline" id="modalDoneBtn">' + t.modalClose + '</button>';

    document.getElementById("modalDoneBtn").addEventListener("click", closePreview);
    const dlTrigger = document.getElementById("modalDownloadTrigger");
    if (dlTrigger) {
      dlTrigger.addEventListener("click", function () {
        closePreview();
        openDownload(payload.freeEd, t);
      });
    }

    prevModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closePreview() {
    prevModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  return {
    init: init,
    openPreview: openPreview,
    openDownload: openDownload
  };
})();
