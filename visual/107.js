/* Surah 107 — Al-Maun (hand-authored story; independent of every other surah) */
(function () {
  var K = window.QMVisual.kit, stars = K.stars, person = K.person, wisp = K.wisp, lantern = K.lantern, skyline = K.skyline, DEFS = K.DEFS, NIGHT = K.NIGHT, DAWN = K.DAWN, svg = K.svg, allah = K.allah,
      mv = K.mv, fadeRect = K.fadeRect, scl = K.scl, at = K.at, sunDisc = K.sunDisc, moonDisc = K.moonDisc, cloud = K.cloud, bird = K.bird, flock = K.flock, camel = K.camel, horse = K.horse, elephant = K.elephant, ship = K.ship,
      nameplates = K.nameplates, flameShape = K.flameShape, tree = K.tree, G = K.G, T = K.THEMES;
  var AYAHS = [
    {
      "n": 1,
      "g": 6198,
      "ar": "أَرَءَيۡتَ ٱلَّذِي يُكَذِّبُ بِٱلدِّينِ",
      "en": "Have you seen the one who denies the Recompense"
    },
    {
      "n": 2,
      "g": 6199,
      "ar": "فَذَٰلِكَ ٱلَّذِي يَدُعُّ ٱلۡيَتِيمَ",
      "en": "For that is the one who drives away the orphan"
    },
    {
      "n": 3,
      "g": 6200,
      "ar": "وَلَا يَحُضُّ عَلَىٰ طَعَامِ ٱلۡمِسۡكِينِ",
      "en": "And does not encourage the feeding of the poor"
    },
    {
      "n": 4,
      "g": 6201,
      "ar": "فَوَيۡلࣱ لِّلۡمُصَلِّينَ",
      "en": "So woe to those who pray"
    },
    {
      "n": 5,
      "g": 6202,
      "ar": "ٱلَّذِينَ هُمۡ عَن صَلَاتِهِمۡ سَاهُونَ",
      "en": "[But] who are heedless of their prayer"
    },
    {
      "n": 6,
      "g": 6203,
      "ar": "ٱلَّذِينَ هُمۡ يُرَآءُونَ",
      "en": "Those who make show [of their deeds]"
    },
    {
      "n": 7,
      "g": 6204,
      "ar": "وَيَمۡنَعُونَ ٱلۡمَاعُونَ",
      "en": "And withhold [simple] assistance"
    }
  ];

  var STREET = G(330, '#15152e');
  function mat(x, y) { return at(x, y, '<path d="M-80 0 L80 0 L110 80 L-110 80Z" fill="#2c3f7a" stroke="#e8b04a" stroke-width="3"/><path d="M-34 74 V20 a34 34 0 0 1 68 0 V74Z" fill="none" stroke="#e8b04a" stroke-width="3"/>'); }
  var SC = {
    /* 1 — the one who denies the Recompense: he turns his back on the scales of judgement */
    1: function () {
      return svg(T.scales(5).replace('</svg>', '') + person(150, 336, 78, "idle") );
    },
    /* 2 — he drives the orphan away: the big figure pushes, the small one is pushed off */
    2: function () {
      return svg(NIGHT + stars(40, 5, 190) + STREET + mv(person(250, 336, 84, 'walking'), 120, 0, 4, { ease: 'ease-in-out' }) + mv(person(330, 336, 40, 'idle'), 230, 0, 4, { ease: 'ease-out', delay: .6 }));
    },
    /* 3 — and does not encourage feeding the poor: an empty bowl, a hungry child, someone walks right past */
    3: function () {
      return svg(NIGHT + stars(40, 8, 190) + STREET + at(420, 336, '<path d="M-22 0 H22 q-4 16 -22 16 q-18 0 -22 -16z" fill="#8a5a30"/>') + person(360, 336, 38, 'idle') +
        mv(person(-40, 336, 86, 'walking'), 760, 0, 11, { loop: true }));
    },
    /* 4 — woe to those who pray: an empty prayer mat, the light dimming over it */
    4: function () {
      return svg(NIGHT + stars(50, 11, 200) + G(332) + mat(320, 250).replace('<g transform', '<g transform') + fadeRect('#05061a', 0, .55, 5) + mv(wisp(150, 220, 1.4, 'qv-drift', 0), 340, -10, 6, { loop: true }));
    },
    /* 5 — heedless of their prayer: the sun and moon race over the empty mat, time slipping by */
    5: function () {
      return svg('<rect width="640" height="360" fill="url(#qvDawn)"/>' + mv(sunDisc(40, 260, 34), 560, -90, 5, { ease: 'ease-in-out' }) + mv(moonDisc(40, 260, 24), 560, -70, 5, { ease: 'ease-in-out', delay: 5 }) + fadeRect('#0b1030', 0, .8, 8, 3) + G(332, '#17122e') + mat(320, 250));
    },
    /* 6 — they make a show of their deeds: one figure on a stage, glitter around him, the crowd watching */
    6: function () {
      var c = '', sp = '';
      for (var i = 0; i < 7; i++) c += person(40 + i * 62, 336, 56, 'idle');
      for (var j = 0; j < 14; j++) sp += '<circle class="qv-star" cx="' + (250 + (j * 37) % 150) + '" cy="' + (196 + (j * 23) % 70) + '" r="2.6" fill="#ffd98a" style="fill:#ffd98a;animation-delay:' + (j % 5) * .4 + 's"/>';
      return svg(NIGHT + stars(40, 14, 190) + STREET + '<rect x="262" y="290" width="116" height="40" rx="4" fill="#3a3a6a"/>' + sp + person(320, 290, 76, 'idle') + c);
    },
    /* 7 — and they withhold even small help: a closed door, a figure waits, the door stays shut */
    7: function () {
      return svg(NIGHT + stars(40, 17, 190) + STREET + '<rect x="400" y="170" width="160" height="164" fill="#2a2850"/><rect x="450" y="222" width="60" height="112" rx="4" fill="#5a4a38"/><circle cx="498" cy="282" r="4" fill="#e8b04a"/>' +
        mv(person(60, 336, 70, 'walking'), 300, 0, 6, { ease: 'ease-out' }) + at(430, 200, '<circle r="3" fill="#ffd98a"/>'));
    }
  };

  window.QMVisual.register(107, { nameEn: "Al-Maun", ayahs: AYAHS, scenes: SC });
})();
