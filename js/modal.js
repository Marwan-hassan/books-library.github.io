/* =========================================================
   js/modal.js — نافذة معاينة المقتطف من الكتاب
   ========================================================= */

window.PreviewModal = (function () {
  let modalEl, eyebrowEl, titleEl, bodyEl, footerEl, closeBtn;

  function init() {
    modalEl = document.getElementById("previewModal");
    eyebrowEl = document.getElementById("modalEyebrow");
    titleEl = document.getElementById("modalTitle");
    bodyEl = document.getElementById("modalBody");
    footerEl = document.getElementById("modalFooter");
    closeBtn = document.getElementById("closeModalBtn");

    closeBtn.addEventListener("click", close);
    modalEl.addEventListener("click", function (e) {
      if (e.target === modalEl) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modalEl.classList.contains("hidden")) close();
    });
  }

  function open(payload, t) {
    eyebrowEl.textContent = t.modalEyebrow;
    titleEl.textContent = payload.title;

    const parasHtml = (payload.previewParagraphs || [])
      .map(function (p) { return "<p>" + p + "</p>"; })
      .join("");
    bodyEl.innerHTML = "<h4>" + (payload.previewTitle || "") + "</h4>" + parasHtml;

    let actionBtn = "";
    if (payload.actionUrl) {
      if (payload.isFree) {
        actionBtn = '<a class="btn btn-free" href="' + payload.actionUrl + '" download>' + payload.actionLabel + '</a>';
      } else {
        actionBtn = '<a class="btn btn-primary" href="' + payload.actionUrl + '" target="_blank" rel="noopener">' + payload.actionLabel + '</a>';
      }
    }

    footerEl.innerHTML =
      actionBtn +
      '<button type="button" class="btn btn-outline" id="modalDoneBtn">' + t.modalClose + '</button>';

    document.getElementById("modalDoneBtn").addEventListener("click", close);
    modalEl.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function close() {
    modalEl.classList.add("hidden");
    document.body.style.overflow = "";
  }

  return {
    init: init,
    open: open,
    close: close
  };
})();
