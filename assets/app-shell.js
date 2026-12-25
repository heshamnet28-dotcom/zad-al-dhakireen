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
    var dt = null;
    if (window.MutationObserver) {
      new MutationObserver(function () {
        clearTimeout(dt);
        dt = setTimeout(function () { safe(paintSectionIcons); }, 60);
      }).observe(document.body, { childList: true, subtree: true });
    }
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
    wrap.dataset.zad = "1";

    var c = $(".zad-count", wrap);
    if (!c) {
      c = document.createElement("div");
      c.className = "zad-count";
      wrap.appendChild(c);
    }
    /* the number lives inside the press circle, as the app's ArtCard does */
    var t = $("#salawatToday");
    if (t && t.parentElement !== c) {
      c.textContent = "";
      c.appendChild(t);
    }
    if (!c.dataset.zad) {
      c.dataset.zad = "1";
      c.setAttribute("role", "button");
      c.setAttribute("aria-label", "اضغط الدايرة للعدّ");
      c.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var tap = $("#salawatTap");
        if (tap) tap.click();
      });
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


  /* ---------- the app's own content, one file, refreshed each release ---------- */
  var CONTENT_OK = false;
  function renderSadaqaDuas(list) {
    var ul = document.querySelector("#sadaqaCard .duas ul");
    if (!ul || !list || !list.length) return;
    ul.innerHTML = "";
    list.forEach(function (t) {
      var li = document.createElement("li");
      li.textContent = t;
      ul.appendChild(li);
    });
  }
  function applyContent(c) {
    if (!c) return;
    if (c.adhkar && c.adhkar.length) { DB.adhkar.length = 0; c.adhkar.forEach(function (x) { DB.adhkar.push(x); }); }
    if (c.library && c.library.length) { DB.library.length = 0; c.library.forEach(function (x) { DB.library.push(x); }); }
    if (c.nafha && c.nafha.length) { DB.nafha.length = 0; c.nafha.forEach(function (x) { DB.nafha.push(x); }); }
    if (c.hikam && c.hikam.length && typeof HIKAM !== "undefined") { HIKAM.length = 0; c.hikam.forEach(function (x) { HIKAM.push(x); }); }
    if (c.ayahRefs && c.ayahRefs.length && typeof AYAH_REFS !== "undefined") { AYAH_REFS.length = 0; c.ayahRefs.forEach(function (x) { AYAH_REFS.push(x); }); }
    if (c.reciters && c.reciters.length && typeof RECITERS !== "undefined") { RECITERS.length = 0; c.reciters.forEach(function (x) { RECITERS.push(x); }); }
    if (c.radios && c.radios.length && typeof RADIOS !== "undefined") { RADIOS.length = 0; c.radios.forEach(function (x) { RADIOS.push(x); }); }
    if (c.adhkar && typeof AZKAR_DALIL !== "undefined") {
      Object.keys(AZKAR_DALIL).forEach(function (k) { delete AZKAR_DALIL[k]; });
      c.adhkar.forEach(function (sec) {
        (sec.items || []).forEach(function (it, i) { if (it.d) AZKAR_DALIL[sec.id + ":" + i] = it.d; });
      });
    }
    if (c.sadaqaDuas) renderSadaqaDuas(c.sadaqaDuas);
    CONTENT_OK = true;
    if (typeof window.renderHomeGrids === "function") window.renderHomeGrids();
    decorate();
  }
  function loadContent() {
    fetch("assets/content.json", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (c) { applyContent(c); })
      .catch(function () {});
  }


  /* ---------- the app's drawn icons inside the indexes ---------- */
  /* Tile art taken from the app's own table (CatUI <clinit> in classes.dex):
     {title, key, "@icon"} per category and {title, "ix_..."} per section.
     Only names the app itself gives an icon for are listed; the rest keep what they had. */
  var TILE_ICONS = {
    "الأذكار": "cat_adhkar.png", "المصحف والقرآن": "cat_quran.png", "الصلاة": "cat_prayer.png",
    "الصوتيات": "cat_audio.png", "العبادات والمواسم": "cat_worship.png",
    "المكتبة والموسوعة": "cat_library.png", "عالم الأطفال": "cat_kids.png",
    "أنشطتي": "cat_activity.png", "البحث": "cat_search.png", "الإعدادات": "cat_settings.png",
    "عالم أطفال": "cat_kids.png", "حسابي وبياناتي": "ix_s4_08.png",

    "أذكار الاستيقاظ": "ix_s1_03.png", "أذكار المسجد": "ix_s1_04.png",
    "المساجد والمصليات": "ix_s1_04.png", "السبحة الإلكترونية": "ix_s2_01.png",
    "وضع قبل النوم": "ix_s1_02.png", "أدعية الأنبياء": "ix_s3_09.png",
    "فضائل": "ix_s2_14.png",
    "أذكار الصباح": "ix_s1_03.png", "أذكار المساء": "ix_s1_01.png", "أذكار النوم": "ix_s1_02.png",
    "أذكار الصلاة": "ix_s1_04.png", "أذكار بعد الصلاة": "ix_s1_05.png", "أذكار الرقية": "ix_s1_06.png",
    "أذكار المنزل": "ix_s1_07.png", "أذكار الطعام والشراب": "ix_s1_08.png",
    "أذكار الوضوء والخلاء": "ix_s1_09.png", "أذكار اللباس": "ix_s1_10.png",
    "أذكار السفر والركوب": "ix_s1_11.png", "أذكار الأذان": "ix_s1_12.png",
    "أذكار الاستخارة والكرب": "ix_n_istikhara.png", "أذكار المطر والهلال": "ix_s1_14.png",
    "أذكار المريض والميت": "ix_s1_15.png", "أذكار المجلس والسوق": "ix_s1_16.png",
    "أذكار أدعية جامعة": "ix_s2_01.png",

    "تفسير القرآن": "ix_s3_08.png", "الأنبياء": "ix_s3_09.png", "أحاديث": "ix_s3_10.png",
    "السيرة": "ix_s4_13.png", "الصحابة": "ix_s3_11.png", "المكتبة": "ix_s3_12.png",
    "فتاوى": "ix_s3_13.png", "العقيدة": "ix_s3_14.png", "قصص قرآن": "ix_s3_15.png",
    "وصايا": "ix_s4_14.png", "التاريخ الإسلامي": "ix_s3_16.png", "أسئلة وأجوبة": "ix_s4_01.png",

    "المصحف الشريف": "ix_s2_02.png", "الختمة": "ix_s2_03.png", "الختمة الذكية": "ix_s2_04.png",
    "الختمة الجماعية والتحديات": "ix_s2_05.png", "خطة الحفظ للكبار": "ix_s2_06.png",
    "البحث في القرآن": "ix_s2_07.png", "ترجمات المعاني": "ix_s2_08.png",
    "آيات لقلبك": "ix_s2_09.png", "مواقيت الصلاة": "ix_s2_10.png", "متابعة الصلاة": "ix_s2_11.png", "القبلة": "ix_s2_12.png",
    "المكتبة الصوتية": "ix_s2_13.png", "نوادر القراءات": "ix_s2_14.png",
    "الإذاعة": "ix_s2_15.png", "تحميلات الصوت": "ix_s2_16.png",
    "أسماء الله الحسنى": "ix_n_names.png", "الثلث الأخير من الليل": "ix_s3_01.png",
    "رمضان": "ix_s3_02.png", "المواسم والعبادات الموسمية": "ix_s3_03.png",
    "دليل الحج والعمرة": "ix_s3_04.png", "حاسبة الزكاة": "ix_s3_05.png",
    "المناسبات الإسلامية": "ix_s3_06.png", "التقويم والتحويل": "ix_s3_07.png",
    "المفضلة": "ix_s4_10.png", "إحصائيات عبادتي": "ix_s4_02.png",
    "المسابقة الأسبوعية": "ix_s4_03.png", "تحدي اليوم": "ix_s4_04.png",
    "بطاقات المشاركة": "ix_s4_05.png", "بحث": "ix_s4_11.png", "البحث الصوتي": "ix_s4_06.png"
  };

  /* Rows whose table entry in the app carries only a title and no icon name.
     The app builds the tile icon image only when the name starts with "@";
     with no name it adds no image at all and the cell keeps just its
     coloured background and its title. So these tiles carry no glyph. */
  var NO_ICON = [];
  var IX_TABLE = [["الصباح", "ix_s1_03"], ["المساء", "ix_s1_01"], ["النوم", "ix_s1_02"], ["أذكار الصلاة", "ix_s1_04"], ["بعد الصلاة", "ix_s1_05"], ["الرقية", "ix_s1_06"], ["المنزل", "ix_s1_07"], ["الطعام", "ix_s1_08"], ["الوضوء", "ix_s1_09"], ["اللباس", "ix_s1_10"], ["السفر", "ix_s1_11"], ["الأذان", "ix_s1_12"], ["الاستخارة", "ix_n_istikhara"], ["المطر", "ix_s1_14"], ["المريض", "ix_s1_15"], ["المجلس", "ix_s1_16"], ["أدعية جامعة", "ix_s2_01"], ["المصحف الشريف", "ix_s2_02"], ["الختمة الذكية", "ix_s2_04"], ["الختمة الجماعية", "ix_s2_05"], ["الختمة", "ix_s2_03"], ["خطة الحفظ", "ix_s2_06"], ["البحث في القرآن", "ix_s2_07"], ["ترجمات", "ix_s2_08"], ["آيات لقلبك", "ix_s2_09"], ["مواقيت", "ix_s2_10"], ["متابعة الصلاة", "ix_s2_11"], ["القبلة", "ix_s2_12"], ["المكتبة الصوتية", "ix_s2_13"], ["نوادر", "ix_s2_14"], ["الإذاعة", "ix_s2_15"], ["تحميلات", "ix_s2_16"], ["أسماء الله", "ix_n_names"], ["الثلث الأخير", "ix_s3_01"], ["رمضان", "ix_s3_02"], ["المواسم", "ix_s3_03"], ["الحج", "ix_s3_04"], ["الزكاة", "ix_s3_05"], ["المناسبات", "ix_s3_06"], ["التقويم", "ix_s3_07"], ["تفسير", "ix_s3_08"], ["الأنبياء", "ix_s3_09"], ["أحاديث", "ix_s3_10"], ["السيرة", "ix_s4_13"], ["الصحابة", "ix_s3_11"], ["المكتبة", "ix_s3_12"], ["فتاوى", "ix_s3_13"], ["العقيدة", "ix_s3_14"], ["قصص قرآن", "ix_s3_15"], ["وصايا", "ix_s4_14"], ["التاريخ الإسلامي", "ix_s3_16"], ["أسئلة", "ix_s4_01"], ["المفضلة", "ix_s4_10"], ["إحصائيات", "ix_s4_02"], ["المسابقة", "ix_s4_03"], ["تحدي اليوم", "ix_s4_04"], ["بطاقات المشاركة", "ix_s4_05"], ["البحث الصوتي", "ix_s4_06"], ["بحث", "ix_s4_11"], ["ix_s4_11", "ix_s4_07"], ["حسابي", "ix_s4_08"], ["لوحة التحكم", "ix_s4_09"]];
  function ixFor(name){
    for (var i=0;i<IX_TABLE.length;i++){
      if (name.indexOf(IX_TABLE[i][0])>=0) return IX_TABLE[i][1];
    }
    return null;
  }


  function paintSectionIcons() {
    $$("#detailBody .cat-tile").forEach(function (t) {
      var b = t.querySelector("b");
      if (!b) return;
      var name = b.textContent.trim();
      var file = TILE_ICONS[name] || ixFor(name);
      var ic = t.querySelector(".ct-ic");
      if (!file) {
        if (!ic || ic.dataset.zadBlank === "1") return;
        var blank = false;
        NO_ICON.forEach(function (k) { if (name.indexOf(k) >= 0) blank = true; });
        if (!blank) return;
        ic.dataset.zadBlank = "1";
        ic.textContent = "";
        return;
      }
      if (!ic || ic.dataset.zadIcon === file) return;
      ic.dataset.zadIcon = file;
      t.dataset.zadIcon = "1";
      ic.style.background = "transparent";
      ic.innerHTML = '<img class="ci" alt="" src="assets/' + file +
        '" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block">';
    });
  }


  /* ---------- reading screen: fade the text edge when the dhikr scrolls ---------- */
  function readerFade() {
    $$(".azrpage .azr .dhikr.inview .txt").forEach(function (t) {
      var over = t.scrollHeight - t.clientHeight;
      var more = over > 6;
      var atEnd = t.scrollTop + t.clientHeight >= t.scrollHeight - 6;
      var atTop = t.scrollTop <= 2;
      t.classList.toggle("zadfade", more && !atEnd);
      t.classList.toggle("zadfade-top", more && !atEnd && !atTop);
    });
  }

  function decorate() {
    safe(addHeader);
    safe(fixNav);
    safe(addRadio);
    safe(paintTiles);
    safe(paintSectionIcons);
    safe(salawatPop);
    safe(kidsIcon);
    safe(salawatArt);
    safe(adhkarArt);
    safe(reorder);
    safe(readerFade);
    safe(noNotifications);
    safe(function () {
      cleanEmoji($("#v-home")); cleanEmoji($("#shareAppCard"));
      $$(".sadaqa-ic, #seasonBanner span").forEach(function (el) {
        if (!el.textContent.trim()) el.textContent = "\u2726";
      });
    });
  }


  /* ---------- electronic tasbih — the app's ToolsUI.tasbeeh ---------- */
  /* the app's ArtCard.setCount pops the number and flashes it on every press */
  function salawatPop() {
    var n = document.getElementById("salawatToday");
    if (!n || n.dataset.zadPop === "1" || !window.MutationObserver) return;
    n.dataset.zadPop = "1";
    new MutationObserver(function () {
      n.classList.remove("pop");
      void n.offsetWidth;
      n.classList.add("pop");
      setTimeout(function () { n.classList.remove("pop"); }, 170);
    }).observe(n, { childList: true, characterData: true, subtree: true });
  }

  function boot() {
    decorate();
    safe(loadRelease);
    safe(loadContent);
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
        setTimeout(decorate, 1200);
      }
    });
    document.addEventListener("scroll", function () { safe(readerFade); }, true);
    window.addEventListener("resize", function () { safe(readerFade); });
    var mq = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
    if (mq && mq.addEventListener) mq.addEventListener("change", repaintRadio);
    [300, 900, 1800, 3000, 5000].forEach(function (ms) {
      setTimeout(function () { safe(decorate); safe(repaintRadio); }, ms);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
