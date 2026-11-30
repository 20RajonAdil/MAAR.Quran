/* Surah 97 — Al-Qadr (hand-authored story; independent of every other surah) */
(function () {
  var K = window.QMVisual.kit, stars = K.stars, person = K.person, wisp = K.wisp, lantern = K.lantern, skyline = K.skyline, DEFS = K.DEFS, NIGHT = K.NIGHT, DAWN = K.DAWN, svg = K.svg, allah = K.allah, rot = K.rot,
      mv = K.mv, fadeRect = K.fadeRect, scl = K.scl, at = K.at, sunDisc = K.sunDisc, moonDisc = K.moonDisc, cloud = K.cloud, bird = K.bird, flock = K.flock, camel = K.camel, horse = K.horse, elephant = K.elephant, ship = K.ship,
      nameplates = K.nameplates, flameShape = K.flameShape, tree = K.tree, G = K.G, T = K.THEMES;
  var AYAHS = [
    {
      "n": 1,
      "g": 6126,
      "ar": "إِنَّآ أَنزَلۡنَٰهُ فِي لَيۡلَةِ ٱلۡقَدۡرِ",
      "en": "Indeed, We sent the Qur'an down during the Night of Decree"
    },
    {
      "n": 2,
      "g": 6127,
      "ar": "وَمَآ أَدۡرَىٰكَ مَا لَيۡلَةُ ٱلۡقَدۡرِ",
      "en": "And what can make you know what is the Night of Decree"
    },
    {
      "n": 3,
      "g": 6128,
      "ar": "لَيۡلَةُ ٱلۡقَدۡرِ خَيۡرࣱ مِّنۡ أَلۡفِ شَهۡرࣲ‏",
      "en": "The Night of Decree is better than a thousand months"
    },
    {
      "n": 4,
      "g": 6129,
      "ar": "تَنَزَّلُ ٱلۡمَلَٰٓئِكَةُ وَٱلرُّوحُ فِيهَا بِإِذۡنِ رَبِّهِم مِّن كُلِّ أَمۡرࣲ‏",
      "en": "The angels and the Spirit descend therein by permission of their Lord for every matter"
    },
    {
      "n": 5,
      "g": 6130,
      "ar": "سَلَٰمٌ هِيَ حَتَّىٰ مَطۡلَعِ ٱلۡفَجۡرِ",
      "en": "Peace it is until the emergence of dawn"
    }
  ];

  function sleepTown() { return G(310, '#120f26') + skyline(318, '#1b1836') + G(336, '#17142e'); }
  var SC = {
    /* 1 — We sent it down on the Night of Decree: only the word; a scroll descends through the stars to the sleeping town */
    1: function () {
      return svg(NIGHT + stars(70, 5, 210) + sleepTown() + mv('<g transform="translate(320 80)"><rect x="-46" y="-30" width="92" height="60" rx="4" fill="#f3e2b8"/><ellipse cx="-46" cy="0" rx="9" ry="30" fill="#d9bf84"/><ellipse cx="46" cy="0" rx="9" ry="30" fill="#d9bf84"/><g stroke="#a98a4c" stroke-width="2.6" stroke-linecap="round"><line x1="-30" y1="-12" x2="30" y2="-12"/><line x1="-30" y1="0" x2="30" y2="0"/><line x1="-30" y1="12" x2="8" y2="12"/></g></g>', 0, 120, 6, { ease: 'ease-in-out' }) + allah(500, 205, 62));
    },
    /* 2 — what will make you know the Night of Decree: the night deepens, the stars multiply */
    2: function () {
      var s2 = '';
      for (var i = 0; i < 40; i++) s2 += scl('<circle cx="' + ((i * 97) % 640) + '" cy="' + (20 + (i * 53) % 230) + '" r="2.4" fill="#fff"/>', .05, 1, 1.2, (i % 10) * .35, '50% 50%');
      return svg(NIGHT + stars(40, 9, 210) + s2 + mv(moonDisc(110, 170, 26), 430, -26, 26, { loop: true, alt: true, ease: 'ease-in-out' }) + sleepTown());
    },
    /* 3 — better than a thousand months: a long row of moons slides by in a single night */
    3: function () {
      var m = '';
      for (var i = 0; i < 14; i++) m += moonDisc(-40 - i * 90, 190 + (i % 3) * 8, 16);
      return svg(NIGHT + stars(60, 13, 200) + mv(m, 1500, 0, 9, { loop: true }) + sleepTown());
    },
    /* 4 — by their Lord's permission, for every matter, it comes down: only the word; soft sparks fall over the town */
    4: function () {
      var p = '';
      for (var i = 0; i < 26; i++) p += mv('<circle cx="' + (24 + i * 24) + '" cy="40" r="3" fill="#ffe3a0"/>', (i % 2 ? 10 : -10), 270, 4 + (i % 5) * .5, { loop: true, delay: (i % 9) * .45 });
      return svg(NIGHT + stars(60, 16, 210) + sleepTown() + p + allah(320, 190, 92));
    },
    /* 5 — peace it is, until the break of dawn: the night softly gives way to morning over the quiet town */
    5: function () {
      return svg('<rect width="640" height="360" fill="url(#qvDawn)"/>' + mv(sunDisc(320, 322, 56), 0, -118, 14, { ease: 'ease-out' }) + cloud(170, 190, 1, 80, 26) + sleepTown() + fadeRect('#0b1030', .85, 0, 10) + mv(flock(160, 4, 18, 6, 1), 0, 0, 1));
    }
  };

  window.QMVisual.register(97, { nameEn: "Al-Qadr", ayahs: AYAHS, scenes: SC });
})();
