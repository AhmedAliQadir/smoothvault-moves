/* Smooth Vault Moves — small helpers shared by every page.
   No cookies and no tracking unless the site owner sets ga4MeasurementId in config.js AND the
   visitor accepts analytics cookies. Secrets never belong in this file or in config.js. */
(function () {
  var C = (window.SVM_CONFIG = window.SVM_CONFIG || {});
  function esc(v) {
    return String(v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // Send "Share your experience" to the review page once a review link exists.
  if (!C.reviewUrl && (C.googleReviewUrl || C.trustpilotUrl)) C.reviewUrl = "/review/";

  // ---------- Consent (UK GDPR / PECR): analytics cookies only after an explicit "Accept" ----------
  var CONSENT_KEY = "svm-consent"; // "granted" | "denied", stored on this device only
  function getConsent() { try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; } }
  function setConsent(v) { try { localStorage.setItem(CONSENT_KEY, v); } catch (e) {} }
  var analyticsOn = !!C.ga4MeasurementId;

  // Company disclosure line + legal links (used by the home page footer and static pages).
  window.svmLegalHTML = function () {
    var bits = [];
    if (C.registeredIn || C.companyNumber) {
      bits.push(
        "Smooth Vault Moves Ltd" +
          (C.registeredIn ? ", registered in " + esc(C.registeredIn) : "") +
          (C.companyNumber ? ", company no. " + esc(C.companyNumber) : "") + "."
      );
    }
    if (C.registeredOffice) bits.push("Registered office: " + esc(C.registeredOffice) + ".");
    bits.push(
      '<a href="/privacy/">Privacy</a> · <a href="/terms/">Booking terms</a>' +
        (analyticsOn ? ' · <a href="#" data-cookie-settings>Cookie settings</a>' : "")
    );
    return bits.join(" ");
  };

  // Cookieless analytics (only when a token is set).
  if (C.cfAnalyticsToken) {
    var s = document.createElement("script");
    s.defer = true;
    s.src = "https://static.cloudflareinsights.com/beacon.min.js";
    s.setAttribute("data-cf-beacon", JSON.stringify({ token: C.cfAnalyticsToken }));
    document.head.appendChild(s);
  }

  // ---------- Google Analytics 4, loaded only after consent ----------
  var gaLoaded = false;
  function loadGA() {
    if (gaLoaded || !analyticsOn) return;
    gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", C.ga4MeasurementId);
    var g = document.createElement("script");
    g.async = true;
    g.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(C.ga4MeasurementId);
    document.head.appendChild(g);
  }
  if (analyticsOn && getConsent() === "granted") loadGA();

  /* Conversion events. Parameters must never contain personal details (names, phone numbers,
     emails, postcodes). Each click fires once: a single delegated listener handles every link. */
  window.svmTrack = function (name, params) {
    if (gaLoaded && window.gtag) window.gtag("event", name, params || {});
  };
  function eventForLink(a) {
    if (a.hasAttribute("data-track")) return a.getAttribute("data-track");
    var h = a.getAttribute("href") || "";
    if (h.indexOf("tel:") === 0) return "phone_click";
    if (h.indexOf("mailto:") === 0) return "email_click";
    if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(h)) return "whatsapp_click";
    if (/trustpilot\.com\//.test(h)) return "review_trustpilot_click";
    if (C.googleReviewUrl && h === C.googleReviewUrl) return "review_google_click";
    return null;
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var ev = eventForLink(a);
    if (!ev) return;
    var sec = a.closest("[id]");
    window.svmTrack(ev, { link_location: sec ? sec.id : "page" });
  });

  function consentBanner(force) {
    if (!analyticsOn) return;
    if (!force && getConsent()) return;
    var old = document.getElementById("svm-consent");
    if (old) old.remove();
    var b = document.createElement("div");
    b.id = "svm-consent";
    b.setAttribute("role", "region");
    b.setAttribute("aria-label", "Cookie choice");
    b.style.cssText =
      "position:fixed;left:12px;right:12px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:100;max-width:560px;margin:0 auto;" +
      "background:#0A1C2E;color:#E3EFFA;border-radius:8px;padding:16px 18px;box-shadow:0 14px 40px rgba(3,10,18,.4);font:400 15px/1.5 system-ui,sans-serif";
    b.innerHTML =
      '<p style="margin:0 0 12px">We’d like to use Google Analytics cookies to see how our website is used. They’re only set if you accept. <a href="/privacy/#cookies" style="color:#8EC0EA">More about cookies</a></p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
      '<button type="button" data-c="granted" style="font:700 15px system-ui,sans-serif;padding:10px 18px;border-radius:4px;border:0;background:#F26B21;color:#0A1C2E;cursor:pointer">Accept</button>' +
      '<button type="button" data-c="denied" style="font:700 15px system-ui,sans-serif;padding:10px 18px;border-radius:4px;border:2px solid #C8D6E4;background:transparent;color:#fff;cursor:pointer">Reject</button></div>';
    b.addEventListener("click", function (e) {
      var v = e.target.getAttribute && e.target.getAttribute("data-c");
      if (!v) return;
      setConsent(v);
      b.remove();
      if (v === "granted") loadGA();
      else if (gaLoaded) {
        // Withdrawal: stop sending and remove GA cookies set on this domain.
        window["ga-disable-" + C.ga4MeasurementId] = true;
        document.cookie.split(";").forEach(function (c) {
          var n = c.split("=")[0].trim();
          if (/^_ga/.test(n)) document.cookie = n + "=; Max-Age=0; path=/; domain=." + location.hostname.replace(/^www\./, "");
        });
      }
    });
    document.body.appendChild(b);
  }

  // ---------- Trustpilot TrustBox (official widget, loaded when it scrolls near the screen) ----------
  function trustbox() {
    var W = C.trustpilotWidget || {};
    var boxes = Array.prototype.slice.call(document.querySelectorAll("[data-trustbox]"));
    if (!boxes.length || !W.templateId || !W.businessunitId) return; // keep hidden until configured
    boxes.forEach(function (box) {
      var fallback = box.querySelector(".tb-fallback");
      var w = document.createElement("div");
      w.className = "trustpilot-widget";
      w.setAttribute("data-locale", W.locale || "en-GB");
      w.setAttribute("data-template-id", W.templateId);
      w.setAttribute("data-businessunit-id", W.businessunitId);
      w.setAttribute("data-style-height", W.height || "52px");
      w.setAttribute("data-style-width", "100%");
      if (W.theme) w.setAttribute("data-theme", W.theme);
      if (W.token) w.setAttribute("data-token", W.token);
      if (fallback) w.appendChild(fallback); // official embeds keep a plain link inside as the fallback
      box.appendChild(w);
      box.hidden = false;
    });
    var loaded = false;
    function load() {
      if (loaded) return;
      loaded = true;
      var t = document.createElement("script");
      t.async = true;
      t.src = "https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js";
      t.onload = function () {
        if (window.Trustpilot) document.querySelectorAll(".trustpilot-widget").forEach(function (el) { window.Trustpilot.loadFromElement(el); });
      };
      document.head.appendChild(t);
    }
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        if (es.some(function (en) { return en.isIntersecting; })) { load(); io.disconnect(); }
      }, { rootMargin: "400px 0px" });
      boxes.forEach(function (b) { io.observe(b); });
    } else load();
  }

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }
  ready(function () {
    var q = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };
    q("[data-legal]").forEach(function (el) { el.innerHTML = window.svmLegalHTML(); });
    q("[data-cfg-text]").forEach(function (el) {
      var v = C[el.getAttribute("data-cfg-text")];
      if (v) el.textContent = v;
    });
    q("[data-cfg-show]").forEach(function (el) { el.hidden = !C[el.getAttribute("data-cfg-show")]; });
    q("[data-cfg-hide]").forEach(function (el) { el.hidden = !!C[el.getAttribute("data-cfg-hide")]; });
    q("[data-cfg-href]").forEach(function (el) {
      var v = C[el.getAttribute("data-cfg-href")];
      if (v) { el.href = v; el.hidden = false; } else { el.hidden = true; }
    });
    q("[data-review-fallback]").forEach(function (el) { el.hidden = !!(C.googleReviewUrl || C.trustpilotUrl); });
    document.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("[data-cookie-settings]")) { e.preventDefault(); consentBanner(true); }
    });
    trustbox();
    consentBanner(false);

    // Mobile menu on the static pages (the home page's menu is handled by the app).
    if (document.body.hasAttribute("data-static")) {
      var btn = document.querySelector(".header__menu"), nav = document.getElementById("mobile-nav"),
          hdr = document.querySelector(".header");
      if (btn && nav && hdr) {
        btn.addEventListener("click", function () {
          var open = nav.hidden;
          nav.hidden = !open;
          btn.setAttribute("aria-expanded", String(open));
          btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
          hdr.classList.toggle("is-open", open);
        });
      }
    }
  });
})();
