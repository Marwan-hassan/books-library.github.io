/* =========================================================
   js/auth.js — نظام التسجيل بالبريد الإلكتروني (في الصفحة والنافذة المنبثقة)
   ========================================================= */

window.EmailAuth = (function () {
  const STORAGE_KEY = "library_registered_user";
  let currentLang = "ar";
  let onToast = function () {};

  function getSavedUser() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveUser(user) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } catch (e) {}
  }

  function clearUser() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function sendToOptionalEndpoint(user) {
    const endpoint = window.SITE_CONFIG.emailRegistrationEndpoint;
    if (!endpoint || !window.fetch) return;
    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(user)
    }).catch(function () {});
  }

  function register(name, email) {
    const t = window.UI_TEXT[currentLang];
    const cleanName = (name || "").trim();
    const cleanEmail = (email || "").trim();

    if (!cleanName) return { ok: false, message: t.regErrorName };
    if (!isValidEmail(cleanEmail)) return { ok: false, message: t.regErrorEmail };

    const user = {
      name: cleanName,
      email: cleanEmail,
      date: new Date().toISOString()
    };
    saveUser(user);
    sendToOptionalEndpoint(user);
    syncUI();
    onToast(t.regSuccessToast);
    return { ok: true, user: user };
  }

  function logout() {
    clearUser();
    syncUI();
    closeModal();
  }

  function syncUI() {
    const t = window.UI_TEXT[currentLang];
    const user = getSavedUser();

    // زر الشريط العلوي
    const navBtn = document.getElementById("authNavBtn");
    if (navBtn) {
      if (user) {
        navBtn.textContent = user.name;
        navBtn.classList.add("logged-in");
      } else {
        navBtn.textContent = t.authNavBtn;
        navBtn.classList.remove("logged-in");
      }
    }

    // نصوص القسم المدمج في الصفحة
    document.getElementById("regEyebrow").textContent = t.regEyebrow;
    document.getElementById("regTitle").textContent = t.regTitle;
    document.getElementById("regDesc").textContent = t.regDesc;
    document.getElementById("regNameLabel").textContent = t.regNameLabel;
    document.getElementById("regNameInput").placeholder = t.regNamePlaceholder;
    document.getElementById("regEmailLabel").textContent = t.regEmailLabel;
    document.getElementById("regEmailInput").placeholder = t.regEmailPlaceholder;
    document.getElementById("regSubmitBtn").textContent = t.regSubmitBtn;
    document.getElementById("inlineLogoutBtn").textContent = t.logoutBtn;

    const formEl = document.getElementById("inlineRegisterForm");
    const boxEl = document.getElementById("inlineRegisteredBox");
    if (user) {
      formEl.classList.add("hidden");
      boxEl.classList.remove("hidden");
      document.getElementById("registeredWelcome").textContent = t.regWelcome + " " + user.name;
      document.getElementById("registeredEmailDisplay").textContent = user.email;
    } else {
      formEl.classList.remove("hidden");
      boxEl.classList.add("hidden");
    }
  }

  function openModal() {
    const t = window.UI_TEXT[currentLang];
    const user = getSavedUser();
    const modal = document.getElementById("authModal");
    const body = document.getElementById("authModalBody");

    document.getElementById("authModalEyebrow").textContent = t.authModalEyebrow;
    document.getElementById("authModalTitle").textContent = user ? t.authModalLoggedTitle : t.authModalTitle;

    if (user) {
      body.innerHTML =
        '<div class="registered-state" style="flex-direction:column;align-items:stretch;">' +
          '<div class="registered-text">' +
            '<strong>' + t.regWelcome + ' ' + user.name + '</strong>' +
            '<span class="ltr-inline">' + user.email + '</span>' +
          '</div>' +
          '<button type="button" class="btn btn-outline" id="modalLogoutBtn">' + t.logoutBtn + '</button>' +
        '</div>';
      document.getElementById("modalLogoutBtn").addEventListener("click", logout);
    } else {
      body.innerHTML =
        '<form class="auth-modal-form" id="modalRegisterForm" novalidate>' +
          '<div class="form-field">' +
            '<label for="mNameInput">' + t.regNameLabel + '</label>' +
            '<input type="text" id="mNameInput" placeholder="' + t.regNamePlaceholder + '" required />' +
          '</div>' +
          '<div class="form-field">' +
            '<label for="mEmailInput">' + t.regEmailLabel + '</label>' +
            '<input type="email" id="mEmailInput" dir="ltr" placeholder="' + t.regEmailPlaceholder + '" required />' +
          '</div>' +
          '<span class="form-status" id="modalRegStatus"></span>' +
          '<button type="submit" class="btn btn-primary">' + t.regSubmitBtn + '</button>' +
        '</form>';

      document.getElementById("modalRegisterForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const res = register(
          document.getElementById("mNameInput").value,
          document.getElementById("mEmailInput").value
        );
        const st = document.getElementById("modalRegStatus");
        if (!res.ok) {
          st.textContent = res.message;
          st.className = "form-status error";
        } else {
          closeModal();
        }
      });
    }

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    document.getElementById("authModal").classList.add("hidden");
    document.body.style.overflow = "";
  }

  function init(lang, toastFn) {
    currentLang = lang;
    onToast = toastFn || function () {};

    document.getElementById("inlineRegisterForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const nameEl = document.getElementById("regNameInput");
      const emailEl = document.getElementById("regEmailInput");
      const statusEl = document.getElementById("inlineRegStatus");
      const res = register(nameEl.value, emailEl.value);
      if (!res.ok) {
        statusEl.textContent = res.message;
        statusEl.className = "form-status error";
      } else {
        statusEl.textContent = "";
        nameEl.value = "";
        emailEl.value = "";
      }
    });

    document.getElementById("inlineLogoutBtn").addEventListener("click", logout);
    document.getElementById("authNavBtn").addEventListener("click", openModal);
    document.getElementById("closeAuthModalBtn").addEventListener("click", closeModal);
    document.getElementById("authModal").addEventListener("click", function (e) {
      if (e.target.id === "authModal") closeModal();
    });

    syncUI();
  }

  function setLang(lang) {
    currentLang = lang;
    syncUI();
  }

  return {
    init: init,
    setLang: setLang,
    openModal: openModal,
    closeModal: closeModal
  };
})();
