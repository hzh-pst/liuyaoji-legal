(function () {
  var STORAGE_KEY = "liuyaoji_web_lang";

  function detectInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var q = params.get("lang");
    if (q === "zh-Hant" || q === "hant") return "zh-Hant";
    if (q === "zh-Hans" || q === "hans") return "zh-Hans";

    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "zh-Hant" || saved === "zh-Hans") return saved;
    } catch (e) {}

    var nav = (navigator.language || "").toLowerCase();
    if (nav.indexOf("tw") !== -1 || nav.indexOf("hk") !== -1 || nav.indexOf("mo") !== -1 || nav.indexOf("hant") !== -1) {
      return "zh-Hant";
    }
    return "zh-Hans";
  }

  function applyLang(lang) {
    var isHant = lang === "zh-Hant";
    document.body.classList.toggle("lang-hant", isHant);
    document.documentElement.lang = isHant ? "zh-Hant" : "zh-Hans";
    var btn = document.getElementById("langToggleBtn");
    if (btn) {
      btn.textContent = isHant ? "切回简体中文" : "切換繁體中文";
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  document.addEventListener("DOMContentLoaded", function () {
    var current = detectInitialLang();
    applyLang(current);
    var btn = document.getElementById("langToggleBtn");
    if (btn) {
      btn.addEventListener("click", function () {
        var next = document.body.classList.contains("lang-hant") ? "zh-Hans" : "zh-Hant";
        applyLang(next);
      });
    }
  });
})();
