/* Surah 105 — Al-Fil (hand-authored story; independent of every other surah) */
(function () {
  var K = window.QMVisual.kit, stars = K.stars, person = K.person, wisp = K.wisp, lantern = K.lantern, skyline = K.skyline, DEFS = K.DEFS, NIGHT = K.NIGHT, DAWN = K.DAWN, svg = K.svg, allah = K.allah,
      mv = K.mv, fadeRect = K.fadeRect, scl = K.scl, at = K.at, sunDisc = K.sunDisc, moonDisc = K.moonDisc, cloud = K.cloud, bird = K.bird, flock = K.flock, camel = K.camel, horse = K.horse, elephant = K.elephant, ship = K.ship,
      nameplates = K.nameplates, flameShape = K.flameShape, tree = K.tree, G = K.G, T = K.THEMES;
  var AYAHS = [
    {
      "n": 1,
      "g": 6189,
      "ar": "أَلَمۡ تَرَ كَيۡفَ فَعَلَ رَبُّكَ بِأَصۡحَٰبِ ٱلۡفِيلِ",
      "en": "Have you not considered, [O Muhammad], how your Lord dealt with the companions of the elephant"
    },
    {
      "n": 2,
      "g": 6190,
      "ar": "أَلَمۡ يَجۡعَلۡ كَيۡدَهُمۡ فِي تَضۡلِيلࣲ‏",
      "en": "Did He not make their plan into misguidance"
    },
    {
      "n": 3,
      "g": 6191,
      "ar": "وَأَرۡسَلَ عَلَيۡهِمۡ طَيۡرًا أَبَابِيلَ",
      "en": "And He sent against them birds in flocks"
    },
    {
      "n": 4,
      "g": 6192,
      "ar": "تَرۡمِيهِم بِحِجَارَةࣲ مِّن سِجِّيلࣲ‏",
      "en": "Striking them with stones of hard clay"
    },
    {
      "n": 5,
      "g": 6193,
      "ar": "فَجَعَلَهُمۡ كَعَصۡفࣲ مَّأۡكُولِۭ",
      "en": "And He made them like eaten straw"
    }
  ];

  var DUNES = '<path d="M0 318 Q 140 262 300 306 T 640 290 V360 H0Z" fill="#6a4a42"/><path d="M0 340 Q 200 300 400 334 T 640 326 V360 H0Z" fill="#3a2a3a"/>';
  function army(dir, off) {
    return elephant(off, 338, .6, dir) + person(off - 70 * dir, 338, 46, 'walking') + elephant(off - 170 * dir, 340, .56, dir) + person(off - 240 * dir, 340, 44, 'walking') + elephant(off - 340 * dir, 338, .6, dir);
  }
  var SC = {
    /* 1 — the army of the elephant marches toward Makkah at dawn (Allah: only the word; Muhammad: only the name) */
    1: function () {
      return svg('<rect width="640" height="360" fill="url(#qvDawn)"/>' + mv(sunDisc(560, 300, 44), 0, -130, 10, { ease: 'ease-out' }) + cloud(200, 200, 1, 90, 20) + DUNES +
        mv(army(1, -60), 1100, 0, 24, { loop: true }) + allah(500, 205, 62) + nameplates([['مُحَمَّدٌ', 'Muhammad']], 176, 128));
    },
    /* 2 — their plan is led astray: the elephants turn, scatter and lose their way in the dust */
    2: function () {
      return svg('<rect width="640" height="360" fill="url(#qvDawn)"/>' + DUNES +
        mv(elephant(560, 338, .6, -1), -300, 0, 7, { ease: 'ease-in-out' }) + mv(elephant(120, 340, .56, 1), 60, 0, 5, { ease: 'ease-in-out' }) + mv(elephant(330, 338, .6, 1), 120, 0, 9, { ease: 'ease-in-out', delay: 1 }) +
        mv(wisp(0, 300, 2, 'qv-drift', 0), 700, -20, 6, { loop: true }) + mv(wisp(-120, 330, 2, 'qv-drift', 1), 800, 0, 7, { loop: true, delay: 1 }) + fadeRect('#a8845a', 0, .35, 6) + allah(320, 222, 76));
    },
    /* 3 — birds in flocks come across the sky */
    3: function () {
      return svg('<rect width="640" height="360" fill="#2a1f45"/>' + stars(30, 4, 140) + fadeRect('#d8805a', .0, .0, 1) + cloud(160, 210, 1.2, 80, 18, '#6a4a7a') + DUNES +
        flock(150, 7, 11, 0, -1) + flock(205, 6, 13, 2, -1) + flock(260, 5, 15, 4, -1) + mv(elephant(300, 338, .56, 1), 0, 0, 1) + allah(320, 245, 70));
    },
    /* 4 — stones of baked clay fall on the army */
    4: function () {
      var st = '';
      for (var i = 0; i < 14; i++) st += mv('<ellipse cx="' + (60 + i * 40) + '" cy="150" rx="6" ry="8" fill="#7a5a4a"/>', -20, 190, 1.6 + (i % 4) * .2, { loop: true, delay: (i % 7) * .22, ease: 'ease-in' });
      return svg('<rect width="640" height="360" fill="#2a1f45"/>' + stars(26, 8, 140) + DUNES + flock(130, 8, 12, 0, -1) + st +
        '<g class="qv-shake">' + elephant(180, 338, .62, 1) + elephant(340, 340, .58, 1) + elephant(500, 338, .6, 1) + '</g>' + mv(wisp(120, 320, 1.6, 'qv-drift', 0), 0, -60, 3, { loop: true }));
    },
    /* 5 — made like eaten straw: dry husks blow across an empty plain */
    5: function () {
      var h = '';
      for (var i = 0; i < 22; i++) h += mv('<path d="M' + (-20 + (i * 53) % 90) + ' ' + (250 + (i * 31) % 80) + ' l18 -3 l-2 5z" fill="#c9a46a"/>', 760, -40 + (i % 5) * 16, 5 + (i % 5) * .8, { loop: true, delay: (i % 8) * .5 });
      return svg('<rect width="640" height="360" fill="url(#qvDawn)"/>' + DUNES + h + mv(wisp(0, 290, 2.2, 'qv-drift', 0), 760, -10, 6, { loop: true }) + allah(320, 215, 84));
    }
  };

  window.QMVisual.register(105, { nameEn: "Al-Fil", ayahs: AYAHS, scenes: SC });
})();
