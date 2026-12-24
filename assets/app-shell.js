/* ===== Zad Al-Dhakireen web shell — matches the Android app ===== */
(function () {
  "use strict";

  var REL_URL =
    "https://firestore.googleapis.com/v1/projects/zad-aldhakireen/databases/(default)/documents/zad/release" +
    "?key=AIzaSyCG0jOPR40ux-oBUAl8jOh-_WuX7ukXs5s";
  var APK_URL =
    "https://github.com/heshamnet28-dotcom/zad-al-dhakireen-app/releases/latest/download/zad-al-dhakireen.apk";
  var LANDING = "https://is.gd/zadaldhakireen";

  var CAT_ICONS = ["cat_adhkar.png","cat_quran.png","cat_prayer.png","cat_audio.png","cat_worship.png",
                   "cat_library.png","cat_kids.png","cat_activity.png","cat_search.png","cat_settings.png"];

  var NAV_ICONS = {
    home: '<svg viewBox="0 0 24 24"><path d="M3 11.2 12 4l9 7.2"/><path d="M5.5 10.4V20h13v-9.6"/><path d="M10 20v-5h4v5"/></svg>',
    adhkar: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="7.2"/><circle cx="12" cy="13" r="2.4"/><path d="M12 5.8V3.2"/><path d="M9.2 3.6h5.6"/></svg>',
    mushaf: '<svg viewBox="0 0 24 24"><path d="M12 6.5c-1.8-1.5-4.2-2-7-2v13c2.8 0 5.2.5 7 2 1.8-1.5 4.2-2 7-2v-13c-2.8 0-5.2.5-7 2z"/><path d="M12 6.5v13"/></svg>',
    library: '<svg viewBox="0 0 24 24"><path d="M4 5.5h5v14H4z"/><path d="M10.5 4h5v15.5h-5z"/><path d="M17 6.5l4 1-2.6 12-4-1z"/></svg>',
    tools: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 3v2.2M12 18.8V21M4.2 12H6.4M17.6 12h2.2M6.5 6.5l1.6 1.6M15.9 15.9l1.6 1.6M17.5 6.5l-1.6 1.6M8.1 15.9l-1.6 1.6"/></svg>'
  };

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function isDark() {
    var t = document.documentElement.getAttribute("data-theme");
    if (t === "dark") return true;
    if (t === "light") return false;
    return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }
  function safe(fn) { try { fn(); } catch (e) { if (window.console) console.warn("zad-shell:", e && e.message); } }

  /* ---------- header ---------- */
  function addHeader() {
    var home = $("#v-home");
    if (!home) return;
    if ($(".zad-head")) return;
    var h = document.createElement("div");
    h.className = "zad-head";
    h.innerHTML = '<div class="zh-title">زاد الذاكرين</div><div class="zh-orn">❁ ✦ ❁</div>';
    home.insertBefore(h, home.firstChild);
  }

  /* ---------- bottom nav ---------- */
  function fixNav() {
    $$(".bottomnav button").forEach(function (b) {
      var k = b.getAttribute("data-nav");
      var ni = b.querySelector(".ni");
      if (ni && NAV_ICONS[k] && !ni.querySelector("svg")) ni.innerHTML = NAV_ICONS[k];
      if (k === "tools") {
        Array.prototype.forEach.call(b.childNodes, function (n) {
          if (n.nodeType === 3 && n.textContent.trim()) n.textContent = "المزيد";
        });
      }
    });
  }

  /* ---------- category tiles: the app's own icons ---------- */
  function paintTiles() {
    var grid = $("#catGrid");
    if (!grid) return;
    $$(".cat-tile", grid).forEach(function (tile, i) {
      var ic = tile.querySelector(".ct-ic");
      if (!ic || ic.dataset.zad) return;
      ic.dataset.zad = "1";
      ic.style.background = "transparent";
      ic.innerHTML = '<img class="ci" alt="" src="assets/' + CAT_ICONS[i % CAT_ICONS.length] +
        '" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block">';
    });
  }

  /* ---------- radio banner ---------- */
  function addRadio() {
    if ($(".zad-radio")) return;
    var grid = $("#catGrid");
    if (!grid) return;
    var a = document.createElement("button");
    a.type = "button";
    a.className = "zad-radio";
    a.setAttribute("aria-label", "الإذاعة القرآنية — بث مباشر");
    a.innerHTML = '<img id="zadRadioImg" alt="الإذاعة القرآنية" src="assets/' +
      (isDark() ? "radio_card_night.jpg" : "radio_card_day.jpg") +
      '"><span class="live"><i></i>بث مباشر</span>';
    a.addEventListener("click", function () {
      if (typeof window.buildRadio === "function" && typeof window.openDetail === "function") {
        window.openDetail("الإذاعة", window.buildRadio, null, { k: "tool", name: "الإذاعة" });
      } else if (typeof window.openCategory === "function") {
        window.openCategory("audio");
      }
    });
    var title = grid.previousElementSibling;
    var host = grid.parentElement;
    if (title && title.classList.contains("sec-title")) host.insertBefore(a, title);
    else host.insertBefore(a, grid);
  }
  function repaintRadio() {
    var img = $("#zadRadioImg");
    if (img) img.src = "assets/" + (isDark() ? "radio_card_night.jpg" : "radio_card_day.jpg");
  }

  /* ---------- kids card icon ---------- */
  function kidsIcon() {
    var m = $(".kids-medal");
    if (!m || m.dataset.zad) return;
    m.dataset.zad = "1";
    m.innerHTML = '<img src="assets/cat_kids.png" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block">';
  }

  /* ---------- salawat card: the app art, count in the ring ---------- */
  function salawatArt() {
    var card = $("#salawatCard");
    if (!card) return;
    var wrap = card.querySelector(".home-salawat");
    if (!wrap) return;
    if (!wrap.dataset.zad) {
      wrap.dataset.zad = "1";
      wrap.addEventListener("click", function () {
        var tap = $("#salawatTap");
        if (tap) tap.click();
        var c = $(".zad-count", wrap);
        var t = $("#salawatToday");
        if (c && t) c.textContent = t.textContent;
      });
    }
    if ($(".zad-count", wrap)) return;
    var c = document.createElement("div");
    c.className = "zad-count";
    c.setAttribute("role", "button");
    c.setAttribute("aria-label", "افتح عدّاد الصلاة على النبي");
    c.textContent = ($("#salawatToday") && $("#salawatToday").textContent) || "0";
    c.addEventListener("click", function (ev) {
      ev.stopPropagation();
      var open = $("#salawatOpen");
      if (open) open.click();
    });
    wrap.appendChild(c);
    var sc = wrap.querySelector(".sc");
    if (sc && !sc.dataset.zad) {
      sc.dataset.zad = "1";
      var goal = ($("#salawatGoalLbl") && $("#salawatGoalLbl").textContent) || "100";
      sc.innerHTML = 'اليوم <b id="zadSalToday">0</b> من ورد ' + goal;
    }
    var t = $("#salawatToday");
    if (t && window.MutationObserver) {
      new MutationObserver(function () {
        c.textContent = t.textContent;
        var z = document.getElementById("zadSalToday");
        if (z) z.textContent = t.textContent;
      }).observe(t, { childList: true, characterData: true, subtree: true });
    }
  }

  /* ---------- morning / evening art ---------- */
  function adhkarArt() {
    var s = $("#smartBtn");
    if (!s) return;
    var h = new Date().getHours();
    s.classList.toggle("evening", h >= 15 || h < 4);
  }

  /* ---------- home order, as in the app ---------- */
  function reorder() {
    var sadaqa = $("#sadaqaCard");
    if (!sadaqa) return;
    var wrap = sadaqa.parentElement;
    if (!wrap) return;
    var seq = [
      sadaqa,
      $("#seasonBanner", wrap),
      $(".home-duo", wrap),
      $(".zad-radio", wrap),
      $(".sec-title", wrap),
      $("#catGrid", wrap),
      $(".qa-row", wrap),
      $(".today-count", wrap),
      $("#salawatCard", wrap),
      $("#kidsCard", wrap),
      $("#streakCard", wrap),
      $("#shareAppCard", wrap)
    ];
    seq.forEach(function (n) { if (n && n.parentElement === wrap) wrap.appendChild(n); });
  }

  /* ---------- version + what's new from the public release document ---------- */
  var releaseCache = null;
  function relStrip(d) {
    var share = $("#shareAppCard");
    if (!share || !d) return;
    var box = document.getElementById("zadVer");
    if (!box) {
      box = document.createElement("div");
      box.id = "zadVer";
      box.className = "zad-ver";
      share.insertBefore(box, share.firstChild);
    }
    var ver = d.ver || "", code = d.apk || "", note = d.note || "";
    box.innerHTML =
      "<b>إصدار التطبيق " + (ver || "—") + (code ? " · vc" + code : "") + "</b>" +
      (note ? '<span class="zad-note">ما الجديد: ' + note + "</span>" : "") +
      '<a class="zad-upd" href="' + APK_URL + '" rel="noopener">تنزيل / تحديث التطبيق ⬇</a>';
    var apk = $(".share-apk");
    if (apk) { apk.href = LANDING; apk.textContent = "📱 صفحة تحميل التطبيق"; }
  }
  function loadRelease() {
    if (releaseCache) relStrip(releaseCache);
    else {
      try { releaseCache = JSON.parse(localStorage.getItem("zad_release") || "null"); } catch (e) {}
      if (releaseCache) relStrip(releaseCache);
    }
    fetch(REL_URL, { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var f = j && j.fields;
        if (!f) return;
        releaseCache = {
          ver: f.ver && f.ver.stringValue,
          apk: f.apk && (f.apk.integerValue || f.apk.stringValue),
          note: f.note && f.note.stringValue
        };
        try { localStorage.setItem("zad_release", JSON.stringify(releaseCache)); } catch (e) {}
        relStrip(releaseCache);
      })
      .catch(function () {});
  }

  /* ---------- the web carries no notifications at all ---------- */
  function noNotifications() {
    var m = document.getElementById("ntfAskModal");
    if (m) m.remove();
    $$("#v-detail *").forEach(function (el) {
      if (el.children.length === 0 && /إشعارات|الإشعارات|تنبيهات التطبيق|إشعار تجريبي/.test(el.textContent || "")) {
        var row = el.closest(".row-item, .set-row, li, .card");
        if (row && !row.dataset.zadNtf) { row.dataset.zadNtf = "1"; row.style.display = "none"; }
      }
    });
    var p = document.getElementById("ntfPermBtn");
    if (p) {
      var sec = p.closest("section, .card, .settings-sec");
      if (sec) sec.remove(); else p.remove();
    }
  }


  /* ---------- drop emoji from the home chrome (the app uses drawn icons) ---------- */
  var EMOJI = /[\u2190-\u21FF\u2300-\u27BF\u2B00-\u2BFF\uFE0F\u200D]|[\uD83C-\uD83E][\uDC00-\uDFFF]/g;
  function cleanEmoji(root) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n, list = [];
    while ((n = walker.nextNode())) list.push(n);
    list.forEach(function (t) {
      if (!t.nodeValue || !EMOJI.test(t.nodeValue)) return;
      EMOJI.lastIndex = 0;
      var v = t.nodeValue.replace(EMOJI, "").replace(/\s{2,}/g, " ").trim();
      t.nodeValue = v;
    });
  }

  function decorate() {
    safe(addHeader);
    safe(fixNav);
    safe(addRadio);
    safe(paintTiles);
    safe(kidsIcon);
    safe(salawatArt);
    safe(adhkarArt);
    safe(reorder);
    safe(noNotifications);
    safe(function () {
      cleanEmoji($("#v-home")); cleanEmoji($("#shareAppCard"));
      $$(".sadaqa-ic, #seasonBanner span").forEach(function (el) {
        if (!el.textContent.trim()) el.textContent = "\u2726";
      });
    });
  }

  function boot() {
    decorate();
    safe(loadRelease);
    var grid = $("#catGrid");
    if (grid && window.MutationObserver) {
      var t = null;
      new MutationObserver(function () {
        clearTimeout(t);
        t = setTimeout(function () { safe(paintTiles); }, 80);
      }).observe(grid, { childList: true });
    }
    document.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest("[data-nav]")) {
        setTimeout(decorate, 80);
        setTimeout(decorate, 400);
      }
    });
    var mq = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
    if (mq && mq.addEventListener) mq.addEventListener("change", repaintRadio);
    [300, 900, 1800, 3000, 5000].forEach(function (ms) {
      setTimeout(function () { safe(decorate); safe(repaintRadio); }, ms);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
