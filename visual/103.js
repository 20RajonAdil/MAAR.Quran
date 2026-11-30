/* Surah 103 — Al-Asr (hand-authored story; independent of every other surah) */
(function () {
  var K = window.QMVisual.kit, stars = K.stars, person = K.person, wisp = K.wisp, lantern = K.lantern, skyline = K.skyline, DEFS = K.DEFS, NIGHT = K.NIGHT, DAWN = K.DAWN, svg = K.svg, allah = K.allah,
      mv = K.mv, fadeRect = K.fadeRect, scl = K.scl, at = K.at, sunDisc = K.sunDisc, moonDisc = K.moonDisc, cloud = K.cloud, bird = K.bird, flock = K.flock, camel = K.camel, horse = K.horse, elephant = K.elephant, ship = K.ship,
      nameplates = K.nameplates, flameShape = K.flameShape, tree = K.tree, G = K.G, T = K.THEMES;
  var AYAHS = [
    {
      "n": 1,
      "g": 6177,
      "ar": "وَٱلۡعَصۡرِ",
      "en": "By time"
    },
    {
      "n": 2,
      "g": 6178,
      "ar": "إِنَّ ٱلۡإِنسَٰنَ لَفِي خُسۡرٍ",
      "en": "Indeed, mankind is in loss"
    },
    {
      "n": 3,
      "g": 6179,
      "ar": "إِلَّا ٱلَّذِينَ ءَامَنُواْ وَعَمِلُواْ ٱلصَّٰلِحَٰتِ وَتَوَاصَوۡاْ بِٱلۡحَقِّ وَتَوَاصَوۡاْ بِٱلصَّبۡرِ",
      "en": "Except for those who have believed and done righteous deeds and advised each other to truth and advised each other to patience"
    }
  ];

  function hourglass(x, y, s, dur) {
    return at(x, y, '<path d="M-34 -60 H34 L4 0 L34 60 H-34 L-4 0Z" fill="none" stroke="#d4b26a" stroke-width="5" stroke-linejoin="round"/>' +
      scl('<path d="M-26 -52 H26 L3 -6 H-3Z" fill="#e8c878"/>', 1, .02, dur, 0.2, '50% 0%') + scl('<path d="M-30 56 H30 L8 20 H-8Z" fill="#e8c878"/>', .02, 1, dur, 0.2, '50% 100%') +
      mv('<line x1="0" y1="-4" x2="0" y2="22" stroke="#e8c878" stroke-width="3"/>', 0, 0, 1), s);
  }
  var SC = {
    /* 1 — by time: day and night race across the sky */
    1: function () {
      return svg('<rect width="640" height="360" fill="url(#qvDawn)"/>' + mv(sunDisc(30, 280, 34), 580, -110, 5, { loop: true }) + mv(moonDisc(30, 280, 24), 580, -90, 5, { loop: true, delay: 2.5 }) +
        '<rect width="640" height="360" fill="#0b1030" class="qv-fadeto" style="opacity:0;--to:.75;--dur:2.5s;animation-iteration-count:infinite;animation-direction:alternate"/>' + stars(30, 5, 160) + G(332, '#17122e') + skyline(336, '#1b1836'));
    },
    /* 2 — mankind is in loss: people walk on while the sand runs out */
    2: function () {
      var a = '';
      for (var i = 0; i < 6; i++) a += person(i * 70, 336, 58, 'walking');
      return svg(NIGHT + stars(40, 9, 190) + G(334) + hourglass(320, 210, 1.1, 7) + mv(a, 760, 0, 16, { loop: true }) );
    },
    /* 3 — except those who believe, do good, and advise one another to truth and to patience: friends come together */
    3: function () {
      var sp = '';
      for (var j = 0; j < 16; j++) sp += '<circle class="qv-star" cx="' + (210 + (j * 41) % 220) + '" cy="' + (210 + (j * 29) % 90) + '" r="2.8" style="fill:#ffd98a;animation-delay:' + (j % 5) * .4 + 's"/>';
      return svg(NIGHT + stars(50, 13, 190) + G(334) + mv(person(120, 336, 78, 'walking'), 110, 0, 4, { ease: 'ease-out' }) + mv(person(520, 336, 78, 'walking'), -110, 0, 4, { ease: 'ease-out' }) +
        mv(person(30, 336, 70, 'walking'), 160, 0, 6, { ease: 'ease-out', delay: 1 }) + mv(person(610, 336, 70, 'walking'), -160, 0, 6, { ease: 'ease-out', delay: 1 }) + sp);
    }
  };

  window.QMVisual.register(103, { nameEn: "Al-Asr", ayahs: AYAHS, scenes: SC });
})();
