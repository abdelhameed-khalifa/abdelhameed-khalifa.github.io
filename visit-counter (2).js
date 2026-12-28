/* Site visit counter.
   Shows the site's total visits from the site's own GoatCounter analytics
   (cookieless, no personal data). Fails silently: if the request does not
   work, nothing is shown. */
(function () {
  var ENDPOINT = "https://abdelhameed.goatcounter.com/counter/TOTAL.json";
  var isAr = (document.documentElement.lang || "ar").toLowerCase().indexOf("ar") === 0;

  function build() {
    var wrap = document.createElement("div");
    wrap.className = "visit-counter";
    wrap.setAttribute("role", "status");
    wrap.setAttribute("aria-live", "polite");
    wrap.innerHTML =
      '<span class="vc-dot" aria-hidden="true"></span>' +
      '<span class="vc-label">' + (isAr ? "زيارات الموقع" : "Site visits") + "</span>" +
      '<span class="vc-num" dir="ltr">&#8230;</span>';
    return wrap;
  }

  function style() {
    if (document.getElementById("vc-style")) return;
    var css = document.createElement("style");
    css.id = "vc-style";
    css.textContent =
      ".visit-counter{display:inline-flex;align-items:center;gap:8px;" +
      "font-size:13px;letter-spacing:.02em;color:var(--ink-2,#8a94a6);" +
      "border:1px solid var(--line,rgba(255,255,255,.15));border-radius:999px;" +
      "padding:6px 14px;margin:14px 0 4px;background:var(--paper-2,transparent)}" +
      ".visit-counter .vc-dot{width:7px;height:7px;border-radius:50%;" +
      "background:var(--gold,#c8a24a);display:inline-block}" +
      ".visit-counter .vc-num{font-weight:700;color:var(--navy,#0a1a2f);letter-spacing:.01em}" +
      'html[data-theme="dark"] .visit-counter .vc-num{color:#fff}';
    document.head.appendChild(css);
  }

  function mount() {
    var box = build();
    var holder = document.createElement("div");
    holder.className = "vc-holder";
    holder.style.cssText = "width:100%;text-align:center;padding:2px 0 10px";
    holder.appendChild(box);
    var footer = document.querySelector("footer");
    if (footer) {
      footer.appendChild(holder);
    } else {
      var main = document.querySelector("main") || document.body;
      main.appendChild(holder);
    }
    return box;
  }

  function render(box, value) {
    var n = parseInt(value, 10);
    var num = isFinite(n) ? n.toLocaleString("en-US") : String(value);
    box.querySelector(".vc-num").textContent = num;
  }

  function run() {
    style();
    var box = mount();
    // Give the analytics hit a moment to register before reading the total.
    setTimeout(function () {
      try {
        fetch(ENDPOINT, { cache: "no-store" })
          .then(function (r) { return r.json(); })
          .then(function (d) { render(box, d.count || d.count_unique || "—"); })
          .catch(function () { box.style.display = "none"; });
      } catch (e) {
        box.style.display = "none";
      }
    }, 900);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
