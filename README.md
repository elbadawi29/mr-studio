# MR Studio — موقع الاستوديو / Studio website

موقع صفحة واحدة (عربي + إنجليزي) لاستوديو MR للتصوير الفوتوغرافي والفيديو.
A single-page bilingual (Arabic / English) site for MR Studio, photography and video.

---

## 1) الملفات / What is in this folder

```
index.html          الصفحة كلها (النص العربي هنا) — the page; Arabic copy lives here
css/styles.css      التصميم — layout, colours, responsive rules
css/fonts.css       تعريف الخطوط المحلية — @font-face for the local fonts
fonts/              خطوط woff2 مضمّنة، تعمل بدون إنترنت — bundled woff2 fonts, no CDN
js/main.js          اللغة الإنجليزية + معرض الصور (lightbox) — English copy + gallery
images/             10 صور مربعة 640×640 — the 10 square crops used in the gallery
```

لا يحتاج أي تثبيت أو إنترنت: افتح `index.html` مباشرة في المتصفح.
No build step, no internet needed: open `index.html` in any browser.

## 2) النشر على GitHub Pages / Publishing on GitHub Pages

1. أنشئ مستودعًا جديدًا (Public) — create a new **public** repository.
2. ارفع محتويات هذا المجلد كما هي (بحيث يكون `index.html` في الجذر) — upload the contents of this folder, with `index.html` at the root.
3. Settings → Pages → Source: **Deploy from a branch** → Branch: **main** / **root** → Save.
4. بعد دقيقة أو دقيقتين يعمل الموقع على `https://<username>.github.io/<repo>/`.

Note: the social preview tags (`og:image`) use a relative path. After publishing, change it to the full URL
(`https://<username>.github.io/<repo>/images/mr-04.jpg`) so link previews on WhatsApp show a photo.

## 3) لما تبعت الصور الأصلية / When the original high-resolution photos arrive

استبدل الملفات داخل `images/` بنفس الأسماء بالضبط، ولن تحتاج لتغيير أي كود.
Replace the files inside `images/` **keeping the same file names** and nothing else needs to change.

| File | Where it appears | Suggested size |
|---|---|---|
| `mr-01.jpg` | صورة الهيرو الكبيرة / hero, large frame | 2000×2000 |
| `mr-07.jpg` | صورة الهيرو الصغيرة / hero, small overlapping frame | 1600×1600 |
| `mr-04.jpg` | المعرض / gallery | 1600×1600 |
| `mr-06.jpg` | gallery | 1600×1600 |
| `mr-09.jpg` | gallery | 1600×1600 |
| `mr-02.jpg` | gallery | 1600×1600 |
| `mr-05.jpg` | gallery + قسم "عن الاستوديو" / about photo | 1600×1600 |
| `mr-03.jpg` | gallery | 1600×1600 |
| `mr-08.jpg` | gallery | 1600×1600 |
| `mr-10.jpg` | gallery | 1600×1600 |

Keep them **square (1:1)** — the design is built on square thumbnails, and the grid crops anything else in the middle.
Export at quality ~80 as JPEG; each file should stay under ~400 KB so the page stays fast on mobile data.

Changing the order, adding a photo, or changing a caption:
- **Order:** move the `<figure class="tile">…</figure>` blocks inside `<div class="grid" id="gallery">` in `index.html`.
- **Caption (Arabic):** the `data-cap` attribute and the `.tile-name` text of that tile.
- **Caption (English):** the `GALLERY` object at the top of `js/main.js`, keyed by file name.
- **Category (used by the filter buttons):** `data-cat` on the tile — `wedding`, `portrait`, or `event`.

## 4) تعديل النصوص / Editing the copy

- **العربي:** عدّل النص داخل `index.html` مباشرة. هذا هو النص الأصلي الذي يظهر أولًا.
- **English:** edit the `EN` object at the top of `js/main.js`. Keys match the `data-i18n` attributes in the HTML.
- **اللغة الافتراضية:** العربية. لتغييرها اجعل `<html lang="en" dir="ltr">` وغيّر السطر الأخير في `js/main.js`
  (`applyLanguage(stored === "en" ? "en" : "ar", false)`) إلى `"en"`.

## 5) بيانات التواصل / Contact details

The phone number `201553638724` appears in the WhatsApp links (three places in `index.html`) and in the `tel:` link;
`shrkawy.photography` and `shrkaw1y` are the Instagram and TikTok links in the contact section and footer.
Search for `wa.me` in `index.html` to change the number everywhere, and the `WA_NUMBER` constant in `js/main.js`.

## 6) الخطوط / Fonts

Cormorant Garamond and Inter (Latin), IBM Plex Sans Arabic (Arabic), from Google Fonts, bundled as woff2 files under
`fonts/` and licensed under the SIL Open Font License 1.1 (https://openfontlicense.org). Nothing is loaded from
the internet at runtime.

## 7) ملاحظة / One note on the copy

The site says what you do, where you work, and that you shoot and edit the work yourself. It has no prices,
no testimonials, no awards and no client names, as requested. The "about" line signs off with
"البدوي محمد / Elbadawi Mohamed" — remove or change it if you would rather keep the studio nameless.
