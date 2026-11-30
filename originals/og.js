/* HemenOyna Originals: ortak yardimcilar (dil, rekor, ses, ust bar) */
(function () {
  var tr = (navigator.language || "tr").toLowerCase().indexOf("tr") === 0;
  if (/[?&]lang=en/.test(location.search)) tr = false;
  if (/[?&]lang=tr/.test(location.search)) tr = true;
  var ctx = null;
  function ac() {
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ctx = null; } }
    return ctx;
  }
  window.OG = {
    tr: tr,
    t: function (trs, ens) { return tr ? trs : ens; },
    best: function (key, val) {
      try {
        var k = "og_best_" + key, cur = +(localStorage.getItem(k) || 0);
        if (val !== undefined && val > cur) { localStorage.setItem(k, val); cur = val; }
        return cur;
      } catch (e) { return val || 0; }
    },
    save: function (key, obj) { try { localStorage.setItem("og_" + key, JSON.stringify(obj)); } catch (e) {} },
    load: function (key) { try { return JSON.parse(localStorage.getItem("og_" + key) || "null"); } catch (e) { return null; } },
    beep: function (f, d, type, vol) {
      var c = ac(); if (!c) return;
      try {
        var o = c.createOscillator(), g = c.createGain();
        o.type = type || "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(vol || 0.08, c.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + (d || 0.12));
        o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + (d || 0.12));
      } catch (e) {}
    },
    buzz: function (ms) { try { navigator.vibrate && navigator.vibrate(ms || 15); } catch (e) {} },
    bar: function (title) {
      var b = document.createElement("div");
      b.className = "og-bar";
      b.innerHTML = '<a href="/originals/' + (tr ? "" : "?lang=en") + '" class="og-back">‹ ' + (tr ? "Oyunlar" : "Games") +
        '</a><b>' + title + '</b><a class="og-home" href="/' + (tr ? "" : "en/") + '">Hemen<i>Oyna</i></a>';
      document.body.insertBefore(b, document.body.firstChild);
    }
  };
})();
