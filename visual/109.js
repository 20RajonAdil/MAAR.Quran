/* Surah 109 — Al-Kafirun (its own Visual; independent of every other surah) */
(function () {
  var K = window.QMVisual.kit, stars = K.stars, person = K.person, wisp = K.wisp, lantern = K.lantern, skyline = K.skyline, DEFS = K.DEFS, NIGHT = K.NIGHT, DAWN = K.DAWN, svg = K.svg;
  var AYAHS = [
    {
      "n": 1,
      "g": 6208,
      "ar": "قُلۡ يَٰٓأَيُّهَا ٱلۡكَٰفِرُونَ",
      "en": "Say, \"O disbelievers"
    },
    {
      "n": 2,
      "g": 6209,
      "ar": "لَآ أَعۡبُدُ مَا تَعۡبُدُونَ",
      "en": "I do not worship what you worship"
    },
    {
      "n": 3,
      "g": 6210,
      "ar": "وَلَآ أَنتُمۡ عَٰبِدُونَ مَآ أَعۡبُدُ",
      "en": "Nor are you worshippers of what I worship"
    },
    {
      "n": 4,
      "g": 6211,
      "ar": "وَلَآ أَنَا۠ عَابِدࣱ مَّا عَبَدتُّمۡ",
      "en": "Nor will I be a worshipper of what you worship"
    },
    {
      "n": 5,
      "g": 6212,
      "ar": "وَلَآ أَنتُمۡ عَٰبِدُونَ مَآ أَعۡبُدُ",
      "en": "Nor will you be worshippers of what I worship"
    },
    {
      "n": 6,
      "g": 6213,
      "ar": "لَكُمۡ دِينُكُمۡ وَلِيَ دِينِ",
      "en": "For you is your religion, and for me is my religion"
    }
  ];


  function roads(L, R, line) {
    var ringL = L === 2 ? '<circle class="qv-pulse" cx="190" cy="205" r="62" fill="none" stroke="#ffd98a" stroke-width="3"/>' : '';
    var ringR = R === 2 ? '<circle class="qv-pulse" cx="450" cy="205" r="62" fill="none" stroke="#ffd98a" stroke-width="3"/>' : '';
    return svg(NIGHT + stars(46, 61, 180) + '<rect y="318" width="640" height="42" fill="#15152e"/>' +
      '<path d="M300 360 L196 222 L218 222 L336 360Z" fill="#2a2850"/><path d="M344 360 L430 222 L452 222 L384 360Z" fill="#2a2850"/>' +
      (line ? '<line x1="320" y1="150" x2="320" y2="344" stroke="#ffd98a" stroke-width="2" stroke-dasharray="6 9" opacity=".7"/>' : '') +
      '<g opacity="' + (L ? (L === 2 ? 1 : .8) : .3) + '">' + lantern(190, 205, 1.3) + '</g><g opacity="' + (R ? (R === 2 ? 1 : .8) : .3) + '">' + lantern(450, 205, 1.3) + '</g>' + ringL + ringR);
  }
  var SC = {
    1: function () { return roads(1, 1, false); },
    2: function () { return roads(1, 2, false); },
    3: function () { return roads(2, 1, false); },
    4: function () { return roads(1, 2, false); },
    5: function () { return roads(2, 1, false); },
    6: function () { return roads(2, 2, true); }
  };

  window.QMVisual.register(109, { nameEn: "Al-Kafirun", ayahs: AYAHS, scenes: SC });
})();
