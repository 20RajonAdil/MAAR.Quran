/* Surah 100 — Al-Adiyat (hand-authored story; independent of every other surah) */
(function () {
  var K = window.QMVisual.kit, stars = K.stars, person = K.person, wisp = K.wisp, lantern = K.lantern, skyline = K.skyline, DEFS = K.DEFS, NIGHT = K.NIGHT, DAWN = K.DAWN, svg = K.svg, allah = K.allah, rot = K.rot,
      mv = K.mv, fadeRect = K.fadeRect, scl = K.scl, at = K.at, sunDisc = K.sunDisc, moonDisc = K.moonDisc, cloud = K.cloud, bird = K.bird, flock = K.flock, camel = K.camel, horse = K.horse, elephant = K.elephant, ship = K.ship,
      nameplates = K.nameplates, flameShape = K.flameShape, tree = K.tree, G = K.G, T = K.THEMES;
  var AYAHS = [
    {
      "n": 1,
      "g": 6147,
      "ar": "وَٱلۡعَٰدِيَٰتِ ضَبۡحࣰ ا",
      "en": "By the racers, panting"
    },
    {
      "n": 2,
      "g": 6148,
      "ar": "فَٱلۡمُورِيَٰتِ قَدۡحࣰ ا",
      "en": "And the producers of sparks [when] striking"
    },
    {
      "n": 3,
      "g": 6149,
      "ar": "فَٱلۡمُغِيرَٰتِ صُبۡحࣰ ا",
      "en": "And the chargers at dawn"
    },
    {
      "n": 4,
      "g": 6150,
      "ar": "فَأَثَرۡنَ بِهِۦ نَقۡعࣰ ا",
      "en": "Stirring up thereby [clouds of] dust"
    },
    {
      "n": 5,
      "g": 6151,
      "ar": "فَوَسَطۡنَ بِهِۦ جَمۡعًا",
      "en": "Arriving thereby in the center collectively"
    },
    {
      "n": 6,
      "g": 6152,
      "ar": "إِنَّ ٱلۡإِنسَٰنَ لِرَبِّهِۦ لَكَنُودࣱ‏",
      "en": "Indeed mankind, to his Lord, is ungrateful"
    },
    {
      "n": 7,
      "g": 6153,
      "ar": "وَإِنَّهُۥ عَلَىٰ ذَٰلِكَ لَشَهِيدࣱ‏",
      "en": "And indeed, he is to that a witness"
    },
    {
      "n": 8,
      "g": 6154,
      "ar": "وَإِنَّهُۥ لِحُبِّ ٱلۡخَيۡرِ لَشَدِيدٌ",
      "en": "And indeed he is, in love of wealth, intense"
    },
    {
      "n": 9,
      "g": 6155,
      "ar": "۞أَفَلَا يَعۡلَمُ إِذَا بُعۡثِرَ مَا فِي ٱلۡقُبُورِ",
      "en": "But does he not know that when the contents of the graves are scattered"
    },
    {
      "n": 10,
      "g": 6156,
      "ar": "وَحُصِّلَ مَا فِي ٱلصُّدُورِ",
      "en": "And that within the breasts is obtained"
    },
    {
      "n": 11,
      "g": 6157,
      "ar": "إِنَّ رَبَّهُم بِهِمۡ يَوۡمَئِذࣲ لَّخَبِيرُۢ",
      "en": "Indeed, their Lord with them, that Day, is [fully] Acquainted"
    }
  ];

  var DUNES = '<path d="M0 318 Q 140 262 300 306 T 640 290 V360 H0Z" fill="#6a4a42"/><path d="M0 340 Q 200 300 400 334 T 640 326 V360 H0Z" fill="#3a2a3a"/>';
  var DAWNSKY = '<rect width="640" height="360" fill="url(#qvDawn)"/>';
  function sparks(x, y, n) {
    var s = '';
    for (var i = 0; i < n; i++) s += mv('<circle cx="' + x + '" cy="' + y + '" r="2.6" fill="#ffb347"/>', -30 - (i % 4) * 18, -26 - (i % 3) * 14, .6 + (i % 3) * .15, { loop: true, delay: (i % 5) * .12, ease: 'ease-out' });
    return s;
  }
  function dust(y) { return mv(wisp(0, y, 2.4, 'qv-drift', 0), 760, -10, 5, { loop: true }) + mv(wisp(-120, y + 20, 2.8, 'qv-drift', 1), 800, 0, 6, { loop: true, delay: 1 }) + mv(wisp(-60, y - 20, 2, 'qv-drift', 2), 760, -20, 4.5, { loop: true, delay: 2 }); }
  var SC = {
    /* 1 — by the racers, panting: horses at full gallop across the desert */
    1: function () { return svg(DAWNSKY + DUNES + mv(horse(-80, 340, .8, 1) + horse(-220, 342, .74, 1) + horse(-360, 340, .78, 1), 1100, 0, 7, { loop: true })); },
    /* 2 — striking sparks: hooves throwing sparks from the stones */
    2: function () { return svg('<rect width="640" height="360" fill="#1c1630"/>' + stars(30, 5, 160) + DUNES + mv(horse(-80, 340, .9, 1), 800, 0, 6, { loop: true }) + mv(sparks(0, 336, 14), 800, 0, 6, { loop: true })); },
    /* 3 — the chargers at dawn: the sun comes up as they charge */
    3: function () { return svg(DAWNSKY + mv(sunDisc(540, 310, 46), 0, -130, 8, { ease: 'ease-out' }) + DUNES + mv(horse(-80, 340, .8, 1) + horse(-200, 342, .74, 1) + horse(-320, 340, .78, 1) + horse(-440, 342, .72, 1), 1200, 0, 8, { loop: true })); },
    /* 4 — stirring up a trail of dust */
    4: function () { return svg(DAWNSKY + DUNES + fadeRect('#a8845a', 0, .45, 5) + mv(horse(-80, 340, .8, 1) + horse(-210, 342, .74, 1), 1000, 0, 6, { loop: true }) + dust(300)); },
    /* 5 — arriving together in the midst of the enemy: horses converge on the centre */
    5: function () { return svg(DAWNSKY + DUNES + mv(horse(-60, 340, .8, 1), 360, 0, 5, { ease: 'ease-out' }) + mv(horse(700, 342, .78, -1), -360, 0, 5, { ease: 'ease-out' }) + mv(horse(320, 360, .0001, 1), 0, 0, 1) + dust(300)); },
    /* 6 — man is ungrateful to his Lord: only the word, a figure with his back turned */
    6: function () { return svg(NIGHT + stars(50, 8, 200) + G(334) + person(150, 336, 80, 'idle') + allah(400, 215, 92)); },
    /* 7 — and he himself is a witness to it: a figure and his long shadow at dusk */
    7: function () { return svg('<rect width="640" height="360" fill="#2a1f45"/>' + mv(sunDisc(560, 250, 38), 0, 70, 9, { ease: 'ease-in' }) + G(332, '#17122e') + '<ellipse cx="250" cy="338" rx="110" ry="8" fill="#0a0818" opacity=".6"/>' + person(300, 336, 84, 'idle')); },
    /* 8 — and he is, in love of wealth, intense: he reaches for gleaming coins */
    8: function () { return svg(T.wealth(8) + mv(person(180, 336, 84, 'walking'), 100, 0, 4, { loop: true, alt: true, ease: 'ease-in-out' })); },
    /* 9 — when what is in the graves is scattered: the graves burst open */
    9: function () {
      var g = '';
      for (var i = 0; i < 8; i++) g += mv('<path d="M' + (60 + i * 70) + ' 338 V310 a14 14 0 0 1 28 0 V338Z" fill="#6a5f7a"/>', (i % 2 ? 1 : -1) * 12, -26 - (i % 3) * 8, 1.2, { loop: true, alt: true, delay: i * .15 });
      return svg(T.quake(9).replace(/<g class="qv-fall"[\s\S]*$/, '') + g);
    },
    /* 10 — and what is within the breasts is brought out: hearts rise into view */
    10: function () {
      var h = '', hs = '';
      for (var i = 0; i < 7; i++) { hs += person(60 + i * 86, 336, 66, 'idle'); h += mv(at(60 + i * 86, 250, '<path d="M0 10 C -30 -12 -14 -32 0 -16 C 14 -32 30 -12 0 10Z" fill="#e0405a"/>', 1), 0, -60, 3, { loop: true, delay: i * .3, ease: 'ease-out' }); }
      return svg(NIGHT + stars(40, 11, 160) + G(334) + hs + h);
    },
    /* 11 — their Lord, that Day, is fully Acquainted with them: only the word over the gathered people */
    11: function () {
      var c = '';
      for (var i = 0; i < 11; i++) c += person(40 + i * 56, 336, 60, 'idle');
      return svg(NIGHT + stars(60, 14, 210) + G(334) + c + allah(320, 205, 100));
    }
  };

  window.QMVisual.register(100, { nameEn: "Al-Adiyat", ayahs: AYAHS, scenes: SC });
})();
