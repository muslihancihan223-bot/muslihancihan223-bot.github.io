/* Originals arcade cercevesi: tuval boyutu, skor/rekor, baslat/bitti ekrani */
window.ARC = function (opt) {
  var cv = document.getElementById("c"), x = cv.getContext("2d"), W, H, dpr, st = "menu", score = 0, last = 0;
  var best = OG.best(opt.key);
  var over = document.getElementById("over"), oT = document.getElementById("oT"), oP = document.getElementById("oP"), btn = document.getElementById("play");
  function size() {
    dpr = window.devicePixelRatio || 1;
    var bar = document.querySelector(".og-bar"), top = bar ? bar.offsetHeight : 0;
    W = Math.min(innerWidth, opt.maxW || 520); H = innerHeight - top - 4;
    if (opt.aspect) H = Math.min(H, W * opt.aspect);
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + "px"; cv.style.height = H + "px";
    x.setTransform(dpr, 0, 0, dpr, 0, 0); if (opt.resize) opt.resize(W, H);
  }
  var api = {
    x: x, get W() { return W; }, get H() { return H; }, get score() { return score; },
    add: function (n) { score += n; },
    set: function (n) { score = n; },
    end: function (msg) {
      if (st !== "play") return; st = "over"; best = OG.best(opt.key, score);
      OG.beep(170, .3, "sawtooth", .05); OG.buzz(50);
      oT.textContent = msg || OG.t("Oyun bitti", "Game over");
      oP.innerHTML = OG.t("Skor: ", "Score: ") + "<b>" + score + "</b><br>" + OG.t("Rekor: ", "Best: ") + best +
        (score >= best && score > 0 ? OG.t(" 🏆 yeni!", " 🏆 new!") : "");
      btn.textContent = OG.t("Tekrar oyna", "Play again"); over.classList.add("on");
    },
    text: function (t, px, py, s, c, al) { x.font = "800 " + s + "px system-ui,sans-serif"; x.textAlign = al || "center"; x.fillStyle = c || "#fff"; x.fillText(t, px, py); }
  };
  function start() { score = 0; st = "play"; over.classList.remove("on"); opt.reset(api); }
  btn.onclick = start;
  oT.textContent = opt.title; oP.innerHTML = opt.help + "<br><br>" + OG.t("Rekor: ", "Best: ") + best; btn.textContent = OG.t("Oyna", "Play");
  function loop(t) {
    var dt = Math.min(0.033, (t - last) / 1000 || 0); last = t;
    x.clearRect(0, 0, W, H);
    if (st === "play") opt.update(api, dt);
    opt.draw(api, st);
    if (st === "play") api.text(String(score), W / 2, 46, 38, "rgba(255,255,255,.9)");
    requestAnimationFrame(loop);
  }
  window.addEventListener("resize", size); size(); opt.reset(api); requestAnimationFrame(loop);
  return api;
};
