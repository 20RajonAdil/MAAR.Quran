/* Surah 104 — Al-Humazah (hand-authored story; independent of every other surah) */
(function () {
  var K = window.QMVisual.kit, stars = K.stars, person = K.person, wisp = K.wisp, lantern = K.lantern, skyline = K.skyline, DEFS = K.DEFS, NIGHT = K.NIGHT, DAWN = K.DAWN, svg = K.svg, allah = K.allah,
      mv = K.mv, fadeRect = K.fadeRect, scl = K.scl, at = K.at, sunDisc = K.sunDisc, moonDisc = K.moonDisc, cloud = K.cloud, bird = K.bird, flock = K.flock, camel = K.camel, horse = K.horse, elephant = K.elephant, ship = K.ship,
      nameplates = K.nameplates, flameShape = K.flameShape, tree = K.tree, G = K.G, T = K.THEMES;
  var AYAHS = [
    {
      "n": 1,
      "g": 6180,
      "ar": "وَيۡلࣱ لِّكُلِّ هُمَزَةࣲ لُّمَزَةٍ",
      "en": "Woe to every scorner and mocker"
    },
    {
      "n": 2,
      "g": 6181,
      "ar": "ٱلَّذِي جَمَعَ مَالࣰ ا وَعَدَّدَهُۥ",
      "en": "Who collects wealth and [continuously] counts it"
    },
    {
      "n": 3,
      "g": 6182,
      "ar": "يَحۡسَبُ أَنَّ مَالَهُۥٓ أَخۡلَدَهُۥ",
      "en": "He thinks that his wealth will make him immortal"
    },
    {
      "n": 4,
      "g": 6183,
      "ar": "كَلَّاۖ لَيُنۢبَذَنَّ فِي ٱلۡحُطَمَةِ",
      "en": "No! He will surely be thrown into the Crusher"
    },
    {
      "n": 5,
      "g": 6184,
      "ar": "وَمَآ أَدۡرَىٰكَ مَا ٱلۡحُطَمَةُ",
      "en": "And what can make you know what is the Crusher"
    },
    {
      "n": 6,
      "g": 6185,
      "ar": "نَارُ ٱللَّهِ ٱلۡمُوقَدَةُ",
      "en": "It is the fire of Allah, [eternally] fueled"
    },
    {
      "n": 7,
      "g": 6186,
      "ar": "ٱلَّتِي تَطَّلِعُ عَلَى ٱلۡأَفۡـِٔدَةِ",
      "en": "Which mounts directed at the hearts"
    },
    {
      "n": 8,
      "g": 6187,
      "ar": "إِنَّهَا عَلَيۡهِم مُّؤۡصَدَةࣱ‏",
      "en": "Indeed, Hellfire will be closed down upon them"
    },
    {
      "n": 9,
      "g": 6188,
      "ar": "فِي عَمَدࣲ مُّمَدَّدَةِۭ",
      "en": "In extended columns"
    }
  ];

  var STREET = G(330, '#15152e');
  var FLAMES = flameShape(90, 1.1, 0) + flameShape(190, 1.6, .3) + flameShape(320, 2.1, .1) + flameShape(450, 1.6, .5) + flameShape(550, 1.1, .2);
  var HOT = '<rect width="640" height="360" fill="#1a0a12"/>' + G(332, '#2a1018');
  function coin(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 12) + '" fill="#ffd27a" stroke="#c99a2e" stroke-width="3"/>'; }
  function heart(x, y, s) { return at(x, y, '<path d="M0 10 C -30 -12 -14 -32 0 -16 C 14 -32 30 -12 0 10Z" fill="#e0405a"/>', s); }
  var SC = {
    /* 1 — woe to every scorner and mocker: one figure jeers at another, shadows of mockery flying at him */
    1: function () {
      return svg(NIGHT + stars(40, 3, 190) + STREET + mv(person(250, 336, 80, 'idle'), 30, 0, 2, { loop: true, alt: true }) + person(420, 336, 60, 'idle') +
        mv(wisp(300, 250, 1, 'qv-drift', 0), 100, -10, 2.6, { loop: true }) + mv(wisp(300, 280, .9, 'qv-drift', 1), 100, 6, 3, { loop: true, delay: .8 }));
    },
    /* 2 — he gathers wealth and counts it: coins pile up beside him */
    2: function () {
      var c = '';
      for (var i = 0; i < 18; i++) c += scl(coin(380 + (i % 6) * 26, 318 - Math.floor(i / 6) * 22, 12), .05, 1, .6, i * .35, '50% 100%');
      return svg(NIGHT + stars(40, 6, 190) + STREET + person(300, 336, 82, 'idle') + c);
    },
    /* 3 — he thinks his wealth will make him immortal: the sun and moon race past, the coins unchanged */
    3: function () {
      var c = '';
      for (var i = 0; i < 12; i++) c += coin(260 + (i % 6) * 26, 318 - Math.floor(i / 6) * 22, 12);
      return svg('<rect width="640" height="360" fill="url(#qvDawn)"/>' + mv(sunDisc(30, 250, 30), 600, -110, 4, { loop: true }) + mv(moonDisc(30, 250, 22), 600, -90, 4, { loop: true, delay: 2 }) + G(332, '#17122e') + c + person(200, 336, 78, 'idle'));
    },
    /* 4 — he will be thrown into the Crushing Fire: his coins fall into the flames */
    4: function () {
      var c = '';
      for (var i = 0; i < 9; i++) c += mv(coin(150 + i * 45, 120, 11), 0, 200, 2.4, { loop: true, delay: i * .3, ease: 'ease-in' });
      return svg(HOT + FLAMES + c);
    },
    /* 5 — and what will make you know what the Crusher is: a huge, roaring blaze */
    5: function () {
      return svg(HOT + '<circle class="qv-pulse" cx="320" cy="300" r="240" fill="url(#qvGlow)"/>' + flameShape(120, 1.6, 0) + flameShape(240, 2.2, .3) + flameShape(330, 2.8, .1) + flameShape(440, 2.2, .5) + flameShape(540, 1.6, .2) + mv(wisp(260, 200, 1.6, 'qv-orbit', 0), 0, -120, 5, { loop: true }));
    },
    /* 6 — the fire of Allah: only the word over the flames */
    6: function () { return svg(HOT + FLAMES + '<ellipse cx="320" cy="215" rx="160" ry="58" fill="#05061a" opacity=".5"/>' + allah(320, 215, 88)); },
    /* 7 — it reaches up to the hearts: flames climbing around hearts */
    7: function () {
      var h = '';
      for (var i = 0; i < 5; i++) h += mv(heart(110 + i * 105, 250, 1.4), 0, -14, 1.2, { loop: true, alt: true, delay: i * .2, ease: 'ease-in-out' });
      return svg(HOT + FLAMES + h);
    },
    /* 8 — it is closed over them: great doors slide shut */
    8: function () {
      return svg(HOT + FLAMES + mv('<rect x="-320" y="0" width="324" height="360" fill="#241c36" stroke="#6a5f7a" stroke-width="4"/>', 320, 0, 3, { ease: 'ease-in-out' }) + mv('<rect x="636" y="0" width="324" height="360" fill="#241c36" stroke="#6a5f7a" stroke-width="4"/>', -320, 0, 3, { ease: 'ease-in-out' }));
    },
    /* 9 — in extended columns: tall pillars rise one after another */
    9: function () {
      var p = '';
      for (var i = 0; i < 8; i++) p += scl('<rect x="' + (40 + i * 74) + '" y="150" width="30" height="190" fill="#3a2f55" stroke="#6a5f7a" stroke-width="2"/>', .05, 1, 1.4, i * .45, '50% 100%');
      return svg(HOT + FLAMES + p);
    }
  };

  window.QMVisual.register(104, { nameEn: "Al-Humazah", ayahs: AYAHS, scenes: SC });
})();
