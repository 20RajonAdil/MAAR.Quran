/* Surah 110 — An-Nasr (its own Visual; independent of every other surah) */
(function () {
  var K = window.QMVisual.kit, stars = K.stars, person = K.person, wisp = K.wisp, lantern = K.lantern, skyline = K.skyline, DEFS = K.DEFS, NIGHT = K.NIGHT, DAWN = K.DAWN, svg = K.svg;
  var AYAHS = [
    {
      "n": 1,
      "g": 6214,
      "ar": "إِذَا جَآءَ نَصۡرُ ٱللَّهِ وَٱلۡفَتۡحُ",
      "en": "When the victory of Allah has come and the conquest"
    },
    {
      "n": 2,
      "g": 6215,
      "ar": "وَرَأَيۡتَ ٱلنَّاسَ يَدۡخُلُونَ فِي دِينِ ٱللَّهِ أَفۡوَاجࣰ ا",
      "en": "And you see the people entering into the religion of Allah in multitudes"
    },
    {
      "n": 3,
      "g": 6216,
      "ar": "فَسَبِّحۡ بِحَمۡدِ رَبِّكَ وَٱسۡتَغۡفِرۡهُۚ إِنَّهُۥ كَانَ تَوَّابَۢا",
      "en": "Then exalt [Him] with praise of your Lord and ask forgiveness of Him. Indeed, He is ever Accepting of repentance"
    }
  ];


  var GROUND = '<rect y="336" width="640" height="24" fill="#15152e"/>';
  function wall() {
    return '<rect x="150" y="150" width="340" height="190" fill="#1b1836"/>' +
      '<path d="M250 340 V230 A70 70 0 0 1 390 230 V340Z" fill="#ffdc8a"/>' +
      '<circle class="qv-pulse" cx="320" cy="270" r="120" fill="url(#qvGlow)"/>';
  }
  function doors(cls, shift) {
    var dl = shift ? 'transform="translate(-70 0)"' : '', dr = shift ? 'transform="translate(70 0)"' : '';
    return '<g ' + dl + '><g class="' + (cls ? cls + 'L' : '') + '"><path d="M250 340 V230 A70 70 0 0 1 320 160 V340Z" fill="#6b4a2a"/></g></g>' +
           '<g ' + dr + '><g class="' + (cls ? cls + 'R' : '') + '"><path d="M320 160 A70 70 0 0 1 390 230 V340 H320Z" fill="#6b4a2a"/></g></g>';
  }
  var SC = {
    /* the victory and the conquest: the gates open onto the light */
    1: function () { return svg(DAWN + stars(10, 3, 80) + GROUND + wall() + doors('qv-door')); },
    /* people entering in multitudes */
    2: function () {
      var L = '', R = '';
      for (var i = 0; i < 6; i++) { L += person(20 + i * 36, 336, 66, 'walking'); R += person(620 - i * 36, 336, 66, 'walking'); }
      return svg(DAWN + GROUND + wall() + doors('', true) +
        '<g class="qv-inL">' + L + '</g><g class="qv-inR">' + R + '</g>');
    },
    /* exalt with praise and ask forgiveness: a quiet night, light rising */
    3: function () {
      var motes = '';
      [250, 290, 330, 370, 410].forEach(function (x, i) { motes += '<circle class="qv-rise" cx="' + x + '" cy="' + (230 - (i % 2) * 14) + '" r="3.5" fill="#ffe3a0" style="animation-delay:' + (i * .6) + 's"/>'; });
      return svg(NIGHT + stars(60, 14, 200) + GROUND + '<path d="M556 60 a38 38 0 1 0 28 62 a30 30 0 1 1 -28 -62z" fill="#f1e6bf"/>' + lantern(320, 262, 2.2) + motes);
    }
  };

  window.QMVisual.register(110, { nameEn: "An-Nasr", ayahs: AYAHS, scenes: SC });
})();
