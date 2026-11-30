/* HemenOyna platform katmani: oyna ekrani, begen/favori/tam ekran/paylas, son oynananlar, Oyunlarim, alt menu */
(function () {
  var P = location.pathname;
  var LM = P.match(/^\/(en|es|pt|de|fr|ru|it|id|pl|zh|hi|ja|ar|fa)\//);
  var L = LM ? LM[1] : "tr";
  var S = {
    tr: { play: "▶ Oyna", like: "Beğen", fav: "Favori", favd: "Favorilerde", full: "Tam ekran", share: "Paylaş", copied: "Bağlantı kopyalandı", liked: "Beğendin 👍", saved: "Favorilere eklendi ⭐",
          home: "Ana sayfa", search: "Ara", mine: "Oyunlarım", orig: "Bizim", recent: "Kaldığın yerden devam et", favs: "Favorilerin", all: "Tümü", empty: "Henüz oyun oynamadın. Bir oyun seç, burada görünsün!" },
    en: { play: "▶ Play now", like: "Like", fav: "Favorite", favd: "Favorited", full: "Fullscreen", share: "Share", copied: "Link copied", liked: "Liked 👍", saved: "Added to favorites ⭐",
          home: "Home", search: "Search", mine: "My games", orig: "Originals", recent: "Continue playing", favs: "Your favorites", all: "All", empty: "No games played yet. Pick a game and it will show up here!" }
  };
  var T = S[L] || S.en;
  var pre = L === "tr" ? "" : "/" + L;
  function get(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function toast(m) {
    var t = document.querySelector(".ho-toast");
    if (!t) { t = document.createElement("div"); t.className = "ho-toast"; document.body.appendChild(t); }
    t.textContent = m; t.classList.add("on"); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("on"); }, 1600);
  }
  function esc(s) { return String(s || "").replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function cardHTML(g) {
    return '<a class="card" href="' + esc(g.u) + '"><img loading="lazy" src="' + esc(g.i) + '" alt="' + esc(g.n) + '"><span>' + esc(g.n) + "</span></a>";
  }

  // liste sayfalari (kategori/arama/turkce): mobilde yatay degil izgara
  if (/\/(kategori|category|ara|search|turkce|oyunlarim|my-games)\//.test(P)) document.body.classList.add("ho-list");

  // ust bar: profil / Oyunlarim kisayolu
  var hdr = document.querySelector("header");
  if (hdr && !hdr.querySelector(".ho-me")) {
    var me = document.createElement("a"); me.className = "ho-me"; me.href = "/oyunlarim/" + (L === "tr" ? "" : "?l=" + L); me.title = T.mine; me.textContent = "★";
    hdr.appendChild(me);
  }

  // oyun sayfasi
  var fr = document.querySelector("main iframe.game");
  if (fr) {
    var h1 = document.querySelector("main h1");
    var og = document.querySelector('meta[property="og:image"]');
    var name = (h1 ? h1.textContent : document.title).replace(/\s+(Oyna|Play|Jugar|Jogar|Spielen|Jouer|Играть|Gioca|Main|Graj)$/i, "").trim();
    var img = og ? og.content : "";
    var game = { u: P, n: name, i: img };
    var stage = document.createElement("div"); stage.className = "ho-stage" + (fr.classList.contains("v") ? " v" : "");
    fr.parentNode.insertBefore(stage, fr);
    var src = fr.getAttribute("src"); fr.removeAttribute("src"); fr.removeAttribute("loading"); stage.appendChild(fr);
    var cov = document.createElement("div"); cov.className = "ho-cover";
    cov.innerHTML = '<div class="bg" style="background-image:url(\'' + esc(img) + '\')"></div>' + (img ? '<img src="' + esc(img) + '" alt="">' : "") +
      "<b>" + esc(name) + '</b><button class="ho-play">' + T.play + "</button>";
    stage.appendChild(cov);
    function start() {
      fr.src = src; cov.remove();
      var r = get("ho_recent", []).filter(function (x) { return x.u !== game.u; }); r.unshift(game); put("ho_recent", r.slice(0, 30));
    }
    cov.addEventListener("click", start);
    // eylem cubugu
    var likes = get("ho_likes", {}), favs = get("ho_favs", []);
    var isFav = favs.some(function (x) { return x.u === game.u; });
    var bar = document.createElement("div"); bar.className = "ho-act";
    bar.innerHTML = '<button data-a="like" class="' + (likes[P] ? "on" : "") + '">👍 <em>' + T.like + '</em></button>' +
      '<button data-a="fav" class="' + (isFav ? "on" : "") + '">⭐ <em>' + (isFav ? T.favd : T.fav) + "</em></button>" +
      '<button data-a="full">⛶ <em>' + T.full + '</em></button><button data-a="share">↗ <em>' + T.share + "</em></button>";
    stage.parentNode.insertBefore(bar, stage.nextSibling);
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return; var a = b.getAttribute("data-a");
      if (a === "like") { likes = get("ho_likes", {}); if (likes[P]) delete likes[P]; else { likes[P] = 1; toast(T.liked); } put("ho_likes", likes); b.classList.toggle("on", !!likes[P]); }
      if (a === "fav") {
        favs = get("ho_favs", []); var i = favs.findIndex(function (x) { return x.u === game.u; });
        if (i >= 0) favs.splice(i, 1); else { favs.unshift(game); toast(T.saved); }
        put("ho_favs", favs.slice(0, 100)); b.classList.toggle("on", i < 0); b.querySelector("em").textContent = i < 0 ? T.favd : T.fav;
      }
      if (a === "full") { if (!fr.src || fr.src === location.href) start(); var el = stage; (el.requestFullscreen || el.webkitRequestFullscreen || function () {}).call(el); }
      if (a === "share") {
        var url = location.origin + P + "?src=paylas";
        if (navigator.share) navigator.share({ title: name, url: url }).catch(function () {});
        else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast(T.copied); });
      }
    });
  }

  // ana sayfa: son oynananlar + favoriler satiri
  var isHome = P === "/" || P === pre + "/";
  var main = document.querySelector("main");
  if (isHome && main) {
    var rec = get("ho_recent", []), fv = get("ho_favs", []);
    var h1el = main.querySelector(":scope > h1"); var anchor = h1el ? h1el.nextSibling : main.firstChild;
    [[T.recent, rec], [T.favs, fv]].forEach(function (row) {
      if (!row[1].length) return;
      var h = document.createElement("h2"); h.className = "ho-row"; h.innerHTML = esc(row[0]) + ' <small><a href="/oyunlarim/' + (L === "tr" ? "" : "?l=" + L) + '">' + T.all + " ›</a></small>";
      var g = document.createElement("div"); g.className = "grid"; g.innerHTML = row[1].slice(0, 12).map(cardHTML).join("");
      main.insertBefore(h, anchor); main.insertBefore(g, anchor);
    });
  }

  // Oyunlarim sayfasi
  var mineBox = document.getElementById("ho-mine");
  if (mineBox) {
    var ql = (location.search.match(/[?&]l=([a-z]{2})/) || [])[1]; if (ql && S[ql]) T = S[ql]; else if (ql) T = S.en;
    var r2 = get("ho_recent", []), f2 = get("ho_favs", []), html = "";
    if (f2.length) html += "<h2>⭐ " + esc(T.favs) + '</h2><div class="grid">' + f2.map(cardHTML).join("") + "</div>";
    if (r2.length) html += "<h2>🕹️ " + esc(T.recent) + '</h2><div class="grid">' + r2.map(cardHTML).join("") + "</div>";
    mineBox.innerHTML = html || '<p class="desc">' + esc(T.empty) + "</p>";
    document.title = T.mine + " | HemenOyna";
    var hh = document.querySelector("main h1"); if (hh) hh.textContent = T.mine;
  }

  // alt menu
  if (!document.querySelector(".ho-nav")) {
    var nav = document.createElement("nav"); nav.className = "ho-nav";
    var items = [[pre + "/", "🏠", T.home], [L === "tr" ? "/ara/" : pre + "/search/", "🔍", T.search], ["/oyunlarim/" + (L === "tr" ? "" : "?l=" + L), "⭐", T.mine], ["/originals/" + (L === "tr" ? "" : "?lang=en"), "🎮", T.orig]];
    nav.innerHTML = items.map(function (it) {
      var on = (it[0].split("?")[0] === P) ? " on" : "";
      return '<a class="' + on + '" href="' + it[0] + '"><span>' + it[1] + "</span>" + esc(it[2]) + "</a>";
    }).join("");
    document.body.appendChild(nav);
  }
})();
