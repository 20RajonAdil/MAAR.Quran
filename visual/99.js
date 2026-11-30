/* Surah 99 — Az-Zalzalah (hand-authored story; independent of every other surah) */
(function () {
  var K = window.QMVisual.kit, stars = K.stars, person = K.person, wisp = K.wisp, lantern = K.lantern, skyline = K.skyline, DEFS = K.DEFS, NIGHT = K.NIGHT, DAWN = K.DAWN, svg = K.svg, allah = K.allah, rot = K.rot,
      mv = K.mv, fadeRect = K.fadeRect, scl = K.scl, at = K.at, sunDisc = K.sunDisc, moonDisc = K.moonDisc, cloud = K.cloud, bird = K.bird, flock = K.flock, camel = K.camel, horse = K.horse, elephant = K.elephant, ship = K.ship,
      nameplates = K.nameplates, flameShape = K.flameShape, tree = K.tree, G = K.G, T = K.THEMES;
  var AYAHS = [
    {
      "n": 1,
      "g": 6139,
      "ar": "إِذَا زُلۡزِلَتِ ٱلۡأَرۡضُ زِلۡزَالَهَا",
      "en": "When the earth is shaken with its [final] earthquake"
    },
    {
      "n": 2,
      "g": 6140,
      "ar": "وَأَخۡرَجَتِ ٱلۡأَرۡضُ أَثۡقَالَهَا",
      "en": "And the earth discharges its burdens"
    },
    {
      "n": 3,
      "g": 6141,
      "ar": "وَقَالَ ٱلۡإِنسَٰنُ مَا لَهَا",
      "en": "And man says, \"What is [wrong] with it"
    },
    {
      "n": 4,
      "g": 6142,
      "ar": "يَوۡمَئِذࣲ تُحَدِّثُ أَخۡبَارَهَا",
      "en": "That Day, it will report its news"
    },
    {
      "n": 5,
      "g": 6143,
      "ar": "بِأَنَّ رَبَّكَ أَوۡحَىٰ لَهَا",
      "en": "Because your Lord has commanded it"
    },
    {
      "n": 6,
      "g": 6144,
      "ar": "يَوۡمَئِذࣲ يَصۡدُرُ ٱلنَّاسُ أَشۡتَاتࣰ ا لِّيُرَوۡاْ أَعۡمَٰلَهُمۡ",
      "en": "That Day, the people will depart separated [into categories] to be shown [the result of] their deeds"
    },
    {
      "n": 7,
      "g": 6145,
      "ar": "فَمَن يَعۡمَلۡ مِثۡقَالَ ذَرَّةٍ خَيۡرࣰ ا يَرَهُۥ",
      "en": "So whoever does an atom's weight of good will see it"
    },
    {
      "n": 8,
      "g": 6146,
      "ar": "وَمَن يَعۡمَلۡ مِثۡقَالَ ذَرَّةࣲ شَرࣰّ ا يَرَهُۥ",
      "en": "And whoever does an atom's weight of evil will see it"
    }
  ];

  var DUSK = '<rect width="640" height="360" fill="#2a1f45"/>';
  function ripples(x, y, col) {
    var r = '';
    for (var i = 0; i < 4; i++) r += '<g style="animation:qvRip 3.2s ease-out ' + (i * .8) + 's infinite;transform-box:fill-box;transform-origin:center"><ellipse cx="' + x + '" cy="' + y + '" rx="40" ry="10" fill="none" stroke="' + (col || '#cfd6f5') + '" stroke-width="3"/></g>';
    return r;
  }
  function weighGood(dir, speck, col) {
    var a = dir * 11, dy = 28;
    var pan = function (cx, y, d, extra) { return mv('<line x1="' + (cx - 30) + '" y1="190" x2="' + (cx - 50) + '" y2="' + (y - 4) + '" stroke="#d4b26a" stroke-width="2"/><line x1="' + (cx + 30) + '" y1="190" x2="' + (cx - 10) + '" y2="' + (y - 4) + '" stroke="#d4b26a" stroke-width="2"/><path d="M' + (cx - 60) + ' ' + y + ' H' + (cx + 20) + ' q-6 26 -40 26 q-34 0 -40 -26z" fill="#c9a24c"/>' + (extra || ''), 0, d, 3, { ease: 'ease-in-out' }); };
    return '<rect width="640" height="360" fill="url(#qvNight)"/>' + stars(40, 4, 150) + G(334) + '<rect x="314" y="190" width="12" height="144" fill="#b9985a"/><rect x="270" y="326" width="100" height="8" rx="3" fill="#b9985a"/>' +
      rot('<rect x="170" y="186" width="300" height="8" rx="4" fill="#d4b26a"/>', 0, a, 320, 190, 3) + pan(180, 258, -dir * dy, scl('<circle cx="150" cy="248" r="5" fill="' + col + '"/><circle cx="150" cy="248" r="16" fill="none" stroke="' + col + '" stroke-width="2"/>', .05, 1, 1.4, 1.2, '50% 50%')) + pan(460, 258, dir * dy, '');
  }
  var SC = {
    /* 1 — the earth is shaken with its final earthquake */
    1: function () { return svg(T.quake(1) + fadeRect('#ffffff', .6, 0, 1.2)); },
    /* 2 — it brings out its burdens: things are thrown up out of the cracks in the ground */
    2: function () {
      var u = '';
      for (var i = 0; i < 12; i++) u += mv('<circle cx="' + (80 + i * 44) + '" cy="326" r="' + (6 + (i % 3) * 3) + '" fill="#8a7a9a"/>', (i % 2 ? 1 : -1) * 24, -150 - (i % 4) * 22, 1.8 + (i % 3) * .25, { loop: true, delay: (i % 6) * .25, ease: 'ease-out' });
      return svg(DUSK + stars(24, 5, 150) + '<g class="qv-shake">' + G(320, '#201a36') + '<path d="M0 326 L140 340 L260 322 L380 342 L520 324 L640 338" fill="none" stroke="#0a0818" stroke-width="6"/></g>' + u);
    },
    /* 3 — and man says: what is the matter with it? a figure looks about in alarm */
    3: function () {
      return svg(DUSK + stars(30, 7, 160) + '<g class="qv-shake">' + G(330, '#201a36') + person(320, 336, 90, 'idle') + '</g>' +
        mv('<text x="352" y="176" font-size="46" font-weight="800" fill="#ffd98a" style="font-family:\'Plus Jakarta Sans\',sans-serif">?</text>', 0, -10, 1.2, { loop: true, alt: true }));
    },
    /* 4 — that Day the earth will report its news: ripples spread out from the ground itself */
    4: function () { return svg(DUSK + stars(30, 9, 160) + G(300, '#201a36') + ripples(320, 318) + ripples(160, 330, '#9cc9ff') + ripples(480, 330, '#9cc9ff')); },
    /* 5 — because your Lord has inspired it: only the word, the ground now still */
    5: function () { return svg(NIGHT + stars(60, 12, 200) + G(330) + ripples(320, 345, '#cfd6f5') + allah(320, 215, 104)); },
    /* 6 — that Day people proceed in separate groups to be shown their deeds: the crowd splits and parts */
    6: function () {
      var l = '', r = '';
      for (var i = 0; i < 6; i++) { l += person(290 - i * 34, 336, 62, 'walking'); r += person(350 + i * 34, 336, 62, 'walking'); }
      return svg(NIGHT + stars(40, 15, 190) + G(334) + mv(l, -250, 0, 7, { ease: 'ease-in-out' }) + mv(r, 250, 0, 7, { ease: 'ease-in-out' }));
    },
    /* 7 — whoever does an atom's weight of good will see it: a tiny speck glows and is shown on the heavy pan */
    7: function () { return svg(weighGood(-1, true, '#ffd98a')); },
    /* 8 — and whoever does an atom's weight of evil will see it */
    8: function () { return svg(weighGood(1, true, '#6a4a9a')); }
  };

  window.QMVisual.register(99, { nameEn: "Az-Zalzalah", ayahs: AYAHS, scenes: SC });
})();
