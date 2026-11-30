/* ============================================================
   QURAN MAAR — Visual (animated recitation, YouTube-size 16:9 frame)
   Runs INSIDE the reader page (the site header, logo and buttons stay
   visible). Each surah has its own file in visual/ (see AVAILABLE below).

   RULES THIS FILE FOLLOWS
   - Audio: ONLY Mishary Rashid Al-Afasy's recitation. No music, no
     nasheed, no sound effects, nothing else ever plays.
   - Timing: each ayah is its own recording (ar.alafasy). The next ayah
     is shown only when the previous recording has fully ended, so the
     picture can never move on in the middle of a sentence. No guessed
     word-by-word timing.
   - Text: Arabic is the exact Uthmani Hafs text, every word of every ayah.
   - No Prophets, Companions or righteous people are shown. Scenes are
     symbolic (light, lantern, scroll, sunrise) plus faceless stick figures
     for ordinary people.
   ============================================================ */
(function () {
  'use strict';

  var AUDIO = function (g) { return 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/' + g + '.mp3'; };

  /* Bismillah opens every Visual. Audio = Alafasy's own recording of it (the first ayah file, number 1);
     text = the same Uthmani source as every other ayah. */
  var BISM = { n: 0, g: 1, ar: "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ", en: "In the name of Allah, the Most Gracious, the Most Merciful" };

  /* Every surah lives in its OWN file: visual/<number>.js. A file registers itself with
     QMVisual.register(number, {nameEn, ayahs, scenes}). A surah is loaded only when its Visual
     is opened, and one surah can never break another. To add a surah: create its file and add its
     number to AVAILABLE. */
  var VER = 8;
  var AVAILABLE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114];
  var REG = {};
  function register(n, def) { REG[n] = def; }
  function loadSurah(n, cb) {
    var sc = document.createElement('script');
    sc.src = 'visual/' + n + '.js?v=' + VER;
    sc.onload = function () { cb(!!REG[n]); };
    sc.onerror = function () { cb(false); };
    document.head.appendChild(sc);
  }

  /* ---------------- scene helpers (SVG, viewBox 640 x 360) ---------------- */
  function stars(n, seed, maxY) {
    var s = '', r = seed;
    for (var i = 0; i < n; i++) {
      r = (r * 9301 + 49297) % 233280; var x = (r / 233280) * 640;
      r = (r * 9301 + 49297) % 233280; var y = (r / 233280) * (maxY || 200);
      r = (r * 9301 + 49297) % 233280; var d = (r / 233280) * 3;
      s += '<circle class="qv-star" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="1.5" style="animation-delay:' + d.toFixed(2) + 's"/>';
    }
    return s;
  }
  /* faceless stick figure; feet at (x,y); h = height */
  function person(x, y, h, cls) {
    var head = h * 0.14, body = h * 0.38, leg = h * 0.4;
    var neck = y - leg - body, hy = neck - head - 2, c = '#e9e6f2';
    var pivot = 'style="transform-origin:0px ' + (-leg) + 'px"';
    return '<g transform="translate(' + x + ' ' + y + ')"><g class="qv-person ' + (cls || '') + '"><g class="qv-bob">' +
      '<circle cx="0" cy="' + (hy - y) + '" r="' + head + '" fill="' + c + '"/>' +
      '<line x1="0" y1="' + (neck - y) + '" x2="0" y2="' + (-leg) + '" stroke="' + c + '" stroke-width="' + (h * 0.07) + '" stroke-linecap="round"/>' +
      '<line x1="0" y1="' + (neck - y + body * 0.2) + '" x2="' + (h * 0.16) + '" y2="' + (-leg - body * 0.1) + '" stroke="' + c + '" stroke-width="' + (h * 0.06) + '" stroke-linecap="round"/>' +
      '<line x1="0" y1="' + (neck - y + body * 0.2) + '" x2="' + (-h * 0.16) + '" y2="' + (-leg - body * 0.1) + '" stroke="' + c + '" stroke-width="' + (h * 0.06) + '" stroke-linecap="round"/>' +
      '<line class="qv-legA" ' + pivot + ' x1="0" y1="' + (-leg) + '" x2="' + (h * 0.1) + '" y2="0" stroke="' + c + '" stroke-width="' + (h * 0.07) + '" stroke-linecap="round"/>' +
      '<line class="qv-legB" ' + pivot + ' x1="0" y1="' + (-leg) + '" x2="' + (-h * 0.1) + '" y2="0" stroke="' + c + '" stroke-width="' + (h * 0.07) + '" stroke-linecap="round"/>' +
      '</g></g></g>';
  }
  function wisp(x, y, s, cls, delay) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="qv-wisp ' + cls + '" style="animation-delay:' + delay + 's">' +
      '<path d="M0 0 C 14 -14, 30 6, 44 -8 S 70 -2, 78 -16" fill="none" stroke="#4a3d70" stroke-width="9" stroke-linecap="round" opacity=".85" filter="url(#qvBlur)"/></g></g>';
  }
  var DEFS = '<defs>' +
    '<filter id="qvBlur" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="3"/></filter>' +
    '<filter id="qvTextGlow" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur in="SourceGraphic" stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
    '<radialGradient id="qvGlow"><stop offset="0" stop-color="#ffd98a" stop-opacity=".95"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="qvNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1030"/><stop offset="1" stop-color="#2b2f63"/></linearGradient>' +
    '<linearGradient id="qvDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#232f66"/><stop offset=".6" stop-color="#b86b6b"/><stop offset="1" stop-color="#f0a860"/></linearGradient>' +
    '<linearGradient id="qvBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7a8" stop-opacity=".7"/><stop offset="1" stop-color="#ffe7a8" stop-opacity="0"/></linearGradient>' +
    '</defs>';
  /* RULE: whenever an ayah names or describes Allah (Allah, Ilah, Rabb, His attributes...), NOTHING is drawn for Him —
     no light, sun, orb or object, which could be mistaken for sun-worship. Only the Arabic word, glowing. */
  function allah(cx, cy, size) {
    return '<g transform="translate(' + cx + ' ' + cy + ')"><text class="qv-allah" x="0" y="0" text-anchor="middle" dominant-baseline="central" font-size="' + (size || 110) + '" fill="#ffe7a8" filter="url(#qvTextGlow)" style="font-family:\'Amiri Quran\',\'MAAR-IndoPak\',\'Scheherazade New\',serif">\u0671\u0644\u0644\u0651\u064E\u0647</text></g>';
  }
  function lantern(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<circle class="qv-pulse" r="46" fill="url(#qvGlow)"/>' +
      '<rect x="-9" y="-14" width="18" height="26" rx="4" fill="#7a4a1d" stroke="#e8b04a" stroke-width="2"/>' +
      '<rect x="-5" y="-9" width="10" height="16" rx="3" fill="#ffd98a"/>' +
      '<path d="M-6 -14 L0 -22 L6 -14" fill="none" stroke="#e8b04a" stroke-width="2"/></g>';
  }
  function skyline(y, fill) {
    var s = '', xs = [0, 58, 120, 190, 262, 330, 402, 470, 540, 600];
    for (var i = 0; i < xs.length; i++) {
      var h = 30 + (i * 13) % 34, w = 44 + (i % 3) * 10;
      s += '<rect x="' + xs[i] + '" y="' + (y - h) + '" width="' + w + '" height="' + (h + 40) + '" fill="' + fill + '"/>';
      if (i % 4 === 1) s += '<path d="M' + xs[i] + ' ' + (y - h) + ' a' + (w / 2) + ' ' + (w / 2) + ' 0 0 1 ' + w + ' 0z" fill="' + fill + '"/>';
    }
    return s;
  }


  /* ================= animation engine v2 ================= */
  /* mv: move a group (dx,dy) over dur seconds; loop/alt/delay/ease options. Wrap, never put a CSS animation on an element that has its own transform attribute. */
  function mv(inner, dx, dy, dur, o) {
    o = o || {};
    return '<g class="qv-mv" style="--dx:' + dx + 'px;--dy:' + dy + 'px;--dur:' + dur + 's;--iter:' + (o.loop ? 'infinite' : '1') + ';--delay:' + (o.delay || 0) + 's;--ease:' + (o.ease || 'linear') + ';--alt:' + (o.alt ? 'alternate' : 'normal') + '">' + inner + '</g>';
  }
  /* fadeRect: a full-frame colour overlay that fades from -> to (night falling, dawn breaking) */
  function fadeRect(color, from, to, dur, delay) {
    return '<rect width="640" height="360" fill="' + color + '" class="qv-fadeto" style="opacity:' + from + ';--to:' + to + ';--dur:' + dur + 's;--delay:' + (delay || 0) + 's"/>';
  }
  /* scl: grow/shrink a group from s0 to s1 (plants growing, things appearing) */
  function scl(inner, s0, s1, dur, delay, origin) {
    return '<g class="qv-scl" style="--s0:' + s0 + ';--s1:' + s1 + ';--dur:' + dur + 's;--delay:' + (delay || 0) + 's;--o:' + (origin || '50% 100%') + '">' + inner + '</g>';
  }
  /* rot: rotate a group from a0 to a1 degrees about (ox,oy) */
  function rot(inner, a0, a1, ox, oy, dur, delay) { return '<g class="qv-rot" style="--a0:' + a0 + 'deg;--a1:' + a1 + 'deg;--ox:' + ox + 'px;--oy:' + oy + 'px;--dur:' + dur + 's;--delay:' + (delay || 0) + 's">' + inner + '</g>'; }
  function at(x, y, inner, s) { return '<g transform="translate(' + x + ' ' + y + ')' + (s ? ' scale(' + s + ')' : '') + '">' + inner + '</g>'; }
  /* created things only (a sun/moon in an ayah about the sun/moon). Never used for Allah. */
  function sunDisc(x, y, r) { return at(x, y, '<circle r="' + (r * 1.9) + '" fill="url(#qvGlow)" opacity=".6"/><circle r="' + r + '" fill="#ffd27a"/>'); }
  function moonDisc(x, y, r) { return at(x, y, '<circle r="' + (r * 2.2) + '" fill="url(#qvGlow)" opacity=".18"/><path transform="scale(' + (r / 38) + ') translate(14 -33)" d="M0 0 a40 40 0 1 0 30 66 a32 32 0 1 1 -30 -66z" fill="#f1e6bf"/>'); }
  function cloud(x, y, s, dx, dur, col) {
    return mv(at(x, y, '<g fill="' + (col || '#e9e6f2') + '" opacity=".85"><ellipse rx="42" ry="14"/><ellipse cx="-26" cy="5" rx="28" ry="11"/><ellipse cx="28" cy="6" rx="30" ry="11"/></g>', s), dx, 0, dur, { loop: true, alt: true, ease: 'ease-in-out' });
  }
  function bird(x, y, s) { return at(x, y, '<g class="qv-flap"><path d="M-14 0 Q-7 -10 0 0 Q7 -10 14 0" fill="none" stroke="#e9e6f2" stroke-width="3" stroke-linecap="round"/></g>', s); }
  function flock(y0, n, dur, delay, dir) {
    var b = '';
    for (var i = 0; i < n; i++) b += bird(40 + i * 34, y0 + (i % 3) * 14 - (i % 2) * 18, 1);
    return mv(b, (dir || 1) * 760, -30, dur, { loop: true, delay: delay || 0 });
  }
  function leg(hx, hy, len, w, col, cls) { return '<line class="' + cls + '" style="transform-origin:' + hx + 'px ' + hy + 'px" x1="' + hx + '" y1="' + hy + '" x2="' + hx + '" y2="' + (hy + len) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }
  function camel(x, y, s, dir) {
    var c = '#c9a46a';
    return at(x, y, '<g class="walking">' + leg(-22, -34, 34, 6, '#a8844f', 'qv-legB') + leg(22, -34, 34, 6, '#a8844f', 'qv-legB') +
      '<ellipse cx="0" cy="-44" rx="36" ry="16" fill="' + c + '"/><circle cx="-6" cy="-62" r="10" fill="' + c + '"/>' +
      '<path d="M28 -50 Q 44 -64 46 -86" fill="none" stroke="' + c + '" stroke-width="9" stroke-linecap="round"/><ellipse cx="54" cy="-88" rx="12" ry="7" fill="' + c + '"/>' +
      leg(-14, -34, 34, 6, c, 'qv-legA') + leg(14, -34, 34, 6, c, 'qv-legA') + '</g>', null).replace('translate(' + x + ' ' + y + ')', 'translate(' + x + ' ' + y + ') scale(' + (s * (dir || 1)) + ' ' + s + ')');
  }
  function horse(x, y, s, dir) {
    var c = '#7a4a2a';
    return at(x, y, '<g class="gallop">' + leg(-22, -34, 36, 6, '#5a3520', 'qv-legB') + leg(22, -34, 36, 6, '#5a3520', 'qv-legB') +
      '<ellipse cx="0" cy="-46" rx="34" ry="14" fill="' + c + '"/><path d="M26 -52 Q 42 -66 44 -84" fill="none" stroke="' + c + '" stroke-width="10" stroke-linecap="round"/><ellipse cx="52" cy="-88" rx="12" ry="6" fill="' + c + '" transform="rotate(-20 52 -88)"/>' +
      '<path d="M30 -78 Q 20 -70 26 -56" fill="none" stroke="#2a1608" stroke-width="5" stroke-linecap="round"/><path d="M-34 -48 Q -48 -40 -44 -26" fill="none" stroke="#2a1608" stroke-width="5" stroke-linecap="round"/>' +
      leg(-14, -34, 36, 6, c, 'qv-legA') + leg(14, -34, 36, 6, c, 'qv-legA') + '</g>').replace('translate(' + x + ' ' + y + ')', 'translate(' + x + ' ' + y + ') scale(' + (s * (dir || 1)) + ' ' + s + ')');
  }
  function elephant(x, y, s, dir) {
    var c = '#8c8aa0';
    return at(x, y, '<g class="walking">' + leg(-30, -42, 42, 13, '#77758c', 'qv-legB') + leg(30, -42, 42, 13, '#77758c', 'qv-legB') +
      '<ellipse cx="0" cy="-66" rx="58" ry="36" fill="' + c + '"/><circle cx="60" cy="-78" r="27" fill="' + c + '"/><ellipse cx="46" cy="-80" rx="12" ry="19" fill="#77758c"/>' +
      '<path d="M76 -66 Q 98 -42 86 -12" fill="none" stroke="' + c + '" stroke-width="13" stroke-linecap="round"/><path d="M72 -62 Q 94 -60 100 -46" fill="none" stroke="#f1e6bf" stroke-width="5" stroke-linecap="round"/>' +
      leg(-18, -42, 42, 13, c, 'qv-legA') + leg(18, -42, 42, 13, c, 'qv-legA') + '</g>').replace('translate(' + x + ' ' + y + ')', 'translate(' + x + ' ' + y + ') scale(' + (s * (dir || 1)) + ' ' + s + ')');
  }
  function ship(x, y, s) {
    return at(x, y, '<path d="M-52 0 L52 0 L36 22 L-36 22Z" fill="#6b4a2a"/><line x1="0" y1="0" x2="0" y2="-64" stroke="#4a3320" stroke-width="4"/><path d="M4 -62 L4 -8 L44 -8Z" fill="#e9e6f2"/><path d="M-4 -56 L-4 -10 L-34 -10Z" fill="#cfd6f5"/>', s);
  }
  /* named people: Prophets and righteous people are NEVER drawn; only their written name */
  var NAMEBOOK = [
    [/\bAdam\b/, 'آدَمُ', 'Adam'], [/\bNoah\b/, 'نُوحٌ', 'Noah'], [/\bAbraham\b/, 'إِبْرَاهِيمُ', 'Abraham'], [/\bIshmael\b/, 'إِسْمَاعِيلُ', 'Ishmael'],
    [/\bIsaac\b/, 'إِسْحَاقُ', 'Isaac'], [/\bJacob\b/, 'يَعْقُوبُ', 'Jacob'], [/\bJoseph\b/, 'يُوسُفُ', 'Joseph'], [/\bMoses\b/, 'مُوسَىٰ', 'Moses'],
    [/\bAaron\b/, 'هَارُونُ', 'Aaron'], [/\bJesus\b/, 'عِيسَىٰ', 'Jesus'], [/\bDavid\b/, 'دَاوُودُ', 'David'], [/\bSolomon\b/, 'سُلَيْمَانُ', 'Solomon'],
    [/\bLot\b/, 'لُوطٌ', 'Lot'], [/\bJob\b/, 'أَيُّوبُ', 'Job'], [/\b(Jonah|Dhun-Nun)\b/, 'يُونُسُ', 'Jonah'], [/\bZechariah\b/, 'زَكَرِيَّا', 'Zechariah'],
    [/\bJohn\b/, 'يَحْيَىٰ', 'John'], [/\bMuhammad\b/, 'مُحَمَّدٌ', 'Muhammad'], [/\bAhmad\b/, 'أَحْمَدُ', 'Ahmad'], [/\bHud\b/, 'هُودٌ', 'Hud'],
    [/\bSalih\b/, 'صَالِحٌ', 'Salih'], [/\bShu'?ayb\b/, 'شُعَيْبٌ', "Shu'ayb"], [/\bIdre?es\b|\bIdris\b/, 'إِدْرِيسُ', 'Idris'], [/\bElias\b/, 'إِلْيَاسُ', 'Elias'],
    [/\bElisha\b/, 'ٱلْيَسَعُ', 'Elisha'], [/\bDhul-?Kifl\b/, 'ذُو ٱلْكِفْلِ', 'Dhul-Kifl'], [/\bLuqman\b/, 'لُقْمَانُ', 'Luqman'], [/\bMary\b/, 'مَرْيَمُ', 'Mary']
  ];
  function detectNames(en) {
    var out = [];
    for (var i = 0; i < NAMEBOOK.length && out.length < 3; i++) if (NAMEBOOK[i][0].test(en || '')) out.push([NAMEBOOK[i][1], NAMEBOOK[i][2]]);
    return out;
  }
  function nameplates(list, y, cx) {
    var n = list.length, out = '', SAL = { Muhammad: '\u0635\u0644\u0649 \u0627\u0644\u0644\u0647 \u0639\u0644\u064A\u0647 \u0648\u0633\u0644\u0645', Ahmad: '\u0635\u0644\u0649 \u0627\u0644\u0644\u0647 \u0639\u0644\u064A\u0647 \u0648\u0633\u0644\u0645' };
    list.forEach(function (p, i) {
      out += '<g transform="translate(' + ((cx || 320) + (i - (n - 1) / 2) * 190) + ' ' + (y || 170) + ')"><rect x="-84" y="-34" width="168" height="98" rx="14" fill="#05061a" opacity=".5"/>' +
        '<text text-anchor="middle" font-size="38" fill="#ffe7a8" filter="url(#qvTextGlow)" style="font-family:var(--arabic-font,\'Amiri Quran\',\'Scheherazade New\',serif)">' + p[0] + '</text>' +
        '<text y="26" text-anchor="middle" font-size="16" font-weight="700" fill="#fff" style="font-family:\'Plus Jakarta Sans\',system-ui,sans-serif">' + p[1] + '</text>' +
        '<text y="50" text-anchor="middle" font-size="14" fill="#ffd98a" style="font-family:var(--arabic-font,\'Amiri Quran\',\'Scheherazade New\',serif)">' + (SAL[p[1]] || '\u0639\u0644\u064A\u0647 \u0627\u0644\u0633\u0644\u0627\u0645') + '</text></g>';
    });
    return out;
  }

  /* ---------------- theme library: reusable backgrounds for surahs that use `themes` ---------------- */
  var NIGHT_R = '<rect width="640" height="360" fill="url(#qvNight)"/>';
  function G(y, c) { return '<rect y="' + y + '" width="640" height="' + (360 - y) + '" fill="' + (c || '#15152e') + '"/>'; }
  function flameShape(x, sc, d) {
    return '<g transform="translate(' + x + ' 338) scale(' + sc + ')"><g class="qv-flame" style="animation-delay:' + d + 's"><path d="M0 0 C -34 -44 -12 -78 0 -122 C 12 -78 34 -44 0 0Z" fill="#ff7a1a"/><path d="M0 0 C -16 -24 -6 -44 0 -66 C 6 -44 16 -24 0 0Z" fill="#ffd46a"/></g></g>';
  }
  function tree(x, y, h, c) {
    return '<rect x="' + (x - 4) + '" y="' + (y - h * .45) + '" width="8" height="' + (h * .45) + '" fill="#4a3a26"/><circle cx="' + x + '" cy="' + (y - h * .6) + '" r="' + (h * .34) + '" fill="' + (c || '#2f7d5b') + '"/><circle cx="' + (x - h * .2) + '" cy="' + (y - h * .46) + '" r="' + (h * .22) + '" fill="' + (c || '#2f7d5b') + '"/><circle cx="' + (x + h * .2) + '" cy="' + (y - h * .46) + '" r="' + (h * .22) + '" fill="' + (c || '#2f7d5b') + '"/>';
  }
  var THEMES = {
    /* a moon crossing a starry sky */
    night: function (s) { return NIGHT_R + stars(60, s, 210) + mv(moonDisc(90, 150, 26), 430, -26, 26, { loop: true, alt: true, ease: 'ease-in-out' }) + cloud(120, 205, .8, 120, 18, '#3a3f78') + G(330); },
    /* the sun comes up from behind the town */
    dawn: function (s) { return '<rect width="640" height="360" fill="url(#qvDawn)"/>' + mv(sunDisc(320, 312, 60), 0, -132, 8, { ease: 'ease-out' }) + cloud(150, 190, 1, 90, 20) + cloud(470, 222, .8, -80, 24) + G(300, '#1b1836') + skyline(304, '#1b1836'); },
    /* the sun goes down, the stars come out */
    dusk: function (s) { return '<rect width="640" height="360" fill="#2a1f45"/>' + stars(40, s, 160) + mv(sunDisc(320, 238, 50), 0, 120, 9, { ease: 'ease-in' }) + cloud(200, 190, .9, 100, 20, '#6a4a7a') + fadeRect('#05061a', 0, .55, 9) + G(310, '#17122e') + skyline(314, '#201a3d'); },
    /* a night town, windows lit, people walking its street */
    town: function (s) {
      var w = '';
      for (var i = 0; i < 26; i++) { var r = (s * 31 + i * 97) % 233; w += '<rect class="qv-star" x="' + (14 + (i * 25) % 610) + '" y="' + (286 + (r % 3) * 9) + '" width="5" height="7" fill="#ffd98a" style="fill:#ffd98a;animation-delay:' + (r % 30) / 10 + 's"/>'; }
      return NIGHT_R + stars(40, s, 190) + mv(moonDisc(520, 130, 22), -300, 30, 30, { loop: true, alt: true, ease: 'ease-in-out' }) + G(310, '#120f26') + skyline(318, '#1b1836') + w +
        G(336, '#17142e') + mv(person(-30, 350, 54, 'walking'), 700, 0, 24, { loop: true }) + mv(person(680, 352, 50, 'walking'), -720, 0, 28, { loop: true, delay: 3 });
    },
    /* a caravan crossing the dunes under a rising sun */
    desert: function (s) {
      return '<rect width="640" height="360" fill="url(#qvDawn)"/>' + mv(sunDisc(500, 300, 46), 0, -110, 14, { ease: 'ease-out' }) +
        '<path d="M0 318 Q 140 262 300 306 T 640 290 V360 H0Z" fill="#6a4a42"/><path d="M0 340 Q 200 300 400 334 T 640 326 V360 H0Z" fill="#3a2a3a"/>' +
        mv(camel(-60, 338, .8, 1) + camel(-170, 340, .72, 1) + camel(-280, 338, .78, 1), 1000, 0, 38, { loop: true });
    },
    /* a ship crossing the water */
    sea: function (s) {
      return NIGHT_R + stars(36, s, 160) + mv(moonDisc(110, 140, 22), 380, 10, 28, { loop: true, alt: true, ease: 'ease-in-out' }) + mv(ship(0, 296, 1), 760, 0, 30, { loop: true }) +
        '<g class="qv-wave"><path d="M-80 304 q40 -22 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 V360 H-80Z" fill="#244a8a"/></g>' +
        '<g class="qv-wave" style="animation-duration:5s"><path d="M-80 328 q40 -18 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 V360 H-80Z" fill="#1a3568"/></g>';
    },
    /* clouds gather, rain falls, the dry ground turns green */
    rain: function (s) {
      var d = '';
      for (var i = 0; i < 28; i++) d += '<line class="qv-drop" x1="' + (30 + i * 22) + '" y1="190" x2="' + (24 + i * 22) + '" y2="214" stroke="#9cc9ff" stroke-width="2.4" stroke-linecap="round" style="animation-delay:' + ((i * .23) % 1.6).toFixed(2) + 's"/>';
      return '<rect width="640" height="360" fill="#1c2540"/>' + fadeRect('#6a7aa0', 0, .0, 1) + cloud(200, 160, 2.2, 60, 14, '#5a6890') + cloud(420, 150, 2.6, -70, 17, '#4a5880') + d + G(322, '#243a2a') +
        '<g stroke="#4fae6a" stroke-width="5" stroke-linecap="round">' + [70, 140, 210, 280, 350, 420, 490, 560].map(function (x, i) { return scl('<line x1="' + x + '" y1="326" x2="' + x + '" y2="298"/>', .05, 1, 4, 1 + i * .3); }).join('') + '</g>';
    },
    /* the sun rises behind the mountains */
    mountain: function (s) {
      return '<rect width="640" height="360" fill="url(#qvDawn)"/>' + mv(sunDisc(330, 280, 50), 0, -120, 9, { ease: 'ease-out' }) + cloud(120, 180, 1, 100, 22) +
        '<path d="M-20 340 L130 190 L250 300 L360 170 L500 310 L580 230 L680 340Z" fill="#232648"/><path d="M130 190 L160 226 L110 226Z M360 170 L394 214 L330 214Z" fill="#cfd6f5" opacity=".8"/>' + G(334, '#15152e');
    },
    /* birds over a river and trees */
    garden: function (s) {
      var t = '';
      for (var i = 0; i < 7; i++) t += tree(50 + i * 90, 326, 80 + (i % 3) * 14, i % 2 ? '#2f7d5b' : '#3a8f66');
      return '<rect width="640" height="360" fill="#0f2a33"/>' + stars(26, s, 120) + G(326, '#14382c') + t + flock(180, 5, 16, 0) + flock(220, 4, 20, 6) +
        '<path d="M0 346 C 160 330, 300 354, 460 338 S 600 332, 660 340" fill="none" stroke="#7fc8ff" stroke-width="7" stroke-linecap="round" class="qv-flow"/>';
    },
    /* flames rising with smoke */
    fire: function (s) {
      return '<rect width="640" height="360" fill="#1a0a12"/>' + G(330, '#2a1018') + flameShape(110, 1, 0) + flameShape(200, 1.5, .3) + flameShape(320, 1.9, .1) + flameShape(440, 1.5, .5) + flameShape(530, 1.1, .2) +
        mv(wisp(150, 230, 1.2, 'qv-orbit', 0), 0, -90, 6, { loop: true }) + mv(wisp(380, 240, 1.4, 'qv-orbit', 1), 0, -110, 7, { loop: true, delay: 1 });
    },
    /* ordinary people (stick figures) walking in and out */
    crowd: function (s) {
      var a = '', b = '';
      for (var i = 0; i < 7; i++) { a += person(i * 62, 336, 60 + (i % 3) * 6, 'walking'); b += person(i * 62, 340, 56 + (i % 3) * 5, 'walking'); }
      return NIGHT_R + stars(40, s, 190) + mv(moonDisc(520, 140, 20), -260, 20, 30, { loop: true, alt: true, ease: 'ease-in-out' }) + G(336) + mv(a, 700, 0, 22, { loop: true }) + mv(at(700, 0, '<g transform="scale(-1 1) translate(-700 0)">' + b + '</g>'), -700, 0, 26, { loop: true, delay: 2 });
    },
    scroll: function (s) {
      return NIGHT_R + stars(50, s, 190) + G(334) + mv(
        '<g transform="translate(320 232)"><rect x="-70" y="-44" width="140" height="88" rx="5" fill="#f3e2b8"/><ellipse cx="-70" cy="0" rx="12" ry="44" fill="#d9bf84"/><ellipse cx="70" cy="0" rx="12" ry="44" fill="#d9bf84"/>' +
        '<g stroke="#a98a4c" stroke-width="3" stroke-linecap="round"><line x1="-44" y1="-22" x2="44" y2="-22"/><line x1="-44" y1="-6" x2="44" y2="-6"/><line x1="-44" y1="10" x2="44" y2="10"/><line x1="-44" y1="26" x2="10" y2="26"/></g></g>', 0, -10, 3, { loop: true, alt: true, ease: 'ease-in-out' });
    },
    quake: function (s) {
      var rocks = '';
      for (var i = 0; i < 8; i++) rocks += '<g class="qv-fall" style="animation-delay:' + (i * .55) + 's"><path d="M' + (70 + i * 72) + ' 200 l16 -10 l14 12 l-6 18 l-22 2z" fill="#6a5f7a"/></g>';
      return '<rect width="640" height="360" fill="#2a1f45"/>' + stars(26, s, 150) + '<g class="qv-shake">' + G(300, '#201a36') + '<path d="M0 304 L120 322 L200 306 L330 338 L430 310 L560 336 L640 316" fill="none" stroke="#0a0818" stroke-width="5"/><path d="M320 300 L300 330 L340 360" fill="none" stroke="#0a0818" stroke-width="6"/></g>' + rocks;
    },
    /* the moon and planets moving across the night sky */
    sky: function (s) {
      return NIGHT_R + stars(110, s, 260) + mv(moonDisc(70, 190, 28), 480, -30, 30, { loop: true, alt: true, ease: 'ease-in-out' }) +
        mv('<circle cx="520" cy="190" r="9" fill="#9cc9ff"/>', -420, 40, 40, { loop: true, alt: true, ease: 'ease-in-out' }) + mv('<circle cx="200" cy="270" r="7" fill="#d6c2ff"/>', 300, -30, 36, { loop: true, alt: true, ease: 'ease-in-out' }) + G(336);
    },
    scales: function (s) {
      return NIGHT_R + stars(40, s, 150) + G(334) + '<rect x="314" y="190" width="12" height="144" fill="#b9985a"/><rect x="270" y="326" width="100" height="8" rx="3" fill="#b9985a"/>' +
        '<g class="qv-tilt"><rect x="170" y="186" width="300" height="8" rx="4" fill="#d4b26a"/>' +
        '<line x1="180" y1="190" x2="150" y2="258" stroke="#d4b26a" stroke-width="2"/><line x1="180" y1="190" x2="210" y2="258" stroke="#d4b26a" stroke-width="2"/><path d="M140 258 H220 q-6 26 -40 26 q-34 0 -40 -26z" fill="#c9a24c"/>' +
        '<line x1="460" y1="190" x2="430" y2="258" stroke="#d4b26a" stroke-width="2"/><line x1="460" y1="190" x2="490" y2="258" stroke="#d4b26a" stroke-width="2"/><path d="M420 258 H500 q-6 26 -40 26 q-34 0 -40 -26z" fill="#c9a24c"/></g>';
    },
    /* a traveller on the road */
    path: function (s) {
      return NIGHT_R + stars(46, s, 180) + G(318) + '<path d="M300 360 L196 222 L218 222 L336 360Z" fill="#2a2850"/><path d="M344 360 L430 222 L452 222 L384 360Z" fill="#2a2850"/><circle cx="190" cy="205" r="18" fill="none" stroke="#6a67a8" stroke-width="4"/><circle cx="450" cy="205" r="18" fill="none" stroke="#9aa0e8" stroke-width="4"/>' +
        mv(person(366, 352, 46, 'walking'), 70, -125, 9, { loop: true });
    },
    wealth: function (s) {
      var c = '';
      for (var i = 0; i < 16; i++) { var x = 120 + ((i * 53 + s * 7) % 400), y = 292 + ((i * 29) % 36); c += '<circle cx="' + x + '" cy="' + y + '" r="13" fill="#ffd27a" stroke="#c99a2e" stroke-width="3"/>'; }
      var rain = '';
      for (var j = 0; j < 8; j++) rain += mv('<circle cx="' + (150 + j * 48) + '" cy="150" r="10" fill="#ffd27a" stroke="#c99a2e" stroke-width="3"/>', 0, 150, 3, { loop: true, delay: j * .35, ease: 'ease-in' });
      return '<rect width="640" height="360" fill="#241a3a"/>' + stars(24, s, 150) + G(320, '#3a2d3f') + c + rain;
    },
    plants: function (s) {
      var g = '';
      for (var i = 0; i < 12; i++) g += scl('<line x1="' + (50 + i * 48) + '" y1="330" x2="' + (50 + i * 48) + '" y2="' + (290 - (i % 4) * 10) + '" stroke="#4fae6a" stroke-width="5" stroke-linecap="round"/><ellipse cx="' + (58 + i * 48) + '" cy="' + (296 - (i % 4) * 10) + '" rx="10" ry="5" fill="#6ccf8a"/>', .05, 1, 4, (i % 6) * .4);
      return '<rect width="640" height="360" fill="url(#qvDawn)"/>' + mv(sunDisc(540, 300, 40), 0, -110, 10, { ease: 'ease-out' }) + G(330, '#24342a') + g;
    },
    wind: function (s) {
      return NIGHT_R + stars(30, s, 160) + G(334) + mv(wisp(40, 200, 1.6, 'qv-drift', 0), 640, 0, 8, { loop: true }) + mv(wisp(-100, 250, 1.8, 'qv-drift', 1), 780, 0, 10, { loop: true, delay: 1 }) + mv(wisp(-60, 150, 1.3, 'qv-drift', 2), 760, 0, 9, { loop: true, delay: 3 });
    }
  };
  /* spec = "theme" or "theme+a". "+a" = the ayah names/describes Allah: the word ٱللَّه is drawn over the background (nothing else stands for Him) */
  function themeScene(spec, n, en) {
    var parts = String(spec || 'night').split('+'), th = THEMES[parts[0]] || THEMES.night, withAllah = parts[1] === 'a', names = detectNames(en);
    var ay = names.length ? 286 : 238, asz = names.length ? 86 : 112;
    return '<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice">' + DEFS + th(n * 7 + 3) +
      (withAllah ? '<ellipse cx="320" cy="' + ay + '" rx="160" ry="' + (asz * .66) + '" fill="#05061a" opacity=".45"/>' + allah(320, ay, asz) : '') + nameplates(names, 168) + '</svg>';
  }

  /* calm opening scene for the Bismillah: a single lantern under the stars */
  function sceneBismillah() {
    return '<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice">' + DEFS +
      '<rect width="640" height="360" fill="url(#qvNight)"/>' + stars(60, 17, 220) +
      '<rect y="318" width="640" height="42" fill="#15152e"/>' + allah(320, 235, 118) + '</svg>';
  }

  /* ---------------- styles (all scoped to .qv-*) ---------------- */
  var CSS = '' +
    '.qv-slot{position:sticky;top:0;z-index:6;padding:0 0 12px;background:var(--bg,#0b0b0b)}' +
    '.qv-frame{position:relative;width:100%;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#0b1030;container-type:size;color:#fff;box-shadow:0 10px 34px -12px rgba(0,0,0,.7);font-family:"Plus Jakarta Sans",system-ui,sans-serif}' +
    '.qv-frame:fullscreen{border-radius:0;aspect-ratio:auto;width:100vw;height:100vh}' +
    '.qv-scene{position:absolute;inset:0;opacity:0;transition:opacity .9s ease}.qv-scene.on{opacity:1}.qv-scene svg{width:100%;height:100%;display:block}' +
    '.qv-scrim{position:absolute;left:0;right:0;top:0;height:52%;background:linear-gradient(to bottom,rgba(5,6,20,.72),rgba(5,6,20,0));pointer-events:none;z-index:1}' +
    '.qv-text{position:absolute;left:4cqw;right:4cqw;top:5cqh;z-index:2;text-align:center;display:flex;flex-direction:column;align-items:center;gap:1.6cqh}' +
    '.qv-ar{font-family:var(--arabic-font,"Amiri Quran","Scheherazade New","Noto Naskh Arabic",serif);direction:rtl;font-size:clamp(18px,6.2cqw,64px);line-height:1.5;color:#ffd98a;text-shadow:0 2px 14px rgba(0,0,0,.65);transition:opacity .45s}' +
    '.qv-en{font-weight:600;font-size:clamp(11px,2.7cqw,28px);line-height:1.3;color:#fff;text-shadow:0 1px 8px rgba(0,0,0,.8);max-width:88%;transition:opacity .45s}' +
    '.qv-text{transition:opacity .45s}.qv-text.out{opacity:0}' +
    '.qv-all{position:absolute;inset:0;z-index:2;display:none;flex-direction:column;align-items:center;justify-content:center;gap:1.2cqh;background:rgba(5,6,20,.62);padding:3cqh 5cqw}' +
    '.qv-all.on{display:flex}' +
    '.qv-all .l{font-family:var(--arabic-font,"Amiri Quran","Scheherazade New","Noto Naskh Arabic",serif);direction:rtl;text-align:center;font-size:clamp(12px,3.6cqw,40px);line-height:1.5;color:#ffd98a}' +
    '.qv-bar{position:absolute;left:0;right:0;bottom:0;z-index:3;display:flex;align-items:center;gap:6px;padding:0 2.2cqw 1.8cqh;background:linear-gradient(to top,rgba(5,6,20,.75),rgba(5,6,20,0))}' +
    '.qv-segs{position:absolute;left:2.2cqw;right:2.2cqw;bottom:0;display:flex;gap:3px;height:4px}' +
    '.qv-seg{flex:1;background:rgba(255,255,255,.28);border-radius:2px;overflow:hidden}.qv-seg.on{background:#ffd98a}.qv-seg.done{background:rgba(255,255,255,.85)}' +
    '.qv-title{font-size:clamp(10px,2.2cqw,15px);font-weight:700;letter-spacing:.02em;margin-right:auto;opacity:.9}' +
    '.qv-btn{border:0;background:rgba(0,0,0,.38);color:#fff;border-radius:999px;width:clamp(28px,5.4cqw,42px);height:clamp(28px,5.4cqw,42px);font-size:clamp(11px,2.5cqw,17px);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;backdrop-filter:blur(6px)}' +
    '.qv-btn:hover{background:rgba(255,255,255,.22)}.qv-btn:active{transform:scale(.94)}' +
    '.qv-msg{position:absolute;left:3cqw;right:3cqw;bottom:12cqh;text-align:center;font-size:clamp(11px,2.6cqw,16px);font-weight:600;background:rgba(120,20,30,.92);border-radius:10px;padding:6px 10px;z-index:4}' +
    /* motion */
    '.qv-allah{transform-box:fill-box;transform-origin:center;animation:qvAllah 3.4s ease-in-out infinite}@keyframes qvAllah{50%{opacity:.8;transform:scale(1.05)}}' +
    '.qv-star{fill:#fff;opacity:.35;animation:qvTw 3s ease-in-out infinite}@keyframes qvTw{50%{opacity:1}}' +
    '.qv-pulse{animation:qvPulse 3.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes qvPulse{50%{opacity:.6;transform:scale(1.12)}}' +
    '.qv-spin{animation:qvSpin 40s linear infinite}@keyframes qvSpin{to{transform:rotate(360deg)}}' +
    '.qv-sunrise{animation:qvRise 4s ease-out both}@keyframes qvRise{from{transform:translate(320px,420px)}to{transform:translate(320px,300px)}}' +
    '.qv-walk{animation:qvWalk 8s ease-in-out infinite}@keyframes qvWalk{0%{transform:translateX(40px)}85%,100%{transform:translateX(420px)}}' +
    '.walking .qv-legA{animation:qvLegA .8s ease-in-out infinite}.walking .qv-legB{animation:qvLegB .8s ease-in-out infinite}' +
    '@keyframes qvLegA{50%{transform:rotate(26deg)}}@keyframes qvLegB{50%{transform:rotate(-26deg)}}' +
    '.idle .qv-bob{animation:qvBob 3.6s ease-in-out infinite}@keyframes qvBob{50%{transform:translateY(-1.5px)}}' +
    '.qv-flare{animation:qvFlare 7s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes qvFlare{50%{transform:scale(1.15)}}' +
    '.qv-retreat-l{animation:qvRetL 7s ease-in-out infinite}@keyframes qvRetL{0%{opacity:0;transform:translateX(-40px)}35%{opacity:.9;transform:translateX(110px)}100%{opacity:0;transform:translateX(-80px)}}' +
    '.qv-retreat-r{animation:qvRetR 7s ease-in-out infinite}@keyframes qvRetR{0%{opacity:0;transform:translateX(40px)}35%{opacity:.9;transform:translateX(-110px)}100%{opacity:0;transform:translateX(80px)}}' +
    '.qv-orbit{animation:qvOrbit 6s ease-in-out infinite}@keyframes qvOrbit{0%,100%{opacity:.2;transform:translate(0,0)}50%{opacity:.9;transform:translate(30px,-10px)}}' +
    '.qv-drift{animation:qvDrift 9s ease-in-out infinite}@keyframes qvDrift{0%,100%{opacity:.4;transform:translate(0,0)}50%{opacity:.95;transform:translate(40px,-18px)}}' +
    '.qv-dayfade{animation:qvDay 5s ease-out forwards}@keyframes qvDay{from{opacity:.92}to{opacity:0}}' +
    '.qv-curtain{animation:qvCurtain 5s ease-in forwards}@keyframes qvCurtain{from{transform:translateY(-360px)}to{transform:translateY(0)}}' +
    '.qv-lamp{opacity:0;animation:qvLamp 1.2s ease-out forwards}@keyframes qvLamp{to{opacity:1}}' +
    '.qv-fall{transform-box:fill-box;transform-origin:center;animation:qvFall 4.5s ease-in forwards}@keyframes qvFall{to{transform:translateY(140px) rotate(28deg);opacity:0}}' +
    '.qv-flame{transform-box:fill-box;transform-origin:50% 100%;animation:qvFlame 1.1s ease-in-out infinite alternate}@keyframes qvFlame{from{transform:scale(.92,.86)}to{transform:scale(1.06,1.14)}}' +
    '.qv-doorL{animation:qvDoorL 3s ease-out .4s forwards}@keyframes qvDoorL{to{transform:translateX(-70px)}}' +
    '.qv-doorR{animation:qvDoorR 3s ease-out .4s forwards}@keyframes qvDoorR{to{transform:translateX(70px)}}' +
    '.qv-inL{animation:qvInL 9s linear infinite}@keyframes qvInL{from{transform:translateX(-50px)}to{transform:translateX(170px)}}' +
    '.qv-inR{animation:qvInR 9s linear infinite}@keyframes qvInR{from{transform:translateX(50px)}to{transform:translateX(-170px)}}' +
    '.qv-flow{stroke-dasharray:14 22;animation:qvFlow 2.4s linear infinite}@keyframes qvFlow{to{stroke-dashoffset:-72}}' +
    '.qv-rise{animation:qvRiseUp 3s ease-in-out infinite}@keyframes qvRiseUp{0%{opacity:0;transform:translateY(0)}50%{opacity:.8}100%{opacity:0;transform:translateY(-60px)}}' +
    '.qv-wave{animation:qvWave 7s linear infinite}@keyframes qvWave{to{transform:translateX(80px)}}' +
    '.qv-drop{animation:qvDrop 1.1s linear infinite}@keyframes qvDrop{from{transform:translateY(-20px);opacity:0}30%{opacity:1}to{transform:translateY(120px);opacity:0}}' +
    '.qv-grow{transform-box:fill-box;transform-origin:50% 100%;animation:qvGrow 3.5s ease-out both}@keyframes qvGrow{from{transform:scaleY(.1)}to{transform:scaleY(1)}}' +
    '.qv-tilt{transform-origin:320px 190px;animation:qvTilt 4s ease-in-out infinite alternate}@keyframes qvTilt{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}' +
    '.qv-ar.md{font-size:clamp(15px,4.8cqw,50px)}.qv-ar.sm{font-size:clamp(12px,3.5cqw,38px);line-height:1.45}.qv-ar.xs{font-size:clamp(10px,2.5cqw,28px);line-height:1.4}' +
    '.qv-frame.big .qv-scrim{height:70%}.qv-frame.xl .qv-en{display:none}' +
    '.qv-below{display:none;margin-top:10px;max-height:34vh;overflow:auto;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:12px 14px;text-align:center}' +
    '.qv-below .a{font-family:var(--arabic-font,"Amiri Quran","Scheherazade New","Noto Naskh Arabic",serif);direction:rtl;font-size:clamp(18px,4.6vw,30px);line-height:2;color:#ffd98a}' +
    '.qv-below .e{font-size:clamp(12px,3.2vw,15px);line-height:1.5;color:#e9e6f2;margin-top:6px;font-weight:600}' +
'.qv-mv{animation:qvMv var(--dur,6s) var(--ease,linear) var(--delay,0s) var(--iter,1) var(--alt,normal) both}@keyframes qvMv{to{transform:translate(var(--dx,0px),var(--dy,0px))}}' +
    '.qv-fadeto{animation:qvFadeTo var(--dur,4s) ease var(--delay,0s) both}@keyframes qvFadeTo{to{opacity:var(--to,0)}}' +
    '.qv-scl{transform-box:fill-box;transform-origin:var(--o,50% 100%);animation:qvScl var(--dur,3s) ease-out var(--delay,0s) both}@keyframes qvScl{from{transform:scale(var(--s0,1))}to{transform:scale(var(--s1,1))}}' +
    '.qv-flap{transform-box:fill-box;transform-origin:50% 100%;animation:qvFlap .45s ease-in-out infinite alternate}@keyframes qvFlap{from{transform:scaleY(1)}to{transform:scaleY(-.6)}}' +
    '.gallop .qv-legA{animation:qvLegA .3s ease-in-out infinite}.gallop .qv-legB{animation:qvLegB .3s ease-in-out infinite}' +
    '.qv-shake{animation:qvShake .18s linear infinite}@keyframes qvShake{25%{transform:translate(2px,-2px)}75%{transform:translate(-2px,2px)}}' +
    '.qv-rot{transform-origin:var(--ox,0px) var(--oy,0px);animation:qvRot var(--dur,3s) ease-in-out var(--delay,0s) both}@keyframes qvRot{from{transform:rotate(var(--a0,0deg))}to{transform:rotate(var(--a1,0deg))}}' +
    '@keyframes qvRip{from{transform:scale(.3);opacity:.9}to{transform:scale(3.4);opacity:0}}' +
    '.qv-paused .qv-scene *{animation-play-state:paused!important}' +
    '@media (prefers-reduced-motion:reduce){.qv-frame *{animation:none!important}}';

  var styleEl = null;
  function ensureStyle() {
    if (styleEl) return;
    styleEl = document.createElement('style');
    styleEl.id = 'qv-style';
    styleEl.textContent = CSS;
    document.head.appendChild(styleEl);
  }

  /* Only Alafasy may ever be heard: if anything else in the app starts playing, the visual pauses. */
  var current = null;
  document.addEventListener('play', function (e) {
    if (current && e.target && !e.target.__qv) current.pauseForOther();
  }, true);

  /* ---------------- player ---------------- */
  /* mount(host, surahNumber, startAyah, onClose) -> { destroy() } ; host is an empty element inside the page */
  function mountReady(host, surahNumber, startAyah, onClose) {
    var S = REG[surahNumber];
    if (!S || !host) return { destroy: function () {} };
    if (current) current.destroy();
    ensureStyle();

    var ay = (S.noBism ? [] : [BISM]).concat(S.ayahs);   /* with the Bismillah: index 0 = Bismillah, index n = ayah n (Al-Fatihah and At-Tawbah have none) */
    host.classList.add('qv-slot');
    /* stay pinned flush with the top edge of the scrolling reader (its padding would otherwise leave a gap) */
    host.style.top = '-' + ((parseFloat(getComputedStyle(host.parentElement).paddingTop) || 0)) + 'px';
    host.innerHTML =
      '<div class="qv-frame" tabindex="-1">' +
        ay.map(function () { return '<div class="qv-scene"></div>'; }).join('') +
        '<div class="qv-scrim"></div>' +
        '<div class="qv-text"><div class="qv-ar" lang="ar" dir="rtl"></div><div class="qv-en"></div></div>' +
        '<div class="qv-all">' + ay.map(function (a) { return '<div class="l" lang="ar" dir="rtl">' + a.ar + '</div>'; }).join('') + '</div>' +
        '<div class="qv-bar"><span class="qv-title">Surah ' + S.nameEn + '</span>' +
          '<button class="qv-btn" data-a="toggle" aria-label="Pause">❚❚</button>' +
          '<button class="qv-btn" data-a="restart" aria-label="Start again">↺</button>' +
          '<button class="qv-btn" data-a="full" aria-label="Full screen">⛶</button>' +
          '<button class="qv-btn" data-a="close" aria-label="Close the visual">✕</button></div>' +
        '<div class="qv-segs">' + ay.map(function () { return '<span class="qv-seg"></span>'; }).join('') + '</div>' +
      '</div><div class="qv-below"><div class="a" lang="ar" dir="rtl"></div><div class="e"></div></div>';

    /* scenes are drawn when their ayah begins (so one-shot animations such as a sunrise start then),
       and cleared again once they have faded out */
    var makers = ay.map(function (a) { return function () { return a.n === 0 ? sceneBismillah() : (S.scenes && S.scenes[a.n] ? S.scenes[a.n]() : (S.themes ? themeScene(S.themes[a.n - 1], a.n, a.en) : '')); }; });
    var frame = host.querySelector('.qv-frame');
    var scenes = host.querySelectorAll('.qv-scene');
    var segs = host.querySelectorAll('.qv-seg');
    var arEl = host.querySelector('.qv-ar'), enEl = host.querySelector('.qv-en'), textEl = host.querySelector('.qv-text');
    var allEl = host.querySelector('.qv-all');
    var belowEl = host.querySelector('.qv-below'), belowAr = belowEl.querySelector('.a'), belowEn = belowEl.querySelector('.e');
    var toggleBtn = host.querySelector('[data-a="toggle"]');
    var cur = -1, cache = {}, audio = null, userPaused = false, finished = false, msgEl = null, destroyed = false, swapTimer = null;

    function getAudio(i) {
      if (!cache[i]) { var a = new Audio(AUDIO(ay[i].g)); a.preload = 'auto'; a.__qv = true; cache[i] = a; }
      return cache[i];
    }
    function error(t) {
      if (!msgEl) { msgEl = document.createElement('div'); msgEl.className = 'qv-msg'; frame.appendChild(msgEl); }
      msgEl.textContent = t;
    }
    function clearError() { if (msgEl) { msgEl.remove(); msgEl = null; } }
    function syncToggle() {
      frame.classList.toggle('qv-paused', userPaused || finished);
      toggleBtn.textContent = finished ? '▶' : (userPaused ? '▶' : '❚❚');
      toggleBtn.setAttribute('aria-label', finished ? 'Play again' : (userPaused ? 'Play' : 'Pause'));
    }
    function show(i) {
      allEl.classList.remove('on');
      if (scenes[i].getAttribute('data-live') !== '1' || cur === i) { scenes[i].innerHTML = makers[i](); scenes[i].setAttribute('data-live', '1'); }
      (function (keep) {
        setTimeout(function () {
          for (var q = 0; q < scenes.length; q++) if (q !== cur && !destroyed) { scenes[q].innerHTML = ''; scenes[q].setAttribute('data-live', '0'); }
        }, 1200);
      })(i);
      cur = i;
      for (var k = 0; k < ay.length; k++) {
        scenes[k].classList.toggle('on', k === i);
        segs[k].className = 'qv-seg' + (k === i ? ' on' : (k < i ? ' done' : ''));
      }
      /* the new ayah fades in only AFTER the previous recording has ended (this is called from `ended`) */
      textEl.classList.add('out');
      clearTimeout(swapTimer);
      swapTimer = setTimeout(function () { renderText(i); textEl.classList.remove('out'); }, 220);
    }
    /* Short ayat sit over the scene. Long ayat (over ~180 letters) go in a panel BELOW the scene so the animation stays fully visible;
       in full-screen they overlay, in a smaller size. Every word of every ayah is always shown. */
    function renderText(i) {
      var L = ay[i].ar.length, fs = frame.classList.contains('fs'), below = L > 180 && !fs;
      arEl.className = 'qv-ar ' + (L > 420 ? 'xs' : L > 210 ? 'sm' : L > 100 ? 'md' : '');
      frame.classList.toggle('big', L > 100 && !below); frame.classList.toggle('xl', L > 420);
      if (below) {
        textEl.style.visibility = 'hidden'; arEl.innerHTML = ''; enEl.textContent = '';
        belowAr.innerHTML = ay[i].ar; belowEn.textContent = ay[i].en; belowEl.style.display = 'block'; belowEl.scrollTop = 0;
      } else {
        textEl.style.visibility = ''; belowEl.style.display = 'none';
        arEl.innerHTML = ay[i].ar; enEl.textContent = ay[i].en;
      }
    }
    function onFs() { frame.classList.toggle('fs', document.fullscreenElement === frame); if (cur >= 0 && !finished) renderText(cur); }
    document.addEventListener('fullscreenchange', onFs);
    function playIdx(i) {
      if (destroyed) return;
      clearError(); finished = false;
      if (audio) { audio.onended = null; audio.onerror = null; audio.pause(); }
      show(i);
      audio = getAudio(i);
      try { audio.currentTime = 0; } catch (e) {}
      audio.onended = function () { if (i < ay.length - 1) playIdx(i + 1); else finish(); };
      audio.onerror = function () { error('Could not load the recitation. Check your connection, then tap ↺'); };
      if (i + 1 < ay.length) getAudio(i + 1).load();      /* next recording is ready before it is needed */
      if (!userPaused) {
        var p = audio.play();
        if (p && p.catch) p.catch(function () { userPaused = true; syncToggle(); });
      }
      syncToggle();
    }
    function finish() {
      finished = true;
      for (var k = 0; k < ay.length; k++) segs[k].className = 'qv-seg done';
      belowEl.style.display = 'none';
      if (ay.length <= 13) { allEl.classList.add('on'); textEl.classList.add('out'); }   /* short surahs: the whole surah once complete; long ones rest on the last ayah */
      syncToggle();
    }
    function toggle() {
      if (finished) { userPaused = false; playIdx(0); return; }
      userPaused = !userPaused; syncToggle();
      if (!audio) return;
      if (userPaused) audio.pause(); else { var p = audio.play(); if (p && p.catch) p.catch(function () {}); }
    }
    function restart() { userPaused = false; playIdx(0); }
    function full() {
      var d = document;
      if (d.fullscreenElement) { d.exitFullscreen(); return; }
      var f = frame.requestFullscreen || frame.webkitRequestFullscreen;
      if (f) f.call(frame);
    }
    function destroy() {
      if (destroyed) return; destroyed = true;
      clearTimeout(swapTimer);
      if (audio) { audio.onended = null; audio.onerror = null; audio.pause(); }
      Object.keys(cache).forEach(function (k) { cache[k].onended = null; cache[k].onerror = null; cache[k].src = ''; });
      if (document.fullscreenElement === frame) document.exitFullscreen();
      host.removeEventListener('click', onClick); document.removeEventListener('fullscreenchange', onFs);
      host.classList.remove('qv-slot'); host.style.top = ''; host.innerHTML = '';
      if (current === handle) current = null;
    }
    function onClick(e) {
      var b = e.target.closest('[data-a]'); if (!b) return;
      var a = b.getAttribute('data-a');
      if (a === 'toggle') toggle(); else if (a === 'restart') restart(); else if (a === 'full') full();
      else if (a === 'close') { destroy(); if (onClose) onClose(); }
    }
    host.addEventListener('click', onClick);

    var handle = { destroy: destroy, pauseForOther: function () { if (!userPaused && !finished) { userPaused = true; if (audio) audio.pause(); syncToggle(); } } };
    current = handle;
    /* from the Visual button on ayah N: start at ayah N (no Bismillah); otherwise begin with the Bismillah */
    playIdx(startAyah > 1 ? Math.min(S.noBism ? startAyah - 1 : startAyah, ay.length - 1) : 0);
    return handle;
  }

  /* public: loads the surah's own file on first use, then plays */
  function mount(host, surahNumber, startAyah, onClose) {
    if (!host) return { destroy: function () {} };
    if (REG[surahNumber]) return mountReady(host, surahNumber, startAyah, onClose);
    var dead = false, real = null;
    host.classList.add('qv-slot');
    loadSurah(surahNumber, function (ok) {
      if (dead) return;
      if (!ok) { ensureStyle(); host.innerHTML = '<div class="qv-frame"><div class="qv-msg" style="bottom:40%">Could not load this Visual. Check your connection and try again.</div></div>'; return; }
      real = mountReady(host, surahNumber, startAyah, onClose);
    });
    return { destroy: function () { dead = true; if (real) real.destroy(); else { host.classList.remove('qv-slot'); host.innerHTML = ''; } }, pauseForOther: function () {} };
  }

  /* drawing kit shared by the surah files */
  var kit = {
    allah: allah, rot: rot, mv: mv, fadeRect: fadeRect, scl: scl, at: at, sunDisc: sunDisc, moonDisc: moonDisc, cloud: cloud, bird: bird, flock: flock, camel: camel, horse: horse, elephant: elephant, ship: ship, nameplates: nameplates, detectNames: detectNames, flameShape: flameShape, tree: tree, elephant: elephant, G: G, THEMES: THEMES, stars: stars, person: person, wisp: wisp, lantern: lantern, skyline: skyline, DEFS: DEFS,
    NIGHT: '<rect width="640" height="360" fill="url(#qvNight)"/>',
    DAWN: '<rect width="640" height="360" fill="url(#qvDawn)"/>',
    svg: function (inner) { return '<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice">' + DEFS + inner + '</svg>'; }
  };

  window.QMVisual = { mount: mount, register: register, kit: kit, supports: function (n) { return AVAILABLE.indexOf(n) >= 0; } };
})();
