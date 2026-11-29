/* Surah 111 — Al-Masad (its own Visual; independent of every other surah) */
(function () {
  var K = window.QMVisual.kit, stars = K.stars, person = K.person, wisp = K.wisp, lantern = K.lantern, skyline = K.skyline, DEFS = K.DEFS, NIGHT = K.NIGHT, DAWN = K.DAWN, svg = K.svg;
  var AYAHS = [
    {
      "n": 1,
      "g": 6217,
      "ar": "تَبَّتۡ يَدَآ أَبِي لَهَبࣲ وَتَبَّ",
      "en": "May the hands of Abu Lahab be ruined, and ruined is he"
    },
    {
      "n": 2,
      "g": 6218,
      "ar": "مَآ أَغۡنَىٰ عَنۡهُ مَالُهُۥ وَمَا كَسَبَ",
      "en": "His wealth will not avail him or that which he gained"
    },
    {
      "n": 3,
      "g": 6219,
      "ar": "سَيَصۡلَىٰ نَارࣰ ا ذَاتَ لَهَبࣲ‏",
      "en": "He will [enter to] burn in a Fire of [blazing] flame"
    },
    {
      "n": 4,
      "g": 6220,
      "ar": "وَٱمۡرَأَتُهُۥ حَمَّالَةَ ٱلۡحَطَبِ",
      "en": "And his wife [as well] - the carrier of firewood"
    },
    {
      "n": 5,
      "g": 6221,
      "ar": "فِي جِيدِهَا حَبۡلࣱ مِّن مَّسَدِۭ",
      "en": "Around her neck is a rope of [twisted] fiber"
    }
  ];


  var DUSK = '<rect width="640" height="360" fill="#241a3a"/>';
  var SAND = '<rect y="320" width="640" height="40" fill="#3a2d3f"/>';
  function flame(x, s, d) {
    return '<g transform="translate(' + x + ' 338) scale(' + s + ')"><g class="qv-flame" style="animation-delay:' + d + 's">' +
      '<path d="M0 0 C -34 -44 -12 -78 0 -122 C 12 -78 34 -44 0 0Z" fill="#ff7a1a"/><path d="M0 0 C -16 -24 -6 -44 0 -66 C 6 -44 16 -24 0 0Z" fill="#ffd46a"/></g></g>';
  }
  var SC = {
    /* ruined: a tower comes down block by block */
    1: function () {
      var b = '';
      for (var i = 0; i < 6; i++) b += '<g class="qv-fall" style="animation-delay:' + ((5 - i) * .5 + .4) + 's"><rect x="290" y="' + (320 - (i + 1) * 34) + '" width="60" height="32" fill="#8a7864" stroke="#5a4a3c" stroke-width="2"/></g>';
      return svg(DUSK + stars(24, 5, 150) + SAND + b);
    },
    /* his wealth will not avail him: coins slip away */
    2: function () {
      var c = '', r = 7;
      for (var i = 0; i < 18; i++) { r = (r * 9301 + 49297) % 233280; var x = 110 + (r / 233280) * 420; r = (r * 9301 + 49297) % 233280; var y = 240 + (r / 233280) * 80; c += '<g class="qv-fall" style="animation-delay:' + ((i % 6) * .5 + .3) + 's"><circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="13" fill="#ffd27a" stroke="#c99a2e" stroke-width="3"/></g>'; }
      return svg(DUSK + stars(24, 8, 150) + SAND + c);
    },
    /* a Fire of blazing flame */
    3: function () {
      return svg('<rect width="640" height="360" fill="#1a0a12"/><circle class="qv-pulse" cx="320" cy="300" r="210" fill="url(#qvGlow)"/>' + SAND +
        flame(150, 1, 0) + flame(240, 1.35, .3) + flame(320, 1.7, .1) + flame(400, 1.35, .5) + flame(490, 1, .2));
    },
    /* the carrier of firewood: a bundle of dry branches */
    4: function () {
      var sticks = '';
      for (var i = -5; i <= 5; i++) sticks += '<line x1="320" y1="330" x2="' + (320 + i * 24) + '" y2="' + (200 + Math.abs(i) * 6) + '" stroke="#6b4a2a" stroke-width="7" stroke-linecap="round"/>';
      return svg(DUSK + stars(24, 12, 150) + SAND + sticks + '<ellipse cx="320" cy="296" rx="52" ry="9" fill="none" stroke="#b78a4a" stroke-width="7"/>' + flame(470, .8, 0));
    },
    /* a rope of palm fibre around her neck: a twisted rope, drawn alone */
    5: function () {
      return svg(DUSK + stars(24, 15, 150) + SAND +
        '<ellipse cx="320" cy="235" rx="112" ry="52" fill="none" stroke="#b78a4a" stroke-width="16"/>' +
        '<ellipse cx="320" cy="235" rx="112" ry="52" fill="none" stroke="#6b4a2a" stroke-width="16" stroke-dasharray="7 13"/>' + flame(320, .7, 0));
    }
  };

  window.QMVisual.register(111, { nameEn: "Al-Masad", ayahs: AYAHS, scenes: SC });
})();
