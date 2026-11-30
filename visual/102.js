/* Surah 102 — At-Takathur (hand-authored story; independent of every other surah) */
(function () {
  var K = window.QMVisual.kit, stars = K.stars, person = K.person, wisp = K.wisp, lantern = K.lantern, skyline = K.skyline, DEFS = K.DEFS, NIGHT = K.NIGHT, DAWN = K.DAWN, svg = K.svg, allah = K.allah,
      mv = K.mv, fadeRect = K.fadeRect, scl = K.scl, at = K.at, sunDisc = K.sunDisc, moonDisc = K.moonDisc, cloud = K.cloud, bird = K.bird, flock = K.flock, camel = K.camel, horse = K.horse, elephant = K.elephant, ship = K.ship,
      nameplates = K.nameplates, flameShape = K.flameShape, tree = K.tree, G = K.G, T = K.THEMES;
  var AYAHS = [
    {
      "n": 1,
      "g": 6169,
      "ar": "أَلۡهَىٰكُمُ ٱلتَّكَاثُرُ",
      "en": "Competition in [worldly] increase diverts you"
    },
    {
      "n": 2,
      "g": 6170,
      "ar": "حَتَّىٰ زُرۡتُمُ ٱلۡمَقَابِرَ",
      "en": "Until you visit the graveyards"
    },
    {
      "n": 3,
      "g": 6171,
      "ar": "كَلَّا سَوۡفَ تَعۡلَمُونَ",
      "en": "No! You are going to know"
    },
    {
      "n": 4,
      "g": 6172,
      "ar": "ثُمَّ كَلَّا سَوۡفَ تَعۡلَمُونَ",
      "en": "Then no! You are going to know"
    },
    {
      "n": 5,
      "g": 6173,
      "ar": "كَلَّا لَوۡ تَعۡلَمُونَ عِلۡمَ ٱلۡيَقِينِ",
      "en": "No! If you only knew with knowledge of certainty"
    },
    {
      "n": 6,
      "g": 6174,
      "ar": "لَتَرَوُنَّ ٱلۡجَحِيمَ",
      "en": "You will surely see the Hellfire"
    },
    {
      "n": 7,
      "g": 6175,
      "ar": "ثُمَّ لَتَرَوُنَّهَا عَيۡنَ ٱلۡيَقِينِ",
      "en": "Then you will surely see it with the eye of certainty"
    },
    {
      "n": 8,
      "g": 6176,
      "ar": "ثُمَّ لَتُسۡـَٔلُنَّ يَوۡمَئِذٍ عَنِ ٱلنَّعِيمِ",
      "en": "Then you will surely be asked that Day about pleasure"
    }
  ];

  var DUSK = '<rect width="640" height="360" fill="#2a1f45"/>';
  function grave(x, y, s) { return at(x, y, '<path d="M-18 0 V-34 a18 18 0 0 1 36 0 V0Z" fill="#6a5f7a" stroke="#3a3350" stroke-width="2"/>', s); }
  function graves() {
    var g = '';
    for (var i = 0; i < 9; i++) g += grave(60 + i * 64, 336 - (i % 2) * 8, 1 + (i % 3) * .12);
    return g;
  }
  var SC = {
    /* 1 — rivalry in increase distracts you: two figures race, their heaps of wealth and towers growing */
    1: function () {
      var t = '';
      for (var i = 0; i < 5; i++) t += scl('<rect x="' + (360 + i * 34) + '" y="250" width="26" height="80" fill="#5a4a7a"/>', .05, 1 + (i % 3) * .2, 3, i * .5) + scl('<rect x="' + (40 + i * 34) + '" y="250" width="26" height="80" fill="#5a4a7a"/>', .05, 1 + (i % 2) * .3, 3, i * .5 + .2);
      return svg(NIGHT + stars(40, 4, 190) + G(332) + t + mv(person(180, 336, 70, 'walking'), 60, 0, 3, { loop: true, alt: true }) + mv(person(440, 336, 70, 'walking'), -60, 0, 3, { loop: true, alt: true }));
    },
    /* 2 — until you visit the graves */
    2: function () {
      return svg(DUSK + stars(30, 6, 160) + mv(moonDisc(520, 150, 24), -200, 20, 24, { loop: true, alt: true, ease: 'ease-in-out' }) + G(332, '#17122e') + graves() + mv(person(-30, 340, 62, 'walking'), 360, 0, 12, { ease: 'ease-out' }));
    },
    /* 3 — no! you will know: the fog lifts */
    3: function () {
      return svg('<rect width="640" height="360" fill="url(#qvDawn)"/>' + G(332, '#17122e') + graves() + '<rect width="640" height="360" fill="#cfd6e8" class="qv-fadeto" style="opacity:.8;--to:0;--dur:4s"/>' +
        mv(wisp(0, 300, 3, 'qv-drift', 0), 700, -20, 5) + mv(wisp(-100, 260, 3, 'qv-drift', 0), 760, -10, 6, { delay: .5 }));
    },
    /* 4 — then no! you will know: the sun climbs, the sky clears */
    4: function () {
      return svg('<rect width="640" height="360" fill="url(#qvDawn)"/>' + mv(sunDisc(320, 312, 54), 0, -140, 6, { ease: 'ease-out' }) + G(332, '#17122e') + graves());
    },
    /* 5 — if you knew with certain knowledge: a scroll opens under a clear starry sky */
    5: function () { return svg(T.scroll(9)); },
    /* 6 — you will surely see the Hellfire: a glow on the far horizon grows */
    6: function () {
      return svg('<rect width="640" height="360" fill="#1a0a12"/>' + stars(26, 7, 140) + G(332, '#2a1018') + scl(flameShape(160, .7, 0) + flameShape(320, 1.0, .2) + flameShape(480, .7, .4), .2, 1, 5, 0, '50% 100%'));
    },
    /* 7 — then you will see it with the eye of certainty: close and towering */
    7: function () {
      return svg('<rect width="640" height="360" fill="#1a0a12"/>' + G(330, '#2a1018') + scl(flameShape(120, 1.5, 0) + flameShape(250, 2.2, .2) + flameShape(390, 2.6, .1) + flameShape(520, 1.8, .4), .3, 1, 4, 0, '50% 100%') + mv(wisp(260, 200, 1.6, 'qv-orbit', 0), 0, -120, 5, { loop: true }));
    },
    /* 8 — and you will be asked that Day about pleasure: scales weighing the good things you enjoyed */
    8: function () {
      var d = '';
      for (var i = 0; i < 3; i++) d += '<circle cx="' + (160 + i * 18) + '" cy="248" r="8" fill="#5a2f18"/>';
      return svg(T.scales(8) + d);
    }
  };

  window.QMVisual.register(102, { nameEn: "At-Takathur", ayahs: AYAHS, scenes: SC });
})();
