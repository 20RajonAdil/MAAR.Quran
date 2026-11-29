/* Surah 108 — Al-Kawthar (its own Visual; independent of every other surah) */
(function () {
  var K = window.QMVisual.kit, stars = K.stars, person = K.person, wisp = K.wisp, lantern = K.lantern, skyline = K.skyline, DEFS = K.DEFS, NIGHT = K.NIGHT, DAWN = K.DAWN, svg = K.svg;
  var AYAHS = [
    {
      "n": 1,
      "g": 6205,
      "ar": "إِنَّآ أَعۡطَيۡنَٰكَ ٱلۡكَوۡثَرَ",
      "en": "Indeed, We have granted you, [O Muhammad], al-Kawthar"
    },
    {
      "n": 2,
      "g": 6206,
      "ar": "فَصَلِّ لِرَبِّكَ وَٱنۡحَرۡ",
      "en": "So pray to your Lord and sacrifice [to Him alone]"
    },
    {
      "n": 3,
      "g": 6207,
      "ar": "إِنَّ شَانِئَكَ هُوَ ٱلۡأَبۡتَرُ",
      "en": "Indeed, your enemy is the one cut off"
    }
  ];


  var RIVER = 'M-20 340 C 150 300, 250 250, 330 210 S 520 180, 660 190';
  var SC = {
    /* abundance: a river of light across the night */
    1: function () {
      return svg(NIGHT + stars(70, 13, 170) + '<rect y="336" width="640" height="24" fill="#15152e"/>' +
        '<path d="' + RIVER + '" fill="none" stroke="#5ea8ff" stroke-width="46" stroke-linecap="round" opacity=".35" filter="url(#qvBlur)"/>' +
        '<path d="' + RIVER + '" fill="none" stroke="#cfe8ff" stroke-width="6" stroke-linecap="round" class="qv-flow"/>' +
        '<path d="M-20 356 C 150 318, 250 270, 330 232 S 520 204, 660 214" fill="none" stroke="#9cc9ff" stroke-width="3" stroke-linecap="round" class="qv-flow" style="animation-duration:3.2s"/>');
    },
    /* pray to your Lord: an empty prayer mat with its lamps lit */
    2: function () {
      return svg(NIGHT + stars(40, 27, 170) + '<rect y="336" width="640" height="24" fill="#15152e"/>' +
        '<path d="M200 205 L440 205 L530 332 L110 332Z" fill="#2c3f7a" stroke="#e8b04a" stroke-width="3"/>' +
        '<path d="M268 322 V258 a52 52 0 0 1 104 0 V322Z" fill="none" stroke="#e8b04a" stroke-width="3"/>' +
        lantern(70, 260, 1.4) + lantern(570, 260, 1.4));
    },
    /* the one cut off: a bare branch letting go its leaves, while the light still flows */
    3: function () {
      var leaves = '';
      [[150, 210], [200, 190], [175, 245], [235, 225], [130, 255]].forEach(function (p, i) { leaves += '<ellipse class="qv-fall" cx="' + p[0] + '" cy="' + p[1] + '" rx="8" ry="4.5" fill="#8a6a3a" style="animation-delay:' + (i * .7) + 's"/>'; });
      return svg(NIGHT + stars(40, 45, 170) + '<rect y="336" width="640" height="24" fill="#15152e"/>' +
        '<path d="M520 340 C 540 290, 560 250, 590 215 S 640 195, 660 192" fill="none" stroke="#cfe8ff" stroke-width="5" class="qv-flow"/>' +
        '<g stroke="#4a3d2a" stroke-width="9" stroke-linecap="round" fill="none"><path d="M185 336 V230"/><path d="M185 262 L140 220" stroke-width="6"/><path d="M185 250 L232 208" stroke-width="6"/><path d="M185 285 L240 250" stroke-width="5"/></g>' + leaves);
    }
  };

  window.QMVisual.register(108, { nameEn: "Al-Kawthar", ayahs: AYAHS, scenes: SC });
})();
