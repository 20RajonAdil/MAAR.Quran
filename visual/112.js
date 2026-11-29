/* Surah 112 — Al-Ikhlas (its own Visual; independent of every other surah) */
(function () {
  var K = window.QMVisual.kit, stars = K.stars, person = K.person, wisp = K.wisp, lantern = K.lantern, skyline = K.skyline, DEFS = K.DEFS, NIGHT = K.NIGHT, DAWN = K.DAWN, svg = K.svg;
  var AYAHS = [
    {
      "n": 1,
      "g": 6222,
      "ar": "قُلۡ هُوَ ٱللَّهُ أَحَدٌ",
      "en": "Say, \"He is Allah, [who is] One"
    },
    {
      "n": 2,
      "g": 6223,
      "ar": "ٱللَّهُ ٱلصَّمَدُ",
      "en": "Allah, the Eternal Refuge"
    },
    {
      "n": 3,
      "g": 6224,
      "ar": "لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ",
      "en": "He neither begets nor is born"
    },
    {
      "n": 4,
      "g": 6225,
      "ar": "وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدُۢ",
      "en": "Nor is there to Him any equivalent"
    }
  ];


  function orb(cx, cy, s) { return '<g transform="translate(' + cx + ' ' + cy + ') scale(' + s + ')"><circle class="qv-pulse" r="110" fill="url(#qvGlow)"/><circle r="26" fill="#fff1c4"/></g>'; }
  var GROUND = '<rect y="330" width="640" height="30" fill="#15152e"/>';
  var SC = {
    /* One */
    1: function () { return svg(NIGHT + stars(50, 5, 200) + GROUND + orb(320, 235, 1)); },
    /* the Eternal Refuge: people gather toward the one light */
    2: function () {
      var crowd = '';
      for (var i = 0; i < 9; i++) crowd += person(60 + i * 65, 336, 62, 'idle');
      return svg(NIGHT + stars(40, 9, 190) + '<path d="M300 220 L340 220 L580 340 L60 340Z" fill="url(#qvBeam)" class="qv-pulse"/>' + GROUND + orb(320, 200, 1.1) + crowd);
    },
    /* neither begets nor is born: alone, standing apart from any line of descent */
    3: function () {
      var dots = '';
      for (var i = 0; i < 12; i++) dots += '<circle cx="' + (96 * Math.cos(i * Math.PI / 6)).toFixed(1) + '" cy="' + (96 * Math.sin(i * Math.PI / 6)).toFixed(1) + '" r="3.2" fill="#ffe3a0"/>';
      return svg(NIGHT + stars(46, 21, 200) + GROUND + orb(320, 225, 1.2) + '<g transform="translate(320 225)"><g class="qv-spin">' + dots + '</g></g>');
    },
    /* none comparable: one great light, a row of small lanterns far below it */
    4: function () {
      var row = '';
      for (var i = 0; i < 7; i++) row += lantern(70 + i * 83, 312, .55);
      return svg(NIGHT + stars(46, 33, 190) + GROUND + orb(320, 170, 1.5) + '<g opacity=".5">' + row + '</g>');
    }
  };

  window.QMVisual.register(112, { nameEn: "Al-Ikhlas", ayahs: AYAHS, scenes: SC });
})();
