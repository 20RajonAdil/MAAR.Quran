/* ============================================================
   QURAN MAAR — Visual (animated recitation view)
   Currently: Surah An-Nas (114) only. More surahs are added by
   adding an entry to SURAHS (text + scenes).

   RULES THIS FILE FOLLOWS
   - Audio: ONLY Mishary Rashid Al-Afasy's recitation. No music, no
     nasheed, no sound effects, nothing else ever plays.
   - Timing: each ayah is its own recording (ar.alafasy). The next ayah
     is shown only when the previous recording has fully ended, so the
     picture can never move on in the middle of a sentence. There is no
     guessed word-by-word timing.
   - Text: Arabic is the exact Uthmani Hafs text (checked against the
     source), shown in full, every ayah.
   - No Prophets, Companions or righteous people are shown. Scenes are
     symbolic (light, lantern, scroll, horizon) plus faceless stick figures
     for ordinary people.
   ============================================================ */
(function () {
  'use strict';

  var AUDIO = function (g) { return 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/' + g + '.mp3'; };

  var SURAHS = {
    114: {
      nameEn: 'An-Nas',
      nameAr: 'سُورَةُ ٱلنَّاسِ',
      ayahs: [
              {
                      "n": 1,
                      "g": 6231,
                      "ar": "قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ",
                      "en": "Say, \"I seek refuge in the Lord of mankind"
              },
              {
                      "n": 2,
                      "g": 6232,
                      "ar": "مَلِكِ ٱلنَّاسِ",
                      "en": "The Sovereign of mankind"
              },
              {
                      "n": 3,
                      "g": 6233,
                      "ar": "إِلَٰهِ ٱلنَّاسِ",
                      "en": "The God of mankind"
              },
              {
                      "n": 4,
                      "g": 6234,
                      "ar": "مِن شَرِّ ٱلۡوَسۡوَاسِ ٱلۡخَنَّاسِ",
                      "en": "From the evil of the retreating whisperer"
              },
              {
                      "n": 5,
                      "g": 6235,
                      "ar": "ٱلَّذِي يُوَسۡوِسُ فِي صُدُورِ ٱلنَّاسِ",
                      "en": "Who whispers [evil] into the breasts of mankind"
              },
              {
                      "n": 6,
                      "g": 6236,
                      "ar": "مِنَ ٱلۡجِنَّةِ وَٱلنَّاسِ",
                      "en": "From among the jinn and mankind"
              }
      ]
    }
  };

  /* ---------------- scenes (SVG, viewBox 360 x 300) ---------------- */
  function stars(n, seed) {
    var s = '', r = seed;
    for (var i = 0; i < n; i++) {
      r = (r * 9301 + 49297) % 233280; var x = (r / 233280) * 360;
      r = (r * 9301 + 49297) % 233280; var y = (r / 233280) * 170;
      r = (r * 9301 + 49297) % 233280; var d = (r / 233280) * 3;
      s += '<circle class="qv-star" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="1.3" style="animation-delay:' + d.toFixed(2) + 's"/>';
    }
    return s;
  }
  /* faceless stick figure; feet at (x,y); h = height */
  function person(x, y, h, cls, extra) {
    var head = h * 0.14, body = h * 0.38, leg = h * 0.4;
    var neck = y - leg - body, hy = neck - head - 2;
    return '<g class="qv-person ' + (cls || '') + '" transform="translate(' + x + ' ' + y + ')">' +
      '<g class="qv-bob">' +
      '<circle cx="0" cy="' + (hy - y) + '" r="' + head + '" fill="#e9e6f2"/>' +
      '<line x1="0" y1="' + (neck - y) + '" x2="0" y2="' + (-leg) + '" stroke="#e9e6f2" stroke-width="' + (h * 0.07) + '" stroke-linecap="round"/>' +
      '<line class="qv-arm" x1="0" y1="' + (neck - y + body * 0.2) + '" x2="' + (h * 0.16) + '" y2="' + (-leg - body * 0.1) + '" stroke="#e9e6f2" stroke-width="' + (h * 0.06) + '" stroke-linecap="round"/>' +
      '<line class="qv-arm2" x1="0" y1="' + (neck - y + body * 0.2) + '" x2="' + (-h * 0.16) + '" y2="' + (-leg - body * 0.1) + '" stroke="#e9e6f2" stroke-width="' + (h * 0.06) + '" stroke-linecap="round"/>' +
      '<line class="qv-legA" style="transform-origin:0px ' + (-leg) + 'px" x1="0" y1="' + (-leg) + '" x2="' + (h * 0.1) + '" y2="0" stroke="#e9e6f2" stroke-width="' + (h * 0.07) + '" stroke-linecap="round"/>' +
      '<line class="qv-legB" style="transform-origin:0px ' + (-leg) + 'px" x1="0" y1="' + (-leg) + '" x2="' + (-h * 0.1) + '" y2="0" stroke="#e9e6f2" stroke-width="' + (h * 0.07) + '" stroke-linecap="round"/>' +
      (extra || '') + '</g></g>';
  }
  function wisp(x, y, s, cls, delay) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="qv-wisp ' + cls + '" style="animation-delay:' + delay + 's">' +
      '<path d="M0 0 C 14 -14, 30 6, 44 -8 S 70 -2, 78 -16" fill="none" stroke="#3a2f55" stroke-width="9" stroke-linecap="round" opacity=".85" filter="url(#qvBlur)"/></g></g>';
  }
  var DEFS = '<defs>' +
    '<filter id="qvBlur" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="3"/></filter>' +
    '<radialGradient id="qvGlow"><stop offset="0" stop-color="#ffd98a" stop-opacity=".95"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="qvNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1233"/><stop offset="1" stop-color="#2b2f63"/></linearGradient>' +
    '<linearGradient id="qvDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27346b"/><stop offset=".6" stop-color="#b86b6b"/><stop offset="1" stop-color="#f0a860"/></linearGradient>' +
    '<linearGradient id="qvBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7a8" stop-opacity=".75"/><stop offset="1" stop-color="#ffe7a8" stop-opacity="0"/></linearGradient>' +
    '</defs>';
  function lantern(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<circle class="qv-pulse" r="46" fill="url(#qvGlow)"/>' +
      '<rect x="-9" y="-14" width="18" height="26" rx="4" fill="#7a4a1d" stroke="#e8b04a" stroke-width="2"/>' +
      '<rect x="-5" y="-9" width="10" height="16" rx="3" fill="#ffd98a"/>' +
      '<path d="M-6 -14 L0 -22 L6 -14" fill="none" stroke="#e8b04a" stroke-width="2"/></g>';
  }
  function houses(y, op) {
    var s = '', xs = [10, 62, 118, 176, 240, 296];
    for (var i = 0; i < xs.length; i++) {
      var h = 26 + (i * 11) % 22;
      s += '<rect x="' + xs[i] + '" y="' + (y - h) + '" width="' + (34 + (i % 3) * 8) + '" height="' + h + '" fill="#241f3f" opacity="' + op + '"/>';
    }
    return s;
  }

  var SCENES = {
    /* 1 — seeking refuge: a person walks toward a lit doorway */
    1: function () {
      return '<svg viewBox="0 0 360 300" preserveAspectRatio="xMidYMid slice">' + DEFS +
        '<rect width="360" height="300" fill="url(#qvNight)"/>' + stars(28, 11) +
        '<rect y="236" width="360" height="64" fill="#15152e"/>' +
        '<rect x="232" y="96" width="128" height="204" fill="#2a2850"/>' +
        '<rect x="262" y="150" width="46" height="86" rx="3" fill="#ffcf7a"/>' +
        '<path d="M262 236 L200 300 L370 300 L308 236 Z" fill="url(#qvBeam)"/>' +
        lantern(250, 134, .8) +
        '<g class="qv-walk">' + person(0, 236, 70, 'walking') + '</g></svg>';
    },
    /* 2 — The Sovereign: a sun rises over the whole town */
    2: function () {
      var rays = '';
      for (var i = 0; i < 12; i++) rays += '<line x1="0" y1="-70" x2="0" y2="-110" stroke="#ffe0a0" stroke-width="3" stroke-linecap="round" transform="rotate(' + (i * 30) + ')"/>';
      return '<svg viewBox="0 0 360 300" preserveAspectRatio="xMidYMid slice">' + DEFS +
        '<rect width="360" height="300" fill="url(#qvDawn)"/>' + stars(10, 5) +
        '<g class="qv-sunrise" transform="translate(180 250)"><g class="qv-spin">' + rays + '</g><circle r="56" fill="#ffd27a"/></g>' +
        '<rect y="240" width="360" height="60" fill="#1b1836"/>' + houses(246, 1) + '</svg>';
    },
    /* 3 — The God of mankind: a glowing scroll, light falling on the gathered people */
    3: function () {
      var crowd = '';
      for (var i = 0; i < 8; i++) crowd += person(40 + i * 40, 268, 44, 'idle');
      return '<svg viewBox="0 0 360 300" preserveAspectRatio="xMidYMid slice">' + DEFS +
        '<rect width="360" height="300" fill="url(#qvNight)"/>' + stars(34, 23) +
        '<path d="M150 80 L210 80 L330 280 L30 280 Z" fill="url(#qvBeam)" class="qv-pulse"/>' +
        '<g transform="translate(180 62)"><circle class="qv-pulse" r="64" fill="url(#qvGlow)"/>' +
        '<rect x="-34" y="-22" width="68" height="44" rx="3" fill="#f3e2b8"/>' +
        '<ellipse cx="-34" cy="0" rx="7" ry="22" fill="#d9bf84"/><ellipse cx="34" cy="0" rx="7" ry="22" fill="#d9bf84"/>' +
        '<g stroke="#a98a4c" stroke-width="2" stroke-linecap="round"><line x1="-22" y1="-9" x2="22" y2="-9"/><line x1="-22" y1="0" x2="22" y2="0"/><line x1="-22" y1="9" x2="8" y2="9"/></g></g>' +
        '<rect y="268" width="360" height="32" fill="#15152e"/>' + crowd + '</svg>';
    },
    /* 4 — the retreating whisperer: shadows creep in, the light grows, they retreat */
    4: function () {
      return '<svg viewBox="0 0 360 300" preserveAspectRatio="xMidYMid slice">' + DEFS +
        '<rect width="360" height="300" fill="#0b0a1c"/>' + stars(18, 41) +
        '<rect y="250" width="360" height="50" fill="#120f26"/>' +
        '<g class="qv-flare">' + lantern(180, 190, 2.1) + '</g>' +
        wisp(20, 120, 1, 'qv-retreat-l', 0) + wisp(30, 210, 1.1, 'qv-retreat-l', 1.2) +
        wisp(262, 150, 1, 'qv-retreat-r', .6) + wisp(250, 236, 1.1, 'qv-retreat-r', 1.8) + '</svg>';
    },
    /* 5 — whispers in the breasts: a person's chest holds a steady light */
    5: function () {
      return '<svg viewBox="0 0 360 300" preserveAspectRatio="xMidYMid slice">' + DEFS +
        '<rect width="360" height="300" fill="url(#qvNight)"/>' + stars(22, 77) +
        '<rect y="270" width="360" height="30" fill="#15152e"/>' +
        person(180, 270, 160, 'idle') +
        '<circle class="qv-pulse" cx="180" cy="160" r="30" fill="url(#qvGlow)"/><circle cx="180" cy="160" r="7" fill="#ffe3a0"/>' +
        wisp(70, 80, .9, 'qv-orbit', 0) + wisp(240, 64, .9, 'qv-orbit', 1.4) + wisp(60, 190, .8, 'qv-orbit', .7) + wisp(250, 180, .8, 'qv-orbit', 2.1) + '</svg>';
    },
    /* 6 — from among the jinn and mankind: unseen shadows and people, one light between */
    6: function () {
      return '<svg viewBox="0 0 360 300" preserveAspectRatio="xMidYMid slice">' + DEFS +
        '<rect width="360" height="300" fill="url(#qvNight)"/>' + stars(26, 99) +
        '<rect y="260" width="360" height="40" fill="#15152e"/>' +
        wisp(10, 150, 1.2, 'qv-drift', 0) + wisp(14, 210, 1, 'qv-drift', 1) + wisp(30, 100, .9, 'qv-drift', 2) +
        lantern(180, 215, 1.6) +
        person(250, 260, 90, 'idle') + person(292, 260, 80, 'idle') + person(330, 260, 88, 'idle') + '</svg>';
    }
  };

  /* ---------------- styles ---------------- */
  var CSS = '' +
    '.qv-root{position:fixed;inset:0;z-index:99999;background:#000;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .35s;font-family:"Plus Jakarta Sans",system-ui,sans-serif}' +
    '.qv-root.in{opacity:1}' +
    '.qv-stage{position:relative;height:min(100vh,calc(100vw*16/9));aspect-ratio:9/16;max-width:100vw;overflow:hidden;background:#d8c39a;container-type:size}' +
    '.qv-scenes{z-index:1;position:absolute;left:0;right:0;top:0;height:46%;overflow:hidden}' +
    '.qv-scene{position:absolute;inset:0;opacity:0;transition:opacity .9s ease}' +
    '.qv-scene.on{opacity:1}.qv-scene svg{width:100%;height:100%;display:block}' +
    '.qv-paper{z-index:2;position:absolute;left:0;right:0;bottom:0;top:46%;background:' +
      'radial-gradient(120% 80% at 50% 0%,rgba(255,255,255,.35),transparent 60%),' +
      'repeating-radial-gradient(circle at 20% 30%,rgba(120,90,40,.05) 0 2px,transparent 2px 9px),#d9c398;' +
      'box-shadow:0 -14px 30px rgba(0,0,0,.45);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2cqh;padding:2cqh 6cqw 3cqh}' +
    '.qv-ayat{display:flex;flex-direction:column;align-items:center;gap:1.4cqh;width:100%}' +
    '.qv-ar{font-family:"Amiri Quran","Scheherazade New",serif;direction:rtl;text-align:center;font-size:clamp(16px,5.8cqw,32px);line-height:1.55;color:#5a4624;opacity:.22;transition:opacity .6s,color .6s,transform .6s;transform:scale(.96)}' +
    '.qv-ar.on{opacity:1;color:#1d1408;transform:scale(1.05)}' +
    '.qv-ar.done{opacity:.55}' +
    '.qv-en{min-height:8cqh;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:700;font-size:clamp(14px,4.6cqw,24px);line-height:1.3;color:#1d1408;letter-spacing:-.01em;transition:opacity .5s}' +
    '.qv-top{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;justify-content:space-between;padding:12px 14px;z-index:3;color:#fff}' +
    '.qv-title{font-size:13px;font-weight:600;letter-spacing:.02em;text-shadow:0 1px 6px rgba(0,0,0,.6)}' +
    '.qv-btn{border:1px solid rgba(255,255,255,.35);background:rgba(0,0,0,.35);color:#fff;border-radius:999px;min-width:38px;height:38px;padding:0 12px;font-weight:600;font-size:13px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;backdrop-filter:blur(6px)}' +
    '.qv-btn:active{transform:scale(.95)}' +
    '.qv-dots{position:absolute;left:0;right:0;top:56px;display:flex;gap:6px;justify-content:center;z-index:3}' +
    '.qv-dot{width:30px;height:4px;border-radius:3px;background:rgba(255,255,255,.3);overflow:hidden}.qv-dot.on{background:#ffd98a}.qv-dot.done{background:rgba(255,255,255,.8)}' +
    '.qv-ctrl{position:absolute;right:60px;top:12px;display:flex;gap:8px;z-index:3}' +
    '.qv-ctrl .qv-btn{background:rgba(0,0,0,.35)}' +
    '.qv-msg{position:absolute;left:12px;right:12px;bottom:62px;text-align:center;font-size:13px;font-weight:600;color:#fff;background:rgba(120,20,30,.92);border-radius:12px;padding:8px 10px;z-index:4}' +
    /* motion */
    '.qv-star{fill:#fff;opacity:.35;animation:qvTw 3s ease-in-out infinite}' +
    '@keyframes qvTw{50%{opacity:1}}' +
    '.qv-pulse{animation:qvPulse 3.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}' +
    '@keyframes qvPulse{50%{opacity:.6;transform:scale(1.12)}}' +
    '.qv-spin{animation:qvSpin 40s linear infinite}@keyframes qvSpin{to{transform:rotate(360deg)}}' +
    '.qv-sunrise{animation:qvRise 4s ease-out both}@keyframes qvRise{from{transform:translate(180px,320px)}to{transform:translate(180px,236px)}}' +
    '.qv-walk{animation:qvWalk 8s ease-in-out infinite}@keyframes qvWalk{0%{transform:translateX(20px)}85%,100%{transform:translateX(255px)}}' +
    '.walking .qv-legA{animation:qvLegA .8s ease-in-out infinite}.walking .qv-legB{animation:qvLegB .8s ease-in-out infinite}' +
        '@keyframes qvLegA{50%{transform:rotate(26deg)}}@keyframes qvLegB{50%{transform:rotate(-26deg)}}' +
    '.idle .qv-bob{animation:qvBob 3.6s ease-in-out infinite}@keyframes qvBob{50%{transform:translateY(-1.5px)}}' +
    '.qv-flare{animation:qvFlare 7s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes qvFlare{50%{transform:scale(1.18)}}' +
    '.qv-retreat-l{animation:qvRetL 7s ease-in-out infinite}@keyframes qvRetL{0%{opacity:0;transform:translateX(-30px)}35%{opacity:.9;transform:translateX(70px)}100%{opacity:0;transform:translateX(-60px)}}' +
    '.qv-retreat-r{animation:qvRetR 7s ease-in-out infinite}@keyframes qvRetR{0%{opacity:0;transform:translateX(30px)}35%{opacity:.9;transform:translateX(-70px)}100%{opacity:0;transform:translateX(60px)}}' +
    '.qv-orbit{animation:qvOrbit 6s ease-in-out infinite}@keyframes qvOrbit{0%,100%{opacity:.2;transform:translate(0,0)}50%{opacity:.9;transform:translate(22px,-8px)}}' +
    '.qv-drift{animation:qvDrift 9s ease-in-out infinite}@keyframes qvDrift{0%,100%{opacity:.4;transform:translate(0,0)}50%{opacity:.95;transform:translate(26px,-14px)}}' +
    '.qv-paused *{animation-play-state:paused!important}' +
    '@media (prefers-reduced-motion:reduce){.qv-stage *{animation:none!important}}';

  /* ---------------- player ---------------- */
  var active = null;

  function open(surahNumber, startAyah) {
    var S = SURAHS[surahNumber];
    if (!S) return false;
    if (active) active.close();

    var styleEl = document.createElement('style');
    styleEl.textContent = CSS;
    document.head.appendChild(styleEl);

    var root = document.createElement('div');
    root.className = 'qv-root';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-label', 'Visual: Surah ' + S.nameEn);
    var prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    var ay = S.ayahs;
    root.innerHTML =
      '<div class="qv-stage">' +
        '<div class="qv-top"><span class="qv-title">Surah ' + S.nameEn + '</span><button class="qv-btn" data-a="close" aria-label="Close">✕</button></div>' +
        '<div class="qv-dots">' + ay.map(function () { return '<span class="qv-dot"></span>'; }).join('') + '</div>' +
        '<div class="qv-scenes">' + ay.map(function (a) { return '<div class="qv-scene">' + (SCENES[a.n] ? SCENES[a.n]() : '') + '</div>'; }).join('') + '</div>' +
        '<div class="qv-paper"><div class="qv-ayat">' +
          ay.map(function (a) { return '<div class="qv-ar" lang="ar" dir="rtl">' + a.ar + '</div>'; }).join('') +
        '</div><div class="qv-en"></div></div>' +
        '<div class="qv-ctrl"><button class="qv-btn" data-a="restart" aria-label="Start again">↺</button><button class="qv-btn" data-a="toggle" aria-label="Pause">❚❚</button></div>' +
      '</div>';
    document.body.appendChild(root);
    requestAnimationFrame(function () { root.classList.add('in'); });

    var stage = root.querySelector('.qv-stage');
    var scenes = root.querySelectorAll('.qv-scene');
    var ars = root.querySelectorAll('.qv-ar');
    var dots = root.querySelectorAll('.qv-dot');
    var enEl = root.querySelector('.qv-en');
    var toggleBtn = root.querySelector('[data-a="toggle"]');
    var cur = -1, audio = null, cache = {}, finished = false, userPaused = false, msgEl = null;

    function getAudio(i) {
      if (!cache[i]) { var a = new Audio(AUDIO(ay[i].g)); a.preload = 'auto'; cache[i] = a; }
      return cache[i];
    }
    function error(text) {
      if (!msgEl) { msgEl = document.createElement('div'); msgEl.className = 'qv-msg'; stage.appendChild(msgEl); }
      msgEl.textContent = text;
    }
    function clearError() { if (msgEl) { msgEl.remove(); msgEl = null; } }
    function show(i) {
      cur = i;
      for (var k = 0; k < ay.length; k++) {
        scenes[k].classList.toggle('on', k === i);
        ars[k].classList.toggle('on', k === i);
        ars[k].classList.toggle('done', k < i);
        dots[k].className = 'qv-dot' + (k === i ? ' on' : (k < i ? ' done' : ''));
      }
      enEl.textContent = ay[i].en;
    }
    function playIdx(i) {
      clearError();
      finished = false;
      if (audio) { audio.onended = null; audio.onerror = null; audio.pause(); }
      show(i);
      audio = getAudio(i);
      try { audio.currentTime = 0; } catch (e) {}
      audio.onended = function () {
        if (i < ay.length - 1) playIdx(i + 1); else finish();
      };
      audio.onerror = function () { error('Could not load the recitation. Check your connection, then tap ↺'); };
      if (i + 1 < ay.length) getAudio(i + 1).load();   /* get the next recording ready so there is no gap */
      if (!userPaused) {
        var p = audio.play();
        if (p && p.catch) p.catch(function () { userPaused = true; syncToggle(); });
      }
    }
    function finish() {
      finished = true;
      for (var k = 0; k < ay.length; k++) { ars[k].classList.remove('on'); ars[k].classList.add('done'); scenes[k].classList.toggle('on', k === ay.length - 1); dots[k].className = 'qv-dot done'; }
      enEl.textContent = '';
      stage.classList.add('qv-paused');
      toggleBtn.textContent = '▶'; toggleBtn.setAttribute('aria-label', 'Play again');
    }
    function syncToggle() {
      stage.classList.toggle('qv-paused', userPaused);
      toggleBtn.textContent = userPaused ? '▶' : '❚❚';
      toggleBtn.setAttribute('aria-label', userPaused ? 'Play' : 'Pause');
    }
    function toggle() {
      if (finished) { userPaused = false; syncToggle(); playIdx(0); return; }
      userPaused = !userPaused; syncToggle();
      if (!audio) return;
      if (userPaused) audio.pause(); else { var p = audio.play(); if (p && p.catch) p.catch(function () {}); }
    }
    function restart() { userPaused = false; syncToggle(); playIdx(0); }
    function close() {
      if (audio) { audio.onended = null; audio.onerror = null; audio.pause(); }
      Object.keys(cache).forEach(function (k) { cache[k].onended = null; cache[k].src = ''; });
      document.removeEventListener('keydown', onKey);
      root.classList.remove('in');
      document.body.style.overflow = prevOverflow;
      setTimeout(function () { root.remove(); styleEl.remove(); }, 350);
      if (active && active.root === root) active = null;
    }
    function onKey(e) { if (e.key === 'Escape') close(); else if (e.key === ' ') { e.preventDefault(); toggle(); } }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]'); if (!b) return;
      var a = b.getAttribute('data-a');
      if (a === 'close') close(); else if (a === 'toggle') toggle(); else if (a === 'restart') restart();
    });
    document.addEventListener('keydown', onKey);

    active = { root: root, close: close };
    var s = Math.min(Math.max((startAyah || 1) - 1, 0), ay.length - 1);
    playIdx(s);
    return true;
  }

  window.QMVisual = { open: open, supports: function (n) { return !!SURAHS[n]; } };
})();
