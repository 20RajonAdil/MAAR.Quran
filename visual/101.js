/* Surah 101 — Al-Qariah (hand-authored story; independent of every other surah) */
(function () {
  var K = window.QMVisual.kit, stars = K.stars, person = K.person, wisp = K.wisp, lantern = K.lantern, skyline = K.skyline, DEFS = K.DEFS, NIGHT = K.NIGHT, DAWN = K.DAWN, svg = K.svg, allah = K.allah, rot = K.rot,
      mv = K.mv, fadeRect = K.fadeRect, scl = K.scl, at = K.at, sunDisc = K.sunDisc, moonDisc = K.moonDisc, cloud = K.cloud, bird = K.bird, flock = K.flock, camel = K.camel, horse = K.horse, elephant = K.elephant, ship = K.ship,
      nameplates = K.nameplates, flameShape = K.flameShape, tree = K.tree, G = K.G, T = K.THEMES;
  var AYAHS = [
    {
      "n": 1,
      "g": 6158,
      "ar": "ٱلۡقَارِعَةُ",
      "en": "The Striking Calamity"
    },
    {
      "n": 2,
      "g": 6159,
      "ar": "مَا ٱلۡقَارِعَةُ",
      "en": "What is the Striking Calamity"
    },
    {
      "n": 3,
      "g": 6160,
      "ar": "وَمَآ أَدۡرَىٰكَ مَا ٱلۡقَارِعَةُ",
      "en": "And what can make you know what is the Striking Calamity"
    },
    {
      "n": 4,
      "g": 6161,
      "ar": "يَوۡمَ يَكُونُ ٱلنَّاسُ كَٱلۡفَرَاشِ ٱلۡمَبۡثُوثِ",
      "en": "It is the Day when people will be like moths, dispersed"
    },
    {
      "n": 5,
      "g": 6162,
      "ar": "وَتَكُونُ ٱلۡجِبَالُ كَٱلۡعِهۡنِ ٱلۡمَنفُوشِ",
      "en": "And the mountains will be like wool, fluffed up"
    },
    {
      "n": 6,
      "g": 6163,
      "ar": "فَأَمَّا مَن ثَقُلَتۡ مَوَٰزِينُهُۥ",
      "en": "Then as for one whose scales are heavy [with good deeds]"
    },
    {
      "n": 7,
      "g": 6164,
      "ar": "فَهُوَ فِي عِيشَةࣲ رَّاضِيَةࣲ‏",
      "en": "He will be in a pleasant life"
    },
    {
      "n": 8,
      "g": 6165,
      "ar": "وَأَمَّا مَنۡ خَفَّتۡ مَوَٰزِينُهُۥ",
      "en": "But as for one whose scales are light"
    },
    {
      "n": 9,
      "g": 6166,
      "ar": "فَأُمُّهُۥ هَاوِيَةࣱ‏",
      "en": "His refuge will be an abyss"
    },
    {
      "n": 10,
      "g": 6167,
      "ar": "وَمَآ أَدۡرَىٰكَ مَا هِيَهۡ",
      "en": "And what can make you know what that is"
    },
    {
      "n": 11,
      "g": 6168,
      "ar": "نَارٌ حَامِيَةُۢ",
      "en": "It is a Fire, intensely hot"
    }
  ];

  var HOT = '<rect width="640" height="360" fill="#1a0a12"/>' + G(332, '#2a1018');
  var DUSK = '<rect width="640" height="360" fill="#2a1f45"/>';
  /* weighing scales: dir -1 = the left pan sinks (heavy), +1 = the right pan sinks */
  function weigh(dir, withBowl) {
    var a = dir * 11, dy = 28;
    var pan = function (cx, y, d) { return mv('<line x1="' + (cx - 30) + '" y1="190" x2="' + (cx - 50) + '" y2="' + (y - 4) + '" stroke="#d4b26a" stroke-width="2"/><line x1="' + (cx + 30) + '" y1="190" x2="' + (cx - 10) + '" y2="' + (y - 4) + '" stroke="#d4b26a" stroke-width="2"/><path d="M' + (cx - 60) + ' ' + y + ' H' + (cx + 20) + ' q-6 26 -40 26 q-34 0 -40 -26z" fill="#c9a24c"/>' + (withBowl ? '<g fill="#e8c878"><circle cx="' + (cx - 30) + '" cy="' + (y - 8) + '" r="9"/><circle cx="' + (cx - 12) + '" cy="' + (y - 8) + '" r="9"/><circle cx="' + (cx - 21) + '" cy="' + (y - 22) + '" r="9"/></g>' : ''), 0, d, 3, { ease: 'ease-in-out' }); };
    return NIGHT_R2() + stars(40, 4, 150) + G(334) + '<rect x="314" y="190" width="12" height="144" fill="#b9985a"/><rect x="270" y="326" width="100" height="8" rx="3" fill="#b9985a"/>' + rot('<rect x="170" y="186" width="300" height="8" rx="4" fill="#d4b26a"/>', 0, a, 320, 190, 3) +
      pan(180, 258, -dir * dy) + pan(460, 258, dir * dy);
  }
  function NIGHT_R2() { return '<rect width="640" height="360" fill="url(#qvNight)"/>'; }
  function mound(x, y) { return '<path d="M' + (x - 60) + ' ' + y + ' q60 -60 120 0z" fill="#4a3a60"/>'; }
  var SC = {
    /* 1 — the Striking Calamity: a flash, the ground shakes */
    1: function () { return svg(T.quake(3) + fadeRect('#ffffff', .85, 0, 1.4)); },
    /* 2 — what is the Striking Calamity? the shaking deepens and the earth splits */
    2: function () { return svg(T.quake(5) + '<g class="qv-shake"><path d="M320 300 L300 330 L340 360" fill="none" stroke="#0a0818" stroke-width="9"/></g>' + fadeRect('#ffffff', .4, 0, 1.6)); },
    /* 3 — what will make you know what it is? stones and ground breaking apart */
    3: function () { return svg(T.quake(7)); },
    /* 4 — people like scattered moths: many small figures flung and drifting */
    4: function () {
      var f = '';
      for (var i = 0; i < 16; i++) f += mv(person(60 + (i * 37) % 520, 330 - (i % 5) * 34, 22, 'idle'), (i % 2 ? 1 : -1) * (24 + (i % 4) * 10), -20 - (i % 3) * 10, 1.6 + (i % 4) * .3, { loop: true, alt: true, ease: 'ease-in-out', delay: (i % 6) * .2 });
      return svg(DUSK + stars(30, 6, 160) + G(334, '#17122e') + f);
    },
    /* 5 — the mountains like carded wool: they soften, dissolve and drift away */
    5: function () {
      var w = '';
      for (var i = 0; i < 9; i++) w += mv('<circle cx="' + (130 + i * 48) + '" cy="' + (250 - (i % 3) * 20) + '" r="' + (20 + (i % 3) * 6) + '" fill="#e9e6f2" opacity=".85"/>', 80 + (i % 3) * 40, -40, 6 + (i % 3), { loop: true, delay: i * .4 });
      return svg('<rect width="640" height="360" fill="url(#qvDawn)"/><g class="qv-fadeto" style="--to:0;--dur:6s"><path d="M-20 340 L130 190 L250 300 L360 170 L500 310 L580 230 L680 340Z" fill="#232648"/></g>' + G(334, '#15152e') + w);
    },
    /* 6 — whose scales are heavy: the pan of good deeds sinks */
    6: function () { return svg(weigh(-1, true)); },
    /* 7 — a pleasant life: a garden, birds, a river */
    7: function () { return svg(T.garden(4)); },
    /* 8 — whose scales are light: the pan rises */
    8: function () { return svg(weigh(1, false)); },
    /* 9 — his refuge is an abyss: a dark pit opens in the ground */
    9: function () {
      return svg(DUSK + stars(24, 9, 150) + G(300, '#201a36') + scl('<ellipse cx="320" cy="318" rx="150" ry="30" fill="#05030c"/>', .05, 1, 3, 0, '50% 50%'));
    },
    /* 10 — and what will make you know what it is? the pit deepens, a glow rising from it */
    10: function () {
      return svg(HOT + '<ellipse cx="320" cy="320" rx="190" ry="34" fill="#05030c"/><circle class="qv-pulse" cx="320" cy="320" r="150" fill="url(#qvGlow)" opacity=".5"/>' + scl(flameShape(280, .9, 0) + flameShape(360, 1.1, .3), .1, 1, 4, 0, '50% 100%'));
    },
    /* 11 — a Fire, intensely hot */
    11: function () { return svg(T.fire(4)); }
  };

  window.QMVisual.register(101, { nameEn: "Al-Qariah", ayahs: AYAHS, scenes: SC });
})();
