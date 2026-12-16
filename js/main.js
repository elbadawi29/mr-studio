/* ==========================================================================
   MR Studio — language switch, gallery lightbox, small UI behaviour.
   Arabic text lives in index.html (works with JS off). This file adds the
   English strings and swaps them in; nothing is fetched from the network.
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- English copy (Arabic is the markup's own text) ---------- */

  var EN = {
    skip: "Skip to content",
    brandSub: "Photography & video",
    navWork: "Work",
    navServices: "Services",
    navAbout: "Studio",
    navContact: "Contact",
    ctaWhatsappShort: "WhatsApp",
    heroPlace: "Saudi Arabia",
    heroTitle: "Weddings, portraits, and the moments in between.",
    heroLead:
      "MR Studio shoots photography and video: weddings, engagements, portraits and events. Shooting in Saudi Arabia.",
    ctaWhatsapp: "Message on WhatsApp",
    ctaWork: "See the work",
    tagWeddings: "Weddings",
    tagEngage: "Engagements",
    tagPortrait: "Portraits",
    tagEvent: "Events",
    tagVideo: "Video & editing",
    heroStamp: "Saudi Arabia",
    kickerServices: "Services",
    servicesTitle: "Photography and video for the day that matters.",
    servicesLead: "Every job starts with one message. From there we plan what your day actually needs.",
    s1t: "Weddings",
    s1d: "The ceremony, the celebration and the people around you, in photographs and on film.",
    s2t: "Engagements",
    s2d: "A couple's session, quiet and unhurried, that looks like the two of you.",
    s3t: "Portraits",
    s3d: "Individual portraits, posed or candid, whichever you prefer.",
    s4t: "Events",
    s4d: "Celebrations, gatherings and parties, photographed as they happen.",
    s5t: "Video & editing",
    s5d: "Filming on the day, then editing it into a film worth watching twice.",
    kickerWork: "Work",
    workTitle: "Selected work.",
    workLead: "Weddings, portraits and events. Tap any image to open it full size.",
    fAll: "All",
    fWedding: "Weddings",
    fPortrait: "Portraits",
    fEvent: "Events",
    kickerAbout: "Studio",
    aboutTitle: "One studio, one person behind the camera.",
    aboutP1:
      "MR Studio is a photography and video studio based in Saudi Arabia. Weddings, engagements, portraits and events, in photographs and in film.",
    aboutP2:
      "From the first message to the final edit, you talk to the same person who stands behind the camera and cuts the film.",
    factPlace: "Based in",
    factPlaceV: "Saudi Arabia",
    factWhat: "Services",
    factWhatV: "Photos, video and editing",
    sig: "— Elbadawi Mohamed, MR Studio",
    kickerContact: "Contact",
    contactTitle: "Tell me about your date.",
    contactLead:
      "Send a message with the date, the place and what you have in mind. You will get an answer with the details you need.",
    ctaWhatsappBig: "Message on WhatsApp",
    contactOr: "Or straight to",
    igLabel: "Instagram",
    ttLabel: "TikTok",
    footerNote: "Photography & video · Saudi Arabia",
    footerRights: "© 2026 MR Studio",
    fabLabel: "WhatsApp",
    lbClose: "Close",
    lbPrev: "Previous",
    lbNext: "Next",
    altHeroMain: "Portrait of a man among yellow blossom",
    altHeroSmall: "The bride and groom smiling together"
  };

  /* Gallery: caption + category in both languages, keyed by image file. */
  var GALLERY = {
    "mr-04.jpg": {
      ar: { cap: "لحظة التورتة", cat: "أفراح" },
      en: { cap: "The cake moment", cat: "Weddings" }
    },
    "mr-01.jpg": {
      ar: { cap: "بورتريه، أزهار صفراء", cat: "بورتريه" },
      en: { cap: "Portrait, yellow blossom", cat: "Portraits" }
    },
    "mr-06.jpg": {
      ar: { cap: "العريس والعروسة", cat: "أفراح" },
      en: { cap: "Bride and groom", cat: "Weddings" }
    },
    "mr-09.jpg": {
      ar: { cap: "بالونات ذهبية", cat: "مناسبات" },
      en: { cap: "Gold balloons", cat: "Events" }
    },
    "sunset-couple.jpg": {
      ar: { cap: "غروب، لحظة للثنائي", cat: "أفراح" },
      en: { cap: "Sunset, the two of them", cat: "Weddings" }
    },
    "mr-05.jpg": {
      ar: { cap: "بورتريه أبيض وأسود", cat: "بورتريه" },
      en: { cap: "Portrait, black and white", cat: "Portraits" }
    },
    "mr-03.jpg": {
      ar: { cap: "تفصيلة الخواتم", cat: "أفراح" },
      en: { cap: "Rings, up close", cat: "Weddings" }
    },
    "mr-08.jpg": {
      ar: { cap: "أضواء الاحتفال", cat: "مناسبات" },
      en: { cap: "Celebration lights", cat: "Events" }
    },
    "mr-07.jpg": {
      ar: { cap: "تفصيلة طرح العروسة", cat: "أفراح" },
      en: { cap: "The bride's headpiece", cat: "Weddings" }
    },
    "mr-10.jpg": {
      ar: { cap: "بورتريه بنظارة", cat: "بورتريه" },
      en: { cap: "Portrait, sunglasses", cat: "Portraits" }
    }
  };

  var META = {
    ar: {
      title: "MR Studio — تصوير أفراح وبورتريهات وفيديو | السعودية",
      desc: "MR Studio استوديو تصوير فوتوغرافي وفيديو في السعودية. أفراح، خطوبة، بورتريهات ومناسبات، صورًا وفيديو.",
      wa: "مرحبًا MR Studio، أريد الاستفسار عن التصوير"
    },
    en: {
      title: "MR Studio — Wedding, portrait and event photography & video",
      desc: "MR Studio is a photography and video studio based in Saudi Arabia, shooting weddings, engagements, portraits and events.",
      wa: "Hello MR Studio, I'd like to ask about a shoot"
    }
  };

  var WA_NUMBER = "201553638724";
  var STORE_KEY = "mrstudio-lang";

  var html = document.documentElement;
  var lang = "ar";
  var originals = {}; // key -> Arabic text captured from the markup

  /* ---------- text nodes ---------- */

  function cacheOriginals() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (!(k in originals)) originals[k] = el.textContent;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var k = "aria:" + el.getAttribute("data-i18n-aria");
      if (!(k in originals)) originals[k] = el.getAttribute("aria-label") || "";
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var k = "alt:" + el.getAttribute("data-i18n-alt");
      if (!(k in originals)) originals[k] = el.getAttribute("alt") || "";
    });
  }

  function setText(el, key) {
    var value = lang === "en" ? EN[key] : originals[key];
    if (typeof value === "string") el.textContent = value;
  }

  function applyLanguage(next, remember) {
    lang = next === "en" ? "en" : "ar";
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    html.setAttribute("data-lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      setText(el, el.getAttribute("data-i18n"));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var k = "aria:" + el.getAttribute("data-i18n-aria");
      var v = lang === "en" ? EN[el.getAttribute("data-i18n-aria")] : originals[k];
      if (v) el.setAttribute("aria-label", v);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var k = "alt:" + el.getAttribute("data-i18n-alt");
      var v = lang === "en" ? EN[el.getAttribute("data-i18n-alt")] : originals[k];
      if (v) el.setAttribute("alt", v);
    });

    // page title + description
    document.title = META[lang].title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", META[lang].desc);

    // language buttons
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      var on = b.getAttribute("data-set-lang") === lang;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });

    // gallery captions, categories and alt text
    document.querySelectorAll(".tile").forEach(function (tile) {
      var img = tile.querySelector("img");
      var file = img ? img.getAttribute("src").split("/").pop() : "";
      var data = GALLERY[file];
      if (!data) return;
      var d = data[lang];
      var cap = tile.querySelector(".tile-name");
      var cat = tile.querySelector(".tile-cat");
      if (cap) cap.textContent = d.cap;
      if (cat) cat.textContent = d.cat;
      if (img) img.setAttribute("alt", d.cap);
    });

    // WhatsApp links carry a message in the current language
    var waHref = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(META[lang].wa);
    document.querySelectorAll('a[href*="wa.me"]').forEach(function (a) {
      a.setAttribute("href", waHref);
    });

    if (lightboxIndex > -1) renderLightbox();

    if (remember) {
      try {
        localStorage.setItem(STORE_KEY, lang);
      } catch (e) {
        /* storage blocked: language simply is not remembered */
      }
    }
  }

  /* ---------- language buttons ---------- */

  document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-set-lang"), true);
    });
  });

  /* ---------- header + floating button on scroll ---------- */

  var header = document.getElementById("siteHeader");
  var fab = document.querySelector(".fab");
  var hero = document.querySelector(".hero");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-stuck", y > 20);
    if (fab && hero) fab.classList.toggle("is-visible", y > hero.offsetHeight * 0.7);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */

  var menuToggle = document.getElementById("menuToggle");
  var nav = document.getElementById("primaryNav");

  function closeMenu() {
    if (!nav || !menuToggle) return;
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
  }

  /* ---------- scroll reveal ---------- */

  var revealables = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    revealables.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealables.forEach(function (el) {
      el.classList.add("in");
    });
  }

  // Safety net: if nothing has revealed after a moment (an observer that never
  // fires in an unusual browser), show the content instead of hiding it.
  window.setTimeout(function () {
    if (!document.querySelector(".reveal.in")) {
      revealables.forEach(function (el) {
        el.classList.add("in");
      });
    }
  }, 2500);

  /* ---------- portfolio filter ---------- */

  var chips = document.querySelectorAll(".chip");
  var tiles = Array.prototype.slice.call(document.querySelectorAll(".tile"));
  var activeFilter = "all";

  function applyFilter() {
    tiles.forEach(function (tile) {
      var show = activeFilter === "all" || tile.getAttribute("data-cat") === activeFilter;
      tile.hidden = !show;
      if (show) tile.classList.add("in");
    });
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      activeFilter = chip.getAttribute("data-filter");
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle("is-active", on);
        c.setAttribute("aria-pressed", on ? "true" : "false");
      });
      applyFilter();
    });
  });

  /* ---------- lightbox ---------- */

  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCap = document.getElementById("lbCap");
  var lbCat = document.getElementById("lbCat");
  var lbCount = document.getElementById("lbCount");
  var lbPrev = document.getElementById("lbPrev");
  var lbNext = document.getElementById("lbNext");
  var lightboxIndex = -1;
  var lastFocus = null;

  function visibleTiles() {
    return tiles.filter(function (t) {
      return !t.hidden;
    });
  }

  function renderLightbox() {
    var list = visibleTiles();
    var tile = list[lightboxIndex];
    if (!tile) return;
    var img = tile.querySelector("img");
    var file = img.getAttribute("src").split("/").pop();
    var data = GALLERY[file];
    lbImg.src = img.getAttribute("src");
    lbImg.alt = data ? data[lang].cap : img.alt;
    if (data) {
      lbCat.textContent = data[lang].cat;
      lbCap.textContent = data[lang].cap;
    }
    lbCount.textContent = lightboxIndex + 1 + " / " + list.length;
  }

  function openLightbox(tile) {
    var list = visibleTiles();
    lightboxIndex = list.indexOf(tile);
    if (lightboxIndex < 0) return;
    lastFocus = document.activeElement;
    renderLightbox();
    lightbox.hidden = false;
    html.classList.add("lb-open");
    document.getElementById("lbNext").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    html.classList.remove("lb-open");
    lightboxIndex = -1;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function step(dir) {
    var list = visibleTiles();
    if (!list.length) return;
    lightboxIndex = (lightboxIndex + dir + list.length) % list.length;
    renderLightbox();
  }

  tiles.forEach(function (tile) {
    var btn = tile.querySelector(".tile-btn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      openLightbox(tile);
    });
  });

  if (lightbox) {
    lightbox.querySelectorAll("[data-lb-close]").forEach(function (el) {
      el.addEventListener("click", closeLightbox);
    });
    lbPrev.addEventListener("click", function () {
      step(-1);
    });
    lbNext.addEventListener("click", function () {
      step(1);
    });
    document.addEventListener("keydown", function (e) {
      if (lightbox.hidden) {
        if (e.key === "Escape") closeMenu();
        return;
      }
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab") {
        // keep focus inside the dialog
        var focusables = lightbox.querySelectorAll("button");
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ---------- boot ---------- */

  cacheOriginals();

  var stored = null;
  try {
    stored = localStorage.getItem(STORE_KEY);
  } catch (e) {
    stored = null;
  }
  applyLanguage(stored === "en" ? "en" : "ar", false);
})();
