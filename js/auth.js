/* =========================================================
   js/auth.js — نظام تسجيل الدخول وإنشاء الحساب (جوجل + أبل + إيميل مع كود تحقق)
   - عند تسجيل الدخول: يظهر الاسم وصورة الحساب في الأعلى ويختفي مربع التسجيل بالكامل.
   - عند إضافة مفاتيح firebaseConfig في js/config.js يعمل الربط الحقيقي بحساب جوجل وأبل والإيميل مباشرة.
   ========================================================= */

window.SiteAuth = (function () {
  const SESSION_KEY = "library_active_session_v4";
  const ACCOUNTS_KEY = "library_local_accounts_v4";
  let currentLang = "ar";
  let onToast = function () {};
  let firebaseReady = false;
  let firebaseLoading = false;
  let pendingSignup = null;

  const GOOGLE_SVG =
    '<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">' +
      '<path fill="#EA4335" d="M24 9.5c3.5 0 6.7 1.2 9.2 3.6l6.9-6.9C35.9 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.3l8 6.2C12.5 13.7 17.8 9.5 24 9.5z"/>' +
      '<path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.2-.4-4.7H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.4 5.8c4.3-4 7.2-9.9 7.2-17.3z"/>' +
      '<path fill="#FBBC05" d="M10.6 28.5c-.5-1.5-.8-3-.8-4.5s.3-3 .8-4.5l-8-6.2C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.7l8-6.2z"/>' +
      '<path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.2 0-11.5-4.2-13.4-10l-8 6.2C6.5 42.6 14.6 48 24 48z"/>' +
    '</svg>';

  const APPLE_SVG =
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z"/>' +
    '</svg>';

  function hasFirebaseConfig() {
    const fc = window.SITE_CONFIG.firebaseConfig;
    return Boolean(fc && fc.apiKey && fc.authDomain && fc.projectId);
  }

  function hasEmailJsConfig() {
    const ec = window.SITE_CONFIG.emailJsOtp;
    return Boolean(ec && ec.serviceId && ec.templateId && ec.publicKey);
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function initFirebaseIfConfigured() {
    if (!hasFirebaseConfig() || firebaseReady || firebaseLoading) return Promise.resolve();
    firebaseLoading = true;
    return loadScript("https://www.gstatic.com/firebasejs/10.12.5/firebase-app-compat.js")
      .then(function () {
        return loadScript("https://www.gstatic.com/firebasejs/10.12.5/firebase-auth-compat.js");
      })
      .then(function () {
        if (!window.firebase.apps.length) {
          window.firebase.initializeApp(window.SITE_CONFIG.firebaseConfig);
        }
        firebaseReady = true;
        window.firebase.auth().onAuthStateChanged(function (fbUser) {
          if (fbUser) {
            const provId = (fbUser.providerData && fbUser.providerData[0] && fbUser.providerData[0].providerId) || "password";
            const provider = provId.indexOf("google") !== -1 ? "google" : provId.indexOf("apple") !== -1 ? "apple" : "email";
            setSession({
              name: fbUser.displayName || fbUser.email.split("@")[0],
              email: fbUser.email || "",
              photoURL: fbUser.photoURL || "",
              provider: provider
            });
          }
        });
      })
      .catch(function () {
        firebaseLoading = false;
      });
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function setSession(user) {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    } catch (e) {}
    syncUI();
  }

  function clearSession() {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch (e) {}
    if (firebaseReady && window.firebase && window.firebase.auth) {
      window.firebase.auth().signOut().catch(function () {});
    }
    syncUI();
  }

  function getLocalAccounts() {
    try {
      return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
    } catch (e) {
      return [];
    }
  }

  function saveLocalAccount(acc) {
    const list = getLocalAccounts().filter(function (a) { return a.email.toLowerCase() !== acc.email.toLowerCase(); });
    list.push(acc);
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function getInitial(name, email) {
    const src = (name || email || "U").trim();
    return src.charAt(0).toUpperCase();
  }

  function renderAvatarHtml(user) {
    if (user && user.photoURL) {
      return '<img src="' + user.photoURL + '" alt="' + user.name + '" referrerpolicy="no-referrer" />';
    }
    return getInitial(user && user.name, user && user.email);
  }

  function syncUI() {
    const t = window.UI_TEXT[currentLang];
    const user = getSession();

    const authButtons = document.getElementById("authButtons");
    const profileChip = document.getElementById("userProfileChip");
    const registerSection = document.getElementById("register");

    document.getElementById("openLoginBtn").textContent = t.loginBtn;
    document.getElementById("openSignupBtn").textContent = t.signupBtn;

    // نصوص القسم الترحيبي للتسجيل (قبل الدخول)
    document.getElementById("regEyebrow").textContent = t.regEyebrow;
    document.getElementById("regTitle").textContent = t.regTitle;
    document.getElementById("regDesc").textContent = t.regDesc;
    document.getElementById("inlineGoogleBtn").innerHTML = GOOGLE_SVG + " " + t.continueGoogle;
    document.getElementById("inlineOpenSignupBtn").textContent = t.signupBtn;
    document.getElementById("inlineOpenLoginBtn").textContent = t.loginBtn;

    if (user) {
      // إخفاء زري الدخول وإظهار الاسم + صورة الإيميل + إخفاء مربع التسجيل بالكامل
      authButtons.classList.add("hidden");
      profileChip.classList.remove("hidden");
      document.getElementById("userAvatarWrap").innerHTML = renderAvatarHtml(user);
      document.getElementById("userChipName").textContent = user.name;
      if (registerSection) registerSection.classList.add("hidden");
    } else {
      authButtons.classList.remove("hidden");
      profileChip.classList.add("hidden");
      if (registerSection) registerSection.classList.remove("hidden");
    }
  }

  function handleSocialLogin(providerName, statusEl) {
    const t = window.UI_TEXT[currentLang];

    if (hasFirebaseConfig()) {
      initFirebaseIfConfigured().then(function () {
        if (!firebaseReady) return;
        const provider =
          providerName === "google"
            ? new window.firebase.auth.GoogleAuthProvider()
            : new window.firebase.auth.OAuthProvider("apple.com");
        if (providerName === "google") {
          provider.setCustomParameters({ prompt: "select_account" });
        }
        window.firebase.auth().signInWithPopup(provider)
          .then(function (result) {
            const u = result.user;
            setSession({
              name: u.displayName || u.email.split("@")[0],
              email: u.email || "",
              photoURL: u.photoURL || "",
              provider: providerName
            });
            closeModal();
            onToast(t.loggedInToast);
          })
          .catch(function (err) {
            if (statusEl) {
              statusEl.textContent = (err && err.message) || "Auth error";
              statusEl.className = "form-status error";
            }
          });
      });
      return;
    }

    // وضع المعاينة المحلي قبل إدخال مفاتيح Firebase
    if (window.SITE_CONFIG.allowLocalPreviewAuth) {
      openLocalProviderStep(providerName);
    } else if (statusEl) {
      statusEl.textContent = t.demoGoogleHint;
      statusEl.className = "form-status info";
    }
  }

  function openLocalProviderStep(providerName) {
    const t = window.UI_TEXT[currentLang];
    const modal = document.getElementById("authModal");
    const body = document.getElementById("authModalBody");
    const isGoogle = providerName === "google";

    document.getElementById("authModalEyebrow").textContent = isGoogle ? t.continueGoogle : t.continueApple;
    document.getElementById("authModalTitle").textContent = isGoogle ? t.continueGoogle : t.continueApple;

    body.innerHTML =
      '<div class="auth-stack">' +
        '<div class="demo-hint">' + t.demoGoogleHint + '</div>' +
        '<form class="auth-stack" id="localSocialForm" novalidate>' +
          '<div class="form-field">' +
            '<label for="lsName">' + t.nameLabel + '</label>' +
            '<input type="text" id="lsName" placeholder="' + t.namePlaceholder + '" required />' +
          '</div>' +
          '<div class="form-field">' +
            '<label for="lsEmail">' + t.emailFieldLabel + '</label>' +
            '<input type="email" id="lsEmail" dir="ltr" placeholder="name@gmail.com" required />' +
          '</div>' +
          '<span class="form-status" id="lsStatus"></span>' +
          '<button type="submit" class="btn ' + (isGoogle ? 'btn-primary' : 'btn-apple') + ' btn-full">' +
            (isGoogle ? t.continueGoogle : t.continueApple) +
          '</button>' +
        '</form>' +
      '</div>';

    document.getElementById("localSocialForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("lsName").value.trim();
      const email = document.getElementById("lsEmail").value.trim();
      const st = document.getElementById("lsStatus");
      if (!name) { st.textContent = t.errFillAll; st.className = "form-status error"; return; }
      if (!isValidEmail(email)) { st.textContent = t.errInvalidEmail; st.className = "form-status error"; return; }
      // إنشاء صورة SVG دائرية نظيفة للمعاينة المحلية (وعند ربط Firebase تُجلب صورة جوجل الحقيقية تلقائياً)
      const initial = getInitial(name, email);
      const svgAvatar =
        "data:image/svg+xml;utf8," +
        encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96">' +
            '<rect width="96" height="96" rx="48" fill="' + (isGoogle ? "#1d6fa5" : "#111827") + '"/>' +
            '<text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="Segoe UI,Arial" font-size="42" font-weight="700">' + initial + '</text>' +
          '</svg>'
        );
      saveLocalAccount({ name: name, email: email, password: "", provider: providerName, photoURL: svgAvatar });
      setSession({ name: name, email: email, photoURL: svgAvatar, provider: providerName });
      closeModal();
      onToast(t.loggedInToast);
    });

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function sendOtpEmail(name, email, code) {
    if (!hasEmailJsConfig() || !window.fetch) return Promise.resolve(false);
    const ec = window.SITE_CONFIG.emailJsOtp;
    return fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: ec.serviceId,
        template_id: ec.templateId,
        user_id: ec.publicKey,
        template_params: {
          to_name: name,
          to_email: email,
          otp_code: code
        }
      })
    }).then(function (r) { return r.ok; }).catch(function () { return false; });
  }

  function openLoginModal() {
    const t = window.UI_TEXT[currentLang];
    const modal = document.getElementById("authModal");
    const body = document.getElementById("authModalBody");

    document.getElementById("authModalEyebrow").textContent = t.loginEyebrow;
    document.getElementById("authModalTitle").textContent = t.loginTitle;

    body.innerHTML =
      '<div class="auth-stack">' +
        '<div class="social-auth-stack">' +
          '<button type="button" class="btn btn-google btn-full" id="mLoginGoogle">' + GOOGLE_SVG + ' ' + t.continueGoogle + '</button>' +
          '<button type="button" class="btn btn-apple btn-full" id="mLoginApple">' + APPLE_SVG + ' ' + t.continueApple + '</button>' +
        '</div>' +
        '<div class="auth-divider">' + t.orEmail + '</div>' +
        '<form class="auth-stack" id="loginForm" novalidate>' +
          '<div class="form-field">' +
            '<label for="loginEmail">' + t.emailFieldLabel + '</label>' +
            '<input type="email" id="loginEmail" dir="ltr" placeholder="' + t.emailPlaceholder + '" required />' +
          '</div>' +
          '<div class="form-field">' +
            '<label for="loginPassword">' + t.passwordLabel + '</label>' +
            '<input type="password" id="loginPassword" placeholder="' + t.passwordPlaceholder + '" required />' +
          '</div>' +
          '<span class="form-status" id="loginStatus"></span>' +
          '<button type="submit" class="btn btn-primary btn-full">' + t.loginSubmitBtn + '</button>' +
        '</form>' +
        '<div class="auth-switch-footer">' +
          t.noAccountYet + ' <button type="button" class="auth-switch-link" id="switchToSignup">' + t.signupBtn + '</button>' +
        '</div>' +
      '</div>';

    const st = document.getElementById("loginStatus");
    document.getElementById("mLoginGoogle").addEventListener("click", function () { handleSocialLogin("google", st); });
    document.getElementById("mLoginApple").addEventListener("click", function () { handleSocialLogin("apple", st); });
    document.getElementById("switchToSignup").addEventListener("click", openSignupModal);

    document.getElementById("loginForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim();
      const pass = document.getElementById("loginPassword").value;
      if (!isValidEmail(email)) { st.textContent = t.errInvalidEmail; st.className = "form-status error"; return; }
      if (!pass) { st.textContent = t.errFillAll; st.className = "form-status error"; return; }

      if (hasFirebaseConfig() && firebaseReady) {
        window.firebase.auth().signInWithEmailAndPassword(email, pass)
          .then(function (res) {
            const u = res.user;
            setSession({ name: u.displayName || email.split("@")[0], email: u.email, photoURL: u.photoURL || "", provider: "email" });
            closeModal();
            onToast(t.loggedInToast);
          })
          .catch(function (err) {
            st.textContent = (err && err.message) || t.errWrongPass;
            st.className = "form-status error";
          });
        return;
      }

      const found = getLocalAccounts().find(function (a) { return a.email.toLowerCase() === email.toLowerCase(); });
      if (!found) {
        st.textContent = t.errNoLocalAccount;
        st.className = "form-status error";
        return;
      }
      if (found.password && found.password !== pass) {
        st.textContent = t.errWrongPass;
        st.className = "form-status error";
        return;
      }
      setSession({ name: found.name, email: found.email, photoURL: found.photoURL || "", provider: found.provider || "email" });
      closeModal();
      onToast(t.loggedInToast);
    });

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function openSignupModal() {
    const t = window.UI_TEXT[currentLang];
    const modal = document.getElementById("authModal");
    const body = document.getElementById("authModalBody");

    document.getElementById("authModalEyebrow").textContent = t.signupEyebrow;
    document.getElementById("authModalTitle").textContent = t.signupTitle;

    body.innerHTML =
      '<div class="auth-stack">' +
        '<div class="social-auth-stack">' +
          '<button type="button" class="btn btn-google btn-full" id="mSignupGoogle">' + GOOGLE_SVG + ' ' + t.continueGoogle + '</button>' +
          '<button type="button" class="btn btn-apple btn-full" id="mSignupApple">' + APPLE_SVG + ' ' + t.continueApple + '</button>' +
        '</div>' +
        '<div class="auth-divider">' + t.orEmail + '</div>' +
        '<form class="auth-stack" id="signupStep1Form" novalidate>' +
          '<div class="form-field">' +
            '<label for="suName">' + t.nameLabel + '</label>' +
            '<input type="text" id="suName" placeholder="' + t.namePlaceholder + '" required />' +
          '</div>' +
          '<div class="form-field">' +
            '<label for="suEmail">' + t.emailFieldLabel + '</label>' +
            '<input type="email" id="suEmail" dir="ltr" placeholder="' + t.emailPlaceholder + '" required />' +
          '</div>' +
          '<div class="form-field">' +
            '<label for="suPass">' + t.passwordLabel + '</label>' +
            '<input type="password" id="suPass" placeholder="' + t.passwordPlaceholder + '" required />' +
          '</div>' +
          '<span class="form-status" id="suStatus"></span>' +
          '<button type="submit" class="btn btn-primary btn-full">' + t.sendCodeBtn + '</button>' +
        '</form>' +
        '<div class="auth-switch-footer">' +
          t.haveAccountAlready + ' <button type="button" class="auth-switch-link" id="switchToLogin">' + t.loginBtn + '</button>' +
        '</div>' +
      '</div>';

    const st = document.getElementById("suStatus");
    document.getElementById("mSignupGoogle").addEventListener("click", function () { handleSocialLogin("google", st); });
    document.getElementById("mSignupApple").addEventListener("click", function () { handleSocialLogin("apple", st); });
    document.getElementById("switchToLogin").addEventListener("click", openLoginModal);

    document.getElementById("signupStep1Form").addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("suName").value.trim();
      const email = document.getElementById("suEmail").value.trim();
      const pass = document.getElementById("suPass").value;
      if (!name) { st.textContent = t.errFillAll; st.className = "form-status error"; return; }
      if (!isValidEmail(email)) { st.textContent = t.errInvalidEmail; st.className = "form-status error"; return; }
      if (pass.length < 6) { st.textContent = t.errShortPass; st.className = "form-status error"; return; }

      const otpCode = String(Math.floor(100000 + Math.random() * 900000));
      pendingSignup = { name: name, email: email, password: pass, code: otpCode };

      sendOtpEmail(name, email, otpCode).then(function (sentReal) {
        openOtpVerificationStep(sentReal);
      });
    });

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function openOtpVerificationStep(sentReal) {
    const t = window.UI_TEXT[currentLang];
    const body = document.getElementById("authModalBody");
    const infoText = sentReal
      ? t.codeSentMsg + ' (<span class="ltr-inline">' + pendingSignup.email + '</span>)'
      : t.demoCodeMsg + ': <strong>' + pendingSignup.code + '</strong>';

    body.innerHTML =
      '<div class="auth-stack">' +
        '<div class="' + (sentReal ? 'form-status success' : 'demo-hint') + '">' + infoText + '</div>' +
        '<form class="auth-stack" id="otpVerifyForm" novalidate>' +
          '<div class="form-field">' +
            '<label for="otpInput">' + t.verifyCodeLabel + '</label>' +
            '<input type="text" id="otpInput" class="otp-input" inputmode="numeric" maxlength="6" placeholder="000000" required />' +
          '</div>' +
          '<span class="form-status" id="otpStatus"></span>' +
          '<button type="submit" class="btn btn-free btn-full">' + t.verifyAndCreateBtn + '</button>' +
          '<button type="button" class="btn btn-outline btn-full" id="resendOtpBtn">' + t.resendCodeBtn + '</button>' +
        '</form>' +
      '</div>';

    const st = document.getElementById("otpStatus");
    document.getElementById("resendOtpBtn").addEventListener("click", function () {
      pendingSignup.code = String(Math.floor(100000 + Math.random() * 900000));
      sendOtpEmail(pendingSignup.name, pendingSignup.email, pendingSignup.code).then(function (ok) {
        openOtpVerificationStep(ok);
      });
    });

    document.getElementById("otpVerifyForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const entered = document.getElementById("otpInput").value.trim();
      if (entered !== pendingSignup.code) {
        st.textContent = t.errWrongCode;
        st.className = "form-status error";
        return;
      }

      if (hasFirebaseConfig() && firebaseReady) {
        window.firebase.auth().createUserWithEmailAndPassword(pendingSignup.email, pendingSignup.password)
          .then(function (res) {
            return res.user.updateProfile({ displayName: pendingSignup.name }).then(function () {
              setSession({ name: pendingSignup.name, email: pendingSignup.email, photoURL: "", provider: "email" });
              pendingSignup = null;
              closeModal();
              onToast(t.accountCreatedToast);
            });
          })
          .catch(function (err) {
            st.textContent = (err && err.message) || "Error";
            st.className = "form-status error";
          });
        return;
      }

      saveLocalAccount({
        name: pendingSignup.name,
        email: pendingSignup.email,
        password: pendingSignup.password,
        provider: "email",
        photoURL: ""
      });
      setSession({ name: pendingSignup.name, email: pendingSignup.email, photoURL: "", provider: "email" });
      pendingSignup = null;
      closeModal();
      onToast(t.accountCreatedToast);
    });
  }

  function openAccountModal() {
    const t = window.UI_TEXT[currentLang];
    const user = getSession();
    if (!user) { openLoginModal(); return; }
    const modal = document.getElementById("authModal");
    const body = document.getElementById("authModalBody");

    const provText =
      user.provider === "google" ? t.providerGoogle : user.provider === "apple" ? t.providerApple : t.providerEmail;

    document.getElementById("authModalEyebrow").textContent = t.accountEyebrow;
    document.getElementById("authModalTitle").textContent = t.accountTitle;

    body.innerHTML =
      '<div class="account-card">' +
        '<div class="account-big-avatar">' + renderAvatarHtml(user) + '</div>' +
        '<strong style="font-size:1.12rem;color:var(--navy);">' + user.name + '</strong>' +
        '<span class="ltr-inline" style="color:var(--muted);font-size:0.9rem;">' + user.email + '</span>' +
        '<span class="account-provider-badge">' + provText + '</span>' +
        '<button type="button" class="btn btn-outline btn-full" id="logoutModalBtn" style="margin-top:8px;">' + t.logoutBtn + '</button>' +
      '</div>';

    document.getElementById("logoutModalBtn").addEventListener("click", function () {
      clearSession();
      closeModal();
      onToast(t.loggedOutToast);
    });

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
    initFirebaseIfConfigured();

    document.getElementById("openLoginBtn").addEventListener("click", openLoginModal);
    document.getElementById("openSignupBtn").addEventListener("click", openSignupModal);
    document.getElementById("userProfileChip").addEventListener("click", openAccountModal);

    document.getElementById("inlineGoogleBtn").addEventListener("click", function () { handleSocialLogin("google"); });
    document.getElementById("inlineOpenSignupBtn").addEventListener("click", openSignupModal);
    document.getElementById("inlineOpenLoginBtn").addEventListener("click", openLoginModal);

    document.getElementById("closeAuthModalBtn").addEventListener("click", closeModal);
    document.getElementById("authModal").addEventListener("click", function (e) {
      if (e.target.id === "authModal") closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !document.getElementById("authModal").classList.contains("hidden")) closeModal();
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
    openLoginModal: openLoginModal,
    openSignupModal: openSignupModal
  };
})();
