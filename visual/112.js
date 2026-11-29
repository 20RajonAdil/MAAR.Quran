/* Surah 112 — Al-Ikhlas (its own Visual; independent of every other surah) */
(function () {
  var K = window.QMVisual.kit, stars = K.stars, person = K.person, wisp = K.wisp, lantern = K.lantern, skyline = K.skyline, DEFS = K.DEFS, NIGHT = K.NIGHT, DAWN = K.DAWN, svg = K.svg, allah = K.allah;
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


  var GROUND = '<rect y="330" width="640" height="30" fill="#15152e"/>';
  var SC = {
    /* Allah, One */
    1: function () { return svg(NIGHT + stars(50, 5, 200) + GROUND + allah(320, 232, 120)); },
    /* the Eternal Refuge: people gather, only the word above */
    2: function () {
      var crowd = '';
      for (var i = 0; i < 9; i++) crowd += person(60 + i * 65, 336, 62, 'idle');
      return svg(NIGHT + stars(40, 9, 190) + GROUND + crowd + allah(320, 205, 112));
    },
    /* neither begets nor is born */
    3: function () { return svg(NIGHT + stars(70, 21, 210) + GROUND + allah(320, 232, 120)); },
    /* none comparable to Him */
    4: function () { return svg(NIGHT + stars(46, 33, 200) + GROUND + allah(320, 232, 120)); }
  };

  window.QMVisual.register(112, { nameEn: "Al-Ikhlas", ayahs: AYAHS, scenes: SC });
})();
