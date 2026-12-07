/* Decision Lab: four small instruments, each tied to a decision from one of my projects.
   1. fx     - two-smoother crossover backtest on the real USD/CAD series (assets/data/usdcad.json)
   2. crime  - coefficient explorer over the published tables of the SF crime paper
   3. queue  - review-queue cutoff on simulated cases (the real data is confidential)
   4. ab     - A/B test sizing from the standard two-proportion formulas
   No libraries. Every chart is plain SVG with a hover layer and a table fallback. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var root = document.getElementById("lab");
  if (!root) return;
  var BASE = root.getAttribute("data-base") || "";
  var ZH = root.getAttribute("data-lang") === "zh";
  function L(en, zh) { return ZH ? zh : en; }

  /* ---------- helpers ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function s(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }
  function fmt(v, d) { return v.toFixed(d == null ? 2 : d); }
  function pct(v, d) { return (v * 100).toFixed(d == null ? 1 : d) + "%"; }
  function signed(v, d) { return (v >= 0 ? "+" : "−") + Math.abs(v).toFixed(d == null ? 2 : d); }
  function comma(v) { return Math.round(v).toLocaleString("en-US"); }
  function niceTicks(lo, hi, n) {
    var span = hi - lo, step = Math.pow(10, Math.floor(Math.log10(span / n)));
    var err = span / n / step;
    if (err >= 7.5) step *= 10; else if (err >= 3.5) step *= 5; else if (err >= 1.5) step *= 2;
    var out = [], v = Math.ceil(lo / step) * step;
    for (; v <= hi + 1e-12; v += step) out.push(Math.abs(v) < 1e-12 ? 0 : v);
    return out;
  }

  function widthOf(svg) {
    var w = svg.getBoundingClientRect().width || 720;
    return Math.round(Math.min(720, Math.max(300, w)));
  }
  var redraws = [], rzT = null, lastW = window.innerWidth;
  window.addEventListener("resize", function () {
    if (window.innerWidth === lastW) return;
    lastW = window.innerWidth; clearTimeout(rzT);
    rzT = setTimeout(function () { redraws.forEach(function (f) { f(); }); }, 150);
  });

  var tip = document.createElement("div");
  tip.className = "lab-tip"; tip.setAttribute("role", "status"); tip.hidden = true;
  document.body.appendChild(tip);
  function showTip(html, x, y) {
    tip.innerHTML = html; tip.hidden = false;
    var w = tip.offsetWidth, h = tip.offsetHeight, vw = document.documentElement.clientWidth;
    var left = Math.min(Math.max(8, x + 14), vw - w - 8), top = y - h - 12;
    if (top < 8) top = y + 16;
    tip.style.left = left + window.scrollX + "px"; tip.style.top = top + window.scrollY + "px";
  }
  function hideTip() { tip.hidden = true; }

  function seg(group, onPick) {
    $$("button", group).forEach(function (b) {
      b.addEventListener("click", function () {
        $$("button", group).forEach(function (o) { o.classList.toggle("is-on", o === b); o.setAttribute("aria-pressed", o === b); });
        onPick(b.getAttribute("data-v"));
      });
    });
  }
  function setSeg(group, v) {
    $$("button", group).forEach(function (o) { var on = o.getAttribute("data-v") === String(v); o.classList.toggle("is-on", on); o.setAttribute("aria-pressed", on); });
  }

  /* ======================================================================
     1. FX: two-smoother crossover on USD/CAD, a faithful port of the notebook
     ====================================================================== */
  var FX = {};
  FX.backtest = function (C, a, b, x, decel, costBps, wantCurve) {
    var n = C.length, f = new Float64Array(n), sl = new Float64Array(n), pos = new Int8Array(n);
    f[0] = sl[0] = C[0];
    for (var t = 1; t < n; t++) { f[t] = (1 - a) * f[t - 1] + a * C[t]; sl[t] = (1 - b) * sl[t - 1] + b * C[t]; }
    var cur = 0;
    for (t = 1; t < n; t++) {
      var nw = cur;
      if (f[t - 1] <= sl[t - 1] && f[t] > sl[t] + x) nw = 1;
      else if (f[t - 1] >= sl[t - 1] && f[t] < sl[t] - x) nw = -1;
      if (decel && t > 1) {
        var d = sl[t] - sl[t - 1];
        if (cur === 1 && d < 0) nw = 0;
        if (cur === -1 && d > 0) nw = 0;
      }
      pos[t] = nw; cur = nw;
    }
    var cost = costBps / 10000, sr = new Float64Array(n), sum = 0, sum2 = 0, eq = 1;
    var curve = wantCurve ? new Float64Array(n) : null;
    if (curve) curve[0] = 1;
    for (t = 1; t < n; t++) {
      var r = pos[t - 1] * (C[t] / C[t - 1] - 1);
      if (cost) r -= cost * Math.abs(pos[t - 1] - (t > 1 ? pos[t - 2] : 0));
      sr[t] = r; sum += r; eq *= 1 + r;
      if (curve) curve[t] = eq;
    }
    var m = n - 1, mean = sum / m;
    for (t = 1; t < n; t++) sum2 += (sr[t] - mean) * (sr[t] - mean);
    var sd = Math.sqrt(sum2 / (m - 1)), ann = Math.pow(1 + mean, 252) - 1, vol = sd * Math.sqrt(252);
    // trade-level: a trade closes when the position goes flat or flips; its return is the summed daily return
    var trades = 0, wins = 0, side = 0, acc = 0;
    for (t = 0; t < n; t++) {
      if (side === 0) { if (pos[t] !== 0) { side = pos[t]; acc = 0; } }
      else {
        acc += sr[t];
        if (pos[t] === 0 || pos[t] !== side) { trades++; if (acc > 0) wins++; side = pos[t]; acc = 0; }
      }
    }
    return { sharpe: vol ? ann / vol : 0, total: eq - 1, ann: ann, vol: vol, trades: trades, hit: trades ? wins / trades : 0, curve: curve };
  };

  FX.ALPHAS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (i) { return i * 5 / 100; });
  FX.BETAS = [1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return i / 10; });

  FX.init = function (data) {
    var C = new Float64Array(data.close.length), T = new Float64Array(data.close.length);
    var d0 = Date.parse(data.start + "T00:00:00Z"), day = 0;
    for (var i = 0; i < C.length; i++) { C[i] = data.close[i] / 10000; day += data.gap[i]; T[i] = d0 + day * 864e5; }
    FX.C = C; FX.T = T;
    var st = { ai: 4, bi: 6, x: 0, decel: false, cost: 0 };   // alpha 0.20, beta 0.60: the report's best
    var box = $("#fx");
    var aIn = $("#fx-a", box), bIn = $("#fx-b", box), cIn = $("#fx-cost", box);

    function alpha() { return FX.ALPHAS[st.ai - 1]; }
    function beta() { return FX.BETAS[st.bi - 1]; }
    function sync() {
      aIn.value = st.ai; bIn.value = st.bi; cIn.value = st.cost * 2;
      $("#fx-a-v", box).textContent = fmt(alpha(), 2);
      $("#fx-b-v", box).textContent = fmt(beta(), 2);
      $("#fx-cost-v", box).textContent = st.cost ? fmt(st.cost, 1) + " bp" : L("none", "无");
      $("#fx-decel", box).checked = st.decel;
      setSeg($("#fx-buf", box), st.x);
      $$("[data-preset]", box).forEach(function (b) {
        var p = b.getAttribute("data-preset").split(",");
        b.classList.toggle("is-on", +p[0] === st.ai && +p[1] === st.bi && !st.x && !st.decel && !st.cost);
      });
    }
    aIn.addEventListener("input", function () {
      st.ai = +aIn.value;
      if (alpha() >= beta() - 1e-9) st.bi = Math.min(8, Math.floor(alpha() * 10 + 1e-9) + 1);
      if (alpha() >= beta() - 1e-9) st.ai = Math.round((beta() - 0.05) / 0.05);
      run(false);
    });
    bIn.addEventListener("input", function () {
      st.bi = +bIn.value;
      if (alpha() >= beta() - 1e-9) st.ai = Math.max(1, Math.round((beta() - 0.05) / 0.05));
      run(false);
    });
    cIn.addEventListener("input", function () { st.cost = +cIn.value / 2; run(true); });
    seg($("#fx-buf", box), function (v) { st.x = +v; run(true); });
    $("#fx-decel", box).addEventListener("change", function (e) { st.decel = e.target.checked; run(true); });
    $$("[data-preset]", box).forEach(function (b) {
      b.addEventListener("click", function () {
        var p = b.getAttribute("data-preset").split(",");
        st.ai = +p[0]; st.bi = +p[1]; st.x = 0; st.decel = false; st.cost = 0; run(true);
      });
    });

    var grid = null;
    function run(regrid) {
      sync();
      var r = FX.backtest(C, alpha(), beta(), st.x, st.decel, st.cost, true);
      var hold = C[C.length - 1] / C[0] - 1;
      $("#fx-sharpe", box).textContent = fmt(r.sharpe, 2);
      $("#fx-total", box).textContent = signed(r.total * 100, 0) + "%";
      $("#fx-trades", box).textContent = comma(r.trades);
      $("#fx-hit", box).textContent = pct(r.hit, 1);
      var note = "";
      if (st.cost) {
        var r0 = FX.backtest(C, alpha(), beta(), st.x, st.decel, 0, false);
        note = L("Before costs: Sharpe " + fmt(r0.sharpe, 2) + ", total " + signed(r0.total * 100, 0) + "%.",
          "扣成本前：Sharpe " + fmt(r0.sharpe, 2) + "，总收益 " + signed(r0.total * 100, 0) + "%。");
      } else {
        note = L("Holding USD/CAD over the same span returned " + signed(hold * 100, 0) + "%.",
          "同期直接持有 USD/CAD 的收益是 " + signed(hold * 100, 0) + "%。");
      }
      $("#fx-note", box).textContent = note;
      FX.drawCurve(r.curve);
      if (regrid || !grid) grid = FX.grid(st);
      FX.drawGrid(grid, st, function (ai, bi) { st.ai = ai; st.bi = bi; run(false); });
    }
    run(true);
    redraws.push(function () { run(false); });
  };

  FX.grid = function (st) {
    var out = [];
    FX.BETAS.forEach(function (b, bi) {
      FX.ALPHAS.forEach(function (a, ai) {
        if (a < b - 1e-9) out.push({ ai: ai + 1, bi: bi + 1, a: a, b: b, r: FX.backtest(FX.C, a, b, st.x, st.decel, st.cost, false) });
      });
    });
    return out;
  };

  FX.drawCurve = function (curve) {
    var svg = $("#fx-curve"), C = FX.C, T = FX.T, n = C.length;
    clear(svg);
    var W = widthOf(svg), narrow = W < 520, H = narrow ? 230 : 270, m = { l: 44, r: narrow ? 12 : 104, t: 14, b: 28 };
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var hold = new Float64Array(n), lo = Infinity, hi = -Infinity;
    for (var i = 0; i < n; i++) { hold[i] = C[i] / C[0]; lo = Math.min(lo, curve[i], hold[i]); hi = Math.max(hi, curve[i], hold[i]); }
    lo = Math.min(lo, 1); hi = Math.max(hi, 1);
    var pad = (hi - lo) * 0.06; lo -= pad; hi += pad;
    var x = function (t) { return m.l + (T[t] - T[0]) / (T[n - 1] - T[0]) * (W - m.l - m.r); };
    var y = function (v) { return m.t + (hi - v) / (hi - lo) * (H - m.t - m.b); };
    var g = s("g", { "class": "ax" }, svg);
    niceTicks(lo, hi, 5).forEach(function (v) {
      s("line", { x1: m.l, x2: W - m.r, y1: y(v), y2: y(v), "class": v === 1 ? "base" : "grid" }, g);
      s("text", { x: m.l - 8, y: y(v) + 4, "text-anchor": "end" }, g).textContent = "$" + fmt(v, 1);
    });
    var y0 = new Date(T[0]).getUTCFullYear(), y1 = new Date(T[n - 1]).getUTCFullYear();
    var ys = narrow ? 10 : 5;
    for (var yr = Math.ceil(y0 / ys) * ys; yr <= y1; yr += ys) {
      var tt = Date.UTC(yr, 0, 1), xx = m.l + (tt - T[0]) / (T[n - 1] - T[0]) * (W - m.l - m.r);
      s("text", { x: xx, y: H - 8, "text-anchor": "middle" }, g).textContent = yr;
    }
    function path(arr) {
      var d = "", step = 3;
      for (var i = 0; i < n; i += step) d += (i ? "L" : "M") + x(i).toFixed(1) + " " + y(arr[i]).toFixed(1);
      return d + "L" + x(n - 1).toFixed(1) + " " + y(arr[n - 1]).toFixed(1);
    }
    s("path", { d: path(hold), "class": "ln ref" }, svg);
    s("path", { d: path(curve), "class": "ln s1" }, svg);
    // direct labels at the right end, nudged apart
    var ly1 = y(curve[n - 1]), ly2 = y(hold[n - 1]);
    if (Math.abs(ly1 - ly2) < 16) { var mid = (ly1 + ly2) / 2; ly1 = mid + (ly1 < ly2 ? -8 : 8); ly2 = mid + (ly1 < ly2 ? 8 : -8); }
    if (!narrow) {
      s("text", { x: W - m.r + 8, y: ly1 + 4, "class": "dl" }, svg).textContent = L("Strategy", "策略");
      s("text", { x: W - m.r + 8, y: ly2 + 4, "class": "dl muted" }, svg).textContent = L("Hold USD/CAD", "持有 USD/CAD");
    }
    // hover layer
    var cross = s("line", { y1: m.t, y2: H - m.b, "class": "cross", visibility: "hidden" }, svg);
    var d1 = s("circle", { r: 4, "class": "dot s1", visibility: "hidden" }, svg);
    var hit = s("rect", { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b, fill: "transparent" }, svg);
    function at(ev) {
      var pt = svg.getBoundingClientRect(), px = (ev.clientX - pt.left) / pt.width * W;
      var frac = Math.min(1, Math.max(0, (px - m.l) / (W - m.l - m.r))), target = T[0] + frac * (T[n - 1] - T[0]);
      var lo2 = 0, hi2 = n - 1;
      while (hi2 - lo2 > 1) { var md = (lo2 + hi2) >> 1; if (T[md] < target) lo2 = md; else hi2 = md; }
      var i = target - T[lo2] < T[hi2] - target ? lo2 : hi2;
      cross.setAttribute("x1", x(i)); cross.setAttribute("x2", x(i)); cross.setAttribute("visibility", "visible");
      d1.setAttribute("cx", x(i)); d1.setAttribute("cy", y(curve[i])); d1.setAttribute("visibility", "visible");
      var dt = new Date(T[i]).toISOString().slice(0, 10);
      showTip("<b>" + dt + "</b><span class='k s1'></span>" + L("Strategy", "策略") + " $" + fmt(curve[i], 2) + "<br><span class='k ref'></span>" + L("Hold USD/CAD", "持有 USD/CAD") + " $" + fmt(hold[i], 2) + "<br><span class='m'>USD/CAD " + fmt(C[i], 4) + "</span>", ev.clientX, ev.clientY);
    }
    hit.addEventListener("pointermove", at);
    hit.addEventListener("pointerleave", function () { cross.setAttribute("visibility", "hidden"); d1.setAttribute("visibility", "hidden"); hideTip(); });
  };

  FX.drawGrid = function (grid, st, pick) {
    var svg = $("#fx-grid");
    clear(svg);
    var cw = 52, ch = 30, m = { l: 46, t: 8, b: 34 }, W = m.l + cw * 10 + 4, H = m.t + ch * 8 + m.b;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var maxAbs = 0, best = null;
    grid.forEach(function (c) { maxAbs = Math.max(maxAbs, Math.abs(c.r.sharpe)); if (!best || c.r.sharpe > best.r.sharpe) best = c; });
    maxAbs = Math.max(maxAbs, 0.05);
    var g = s("g", { "class": "ax" }, svg);
    FX.BETAS.forEach(function (b, bi) {
      s("text", { x: m.l - 8, y: m.t + (7 - bi) * ch + ch / 2 + 4, "text-anchor": "end" }, g).textContent = fmt(b, 1);
    });
    FX.ALPHAS.forEach(function (a, ai) {
      s("text", { x: m.l + ai * cw + cw / 2, y: m.t + 8 * ch + 16, "text-anchor": "middle" }, g).textContent = fmt(a, 2);
    });
    s("text", { x: m.l + 5 * cw, y: H - 2, "text-anchor": "middle", "class": "axt" }, g).textContent = "α";
    s("text", { x: 10, y: m.t + 4 * ch + 4, "text-anchor": "middle", "class": "axt" }, g).textContent = "β";
    grid.forEach(function (c) {
      var v = c.r.sharpe, step = Math.min(5, Math.max(1, Math.ceil(Math.abs(v) / maxAbs * 5)));
      var cls = Math.abs(v) < 0.005 ? "hm-0" : (v > 0 ? "hm-p" : "hm-n") + step;
      var gx = m.l + (c.ai - 1) * cw, gy = m.t + (8 - c.bi) * ch;
      var cell = s("g", { "class": "cell", tabindex: 0, role: "button", "aria-label": "alpha " + fmt(c.a, 2) + ", beta " + fmt(c.b, 1) + ", Sharpe " + fmt(v, 2) }, svg);
      s("rect", { x: gx + 1, y: gy + 1, width: cw - 2, height: ch - 2, rx: 3, "class": cls }, cell);
      s("text", { x: gx + cw / 2, y: gy + ch / 2 + 4, "text-anchor": "middle", "class": "hm-t " + (step >= 4 && cls !== "hm-0" ? "on-dark" : "") }, cell).textContent = fmt(v, 2);
      if (c.ai === st.ai && c.bi === st.bi) s("rect", { x: gx + 1, y: gy + 1, width: cw - 2, height: ch - 2, rx: 3, "class": "hm-sel" }, cell);
      cell.addEventListener("click", function () { pick(c.ai, c.bi); });
      cell.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(c.ai, c.bi); } });
      cell.addEventListener("pointermove", function (e) {
        showTip("<b>α " + fmt(c.a, 2) + ", β " + fmt(c.b, 1) + "</b>Sharpe " + fmt(v, 2) + "<br>" + L("Total return ", "总收益 ") + signed(c.r.total * 100, 0) + "%<br>" + L(comma(c.r.trades) + " trades, " + pct(c.r.hit, 0) + " won", comma(c.r.trades) + " 笔交易，" + pct(c.r.hit, 0) + " 赚钱"), e.clientX, e.clientY);
      });
      cell.addEventListener("pointerleave", hideTip);
    });
    $("#fx-best").textContent = L("Best cell at these settings: α " + fmt(best.a, 2) + ", β " + fmt(best.b, 2) + ", Sharpe " + fmt(best.r.sharpe, 2) + ".",
      "当前设置下最好的一格：α " + fmt(best.a, 2) + "，β " + fmt(best.b, 2) + "，Sharpe " + fmt(best.r.sharpe, 2) + "。");
  };

  /* ======================================================================
     2. SF crime: published coefficients, Tables 2-5 of the paper
     ====================================================================== */
  // [coef, se] per crime type in order: public order, violent, property
  var CR = {
    vars: ["Median household income change", "Gini index change", "Poverty rate change", "Unemployment rate change",
      "Median home value change", "Bachelor's degree rate", "Public transit rate", "Bicycle rate", "Walking rate",
      "White proportion", "Black proportion", "Asian proportion", "Hispanic proportion", "COVID years"],
    logit: [
      [[0.0095, 0.0051], [-0.0017, 0.0072], [-0.0078, 0.0049]],
      [[-0.0031, 0.0053], [0.0077, 0.0078], [-0.0010, 0.0050]],
      [[-0.0053, 0.0056], [-0.0117, 0.0089], [0.0087, 0.0052]],
      [[0.0150, 0.0104], [0.0282, 0.0153], [-0.025, 0.0097]],
      [[-0.0067, 0.0052], [0.0054, 0.0073], [0.0045, 0.0048]],
      [[-0.059, 0.0185], [-0.061, 0.0266], [0.076, 0.0172]],
      [[0.0336, 0.0137], [-0.0178, 0.0191], [-0.0192, 0.0129]],
      [[-0.0313, 0.0242], [-0.0254, 0.0363], [0.0436, 0.0227]],
      [[-0.0096, 0.0122], [0.0201, 0.0169], [-0.0047, 0.0116]],
      [[-0.074, 0.0346], [-0.0570, 0.0475], [0.093, 0.0327]],
      [[-0.122, 0.0254], [0.0342, 0.0346], [0.090, 0.0240]],
      [[-0.098, 0.0348], [-0.0395, 0.0482], [0.110, 0.0327]],
      [[-0.0333, 0.0222], [0.0301, 0.0301], [0.0118, 0.0210]],
      [[-0.136, 0.0186], [0.0345, 0.0266], [0.110, 0.0175]]
    ],
    poisson: [
      [[0.0031, 0.004], [0.0063, 0.006], [0.0062, 0.003]],
      [[-0.0368, 0.004], [-0.0298, 0.006], [-0.0146, 0.003]],
      [[-0.0023, 0.004], [0.0019, 0.007], [0.0431, 0.003]],
      [[-0.0111, 0.003], [-0.0154, 0.005], [-0.0174, 0.002]],
      [[0.0019, 0.004], [0.0288, 0.006], [0.0114, 0.003]],
      [[-0.0714, 0.007], [-0.0600, 0.011], [0.1577, 0.005]],
      [[0.1444, 0.005], [0.2065, 0.007], [0.0537, 0.003]],
      [[0.5193, 0.004], [0.5297, 0.007], [0.3832, 0.003]],
      [[0.1109, 0.004], [0.1129, 0.007], [0.0919, 0.003]],
      [[-0.5404, 0.016], [-0.5818, 0.025], [-0.5491, 0.012]],
      [[-0.0517, 0.008], [0.0410, 0.012], [-0.0652, 0.006]],
      [[-0.4010, 0.014], [-0.3178, 0.022], [-0.4169, 0.010]],
      [[-0.0225, 0.008], [0.1206, 0.013], [-0.1270, 0.006]],
      [[-0.1861, 0.008], [-0.0044, 0.013], [-0.0780, 0.006]]
    ],
    negbin: [
      [[-0.0017, 0.037], [-0.0055, 0.038], [0.0049, 0.0042]],
      [[-0.0218, 0.036], [-0.0057, 0.037], [-0.0182, 0.0038]],
      [[-0.0036, 0.039], [-0.0002, 0.039], [0.0358, 0.0039]],
      [[-0.0168, 0.025], [-0.0254, 0.025], [-0.0147, 0.0027]],
      [[-0.0243, 0.041], [0.00004, 0.041], [0.0097, 0.0032]],
      [[-0.0488, 0.066], [-0.0627, 0.067], [0.1483, 0.0072]],
      [[0.1484, 0.045], [0.2101, 0.046], [0.0491, 0.0035]],
      [[0.5199, 0.049], [0.5336, 0.049], [0.3714, 0.0035]],
      [[0.0738, 0.047], [0.0972, 0.048], [0.0892, 0.0031]],
      [[-0.4784, 0.167], [-0.5844, 0.169], [-0.5384, 0.0158]],
      [[-0.0037, 0.088], [0.0827, 0.088], [-0.0671, 0.0072]],
      [[-0.3754, 0.149], [-0.3590, 0.150], [-0.4223, 0.0135]],
      [[0.0074, 0.084], [0.1368, 0.085], [-0.1198, 0.0083]],
      [[-0.1298, 0.084], [0.0680, 0.085], [-0.0692, 0.0071]]
    ],
    auc: [0.57, 0.61, 0.60],
    r2: [[0.1224, 0.1221], [0.1487, 0.1616], [0.1168, 0.1222]],
    names: ["Public order", "Violent", "Property"]
  };
  if (ZH) {
    CR.vars = ["家庭收入中位数变化", "基尼系数变化", "贫困率变化", "失业率变化", "房价中位数变化", "本科及以上学历比例",
      "公共交通通勤比例", "自行车通勤比例", "步行通勤比例", "白人比例", "黑人比例", "亚裔比例", "西语裔比例", "疫情年份"];
    CR.names = ["公共秩序类", "暴力类", "财产类"];
  }
  CR.short = ZH ? ["收入变化", "基尼变化", "贫困率变化", "失业率变化", "房价变化", "本科比例",
    "公交通勤", "自行车通勤", "步行通勤", "白人比例", "黑人比例", "亚裔比例", "西语裔比例", "疫情年份"]
    : ["Income change", "Gini change", "Poverty change", "Unemployment change", "Home value change", "Bachelor's rate",
    "Transit rate", "Bicycle rate", "Walking rate", "White share", "Black share", "Asian share", "Hispanic share", "COVID years"];
  CR.sig = function (c) { return Math.abs(c[0]) > 1.96 * c[1]; };

  CR.init = function () {
    var st = { k: 0, view: "tract" }, box = $("#crime");
    seg($("#cr-type", box), function (v) { st.k = +v; draw(); });
    seg($("#cr-view", box), function (v) { st.view = v; draw(); });
    function draw() {
      var k = st.k;
      $("#cr-auc", box).textContent = fmt(CR.auc[k], 2);
      $("#cr-r2", box).textContent = fmt(CR.r2[k][0], 3) + " / " + fmt(CR.r2[k][1], 3);
      var sum = $("#cr-sum", box), leg = $("#cr-legend", box);
      if (st.view === "tract") {
        var np = CR.poisson.filter(function (r) { return CR.sig(r[k]); }).length;
        var nb = CR.negbin.filter(function (r) { return CR.sig(r[k]); }).length;
        sum.innerHTML = ZH
          ? "<b>" + CR.names[k] + "犯罪。</b>Poisson 下 <b>14 个效应里有 " + np + " 个</b>显著，负二项下只有 <b>" + nb + " 个</b>。" +
            (np - nb >= 4 ? "点估计几乎没动，动的是误差区间。Poisson 的“确定性”大多来自它假设方差等于均值。" : "这一类两个模型的估计值和精度基本一致。")
          : "<b>" + CR.names[k] + " crime.</b> Poisson: <b>" + np + " of 14</b> effects clear zero. Negative binomial: <b>" + nb + " of 14</b>." +
            (np - nb >= 4 ? " The point estimates barely move; the error bars do. Most of the Poisson certainty came from assuming the variance equals the mean." :
              " Here the two models agree on both the estimates and their precision.");
        leg.innerHTML = "<span><i class='sw s1'></i>Poisson</span><span><i class='sw s2'></i>" + L("Negative binomial", "负二项") + "</span><span class='m'>" + L("Filled dot: 95% interval excludes zero", "实心点：95% 区间不含 0") + "</span>";
        CR.forest([{ rows: CR.poisson, cls: "s1", name: "Poisson" }, { rows: CR.negbin, cls: "s2", name: L("Negative binomial", "负二项") }], k);
      } else {
        var nl = CR.logit.filter(function (r) { return CR.sig(r[k]); }).length;
        sum.innerHTML = ZH
          ? "<b>" + CR.names[k] + "犯罪，逐个案件预测。</b>14 个效应里有 " + nl + " 个显著，但模型区分这一类和其他类的 AUC 只有 " + fmt(CR.auc[k], 2) + "。这里的系数是 logit 尺度，和计数模型比方向就好，不要比大小。"
          : "<b>" + CR.names[k] + " crime, one incident at a time.</b> " + nl + " of 14 effects clear zero, but the model separates this type from the others with an AUC of only " + fmt(CR.auc[k], 2) + ". Coefficients here are on the logit scale, so compare signs with the count models, not sizes.";
        leg.innerHTML = "<span><i class='sw s1'></i>" + L("Fixed-effects logit", "固定效应 logit") + "</span><span class='m'>" + L("Filled dot: 95% interval excludes zero", "实心点：95% 区间不含 0") + "</span>";
        CR.forest([{ rows: CR.logit, cls: "s1", name: "Logit" }], k);
      }
      CR.table(st);
    }
    draw();
    redraws.push(draw);
  };

  CR.forest = function (series, k) {
    var svg = $("#cr-plot"); clear(svg);
    var W = widthOf(svg), narrow = W < 560, rowH = 26, m = { l: narrow ? 138 : 222, r: 14, t: 10, b: 30 }, H = m.t + rowH * 14 + m.b;
    var labels = narrow ? CR.short : CR.vars;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var lo = 0, hi = 0;
    series.forEach(function (sr) { sr.rows.forEach(function (r) { lo = Math.min(lo, r[k][0] - 1.96 * r[k][1]); hi = Math.max(hi, r[k][0] + 1.96 * r[k][1]); }); });
    var pad = (hi - lo) * 0.05; lo -= pad; hi += pad;
    var x = function (v) { return m.l + (v - lo) / (hi - lo) * (W - m.l - m.r); };
    var g = s("g", { "class": "ax" }, svg);
    niceTicks(lo, hi, narrow ? 4 : 6).forEach(function (v) {
      s("line", { x1: x(v), x2: x(v), y1: m.t, y2: H - m.b, "class": v === 0 ? "base" : "grid" }, g);
      s("text", { x: x(v), y: H - 10, "text-anchor": "middle" }, g).textContent = v === 0 ? "0" : signed(v, Math.abs(v) < 0.1 ? 2 : 1).replace("+", "");
    });
    CR.vars.forEach(function (name, i) {
      var cy = m.t + i * rowH + rowH / 2;
      if (i % 2 === 0) s("rect", { x: 0, y: cy - rowH / 2, width: W, height: rowH, "class": "band" }, svg);
      s("text", { x: m.l - 10, y: cy + 4, "text-anchor": "end", "class": "rl" }, svg).textContent = labels[i];
      var off = series.length > 1 ? 5 : 0;
      series.forEach(function (sr, j) {
        var c = sr.rows[i][k], yy = cy + (j === 0 ? -off : off);
        s("line", { x1: x(c[0] - 1.96 * c[1]), x2: x(c[0] + 1.96 * c[1]), y1: yy, y2: yy, "class": "ci " + sr.cls }, svg);
        s("circle", { cx: x(c[0]), cy: yy, r: 4.5, "class": "pt " + sr.cls + (CR.sig(c) ? " is-sig" : "") }, svg);
      });
      var hit = s("rect", { x: 0, y: cy - rowH / 2, width: W, height: rowH, fill: "transparent" }, svg);
      hit.addEventListener("pointermove", function (e) {
        var h = "<b>" + name + "</b>";
        series.forEach(function (sr) {
          var c = sr.rows[i][k];
          h += "<span class='k " + sr.cls + "'></span>" + sr.name + " " + signed(c[0], 4) + " [" + signed(c[0] - 1.96 * c[1], 3) + ", " + signed(c[0] + 1.96 * c[1], 3) + "]<br>";
        });
        showTip(h, e.clientX, e.clientY);
      });
      hit.addEventListener("pointerleave", hideTip);
    });
  };

  CR.table = function (st) {
    var t = $("#cr-table"), k = st.k, rows;
    if (st.view === "tract") {
      rows = L("<tr><th>Variable</th><th>Poisson (SE)</th><th>Neg. binomial (SE)</th></tr>", "<tr><th>变量</th><th>Poisson（标准误）</th><th>负二项（标准误）</th></tr>");
      CR.vars.forEach(function (n, i) { rows += "<tr><td>" + n + "</td><td>" + CR.poisson[i][k][0] + " (" + CR.poisson[i][k][1] + ")</td><td>" + CR.negbin[i][k][0] + " (" + CR.negbin[i][k][1] + ")</td></tr>"; });
    } else {
      rows = L("<tr><th>Variable</th><th>FE logit (SE)</th></tr>", "<tr><th>变量</th><th>固定效应 logit（标准误）</th></tr>");
      CR.vars.forEach(function (n, i) { rows += "<tr><td>" + n + "</td><td>" + CR.logit[i][k][0] + " (" + CR.logit[i][k][1] + ")</td></tr>"; });
    }
    t.innerHTML = rows;
  };

  /* ======================================================================
     3. Review queue: where to cut a ranked list (simulated cases)
     ====================================================================== */
  function rng(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function gauss(r) { var u = 1 - r(), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function phi(z) { // standard normal CDF
    var t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989422804014327 * Math.exp(-z * z / 2);
    var p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return z > 0 ? 1 - p : p;
  }
  function qnorm(p) { // Acklam's inverse normal
    var a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239],
      b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572],
      c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783],
      d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416], q, r;
    if (p < 0.02425) { q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    if (p > 1 - 0.02425) { q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    q = p - 0.5; r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  }

  var Q = { N: 4000, MAT: 0.015, MIN: 0.065, EXTRA: 0.6 };
  Q.sample = function (seed, auc) {
    var r = rng(seed), d = Math.SQRT2 * qnorm(auc), cases = [];
    for (var i = 0; i < Q.N; i++) {
      var u = r(), cls = u < Q.MAT ? 2 : (u < Q.MAT + Q.MIN ? 1 : 0);
      var z = gauss(r);
      cases.push({ cls: cls, score: z + (cls === 2 ? d + Q.EXTRA : cls === 1 ? d : 0) });
    }
    cases.sort(function (a, b) { return b.score - a.score; });
    var ex = 0, mat = 0, cumEx = [0], cumMat = [0];
    cases.forEach(function (c) { if (c.cls) ex++; if (c.cls === 2) mat++; cumEx.push(ex); cumMat.push(mat); });
    var all = 0; for (var j = Q.N; j >= 0; j--) { if (cumMat[j] < mat) { all = j + 1; break; } }
    return { cumEx: cumEx, cumMat: cumMat, ex: ex, mat: mat, allMat: all };
  };

  Q.init = function () {
    var box = $("#queue"), st = { seed: 7, auc: 0.80, k: 30 }, smp;
    var kIn = $("#q-k", box), aIn = $("#q-auc", box);
    function resample() { smp = Q.sample(st.seed, st.auc); }
    function draw() {
      kIn.value = st.k; aIn.value = Math.round(st.auc * 100);
      $("#q-k-v", box).textContent = st.k + L("% of cases", "% 的案件");
      $("#q-auc-v", box).textContent = fmt(st.auc, 2);
      var K = Math.round(Q.N * st.k / 100), found = smp.cumEx[K], mat = smp.cumMat[K];
      var prec = K ? found / K : 0, base = smp.ex / Q.N;
      $("#q-prec", box).textContent = pct(prec, 0);
      $("#q-rec", box).textContent = pct(found / smp.ex, 0);
      $("#q-mat", box).textContent = mat + " of " + smp.mat;
      $("#q-lift", box).textContent = fmt(prec / base, 1) + "×";
      var need = Math.ceil(smp.allMat / Q.N * 100);
      $("#q-need", box).innerHTML = L("Smallest queue that still holds every material case in this sample: <b>" + need + "% of cases</b>, cutting review volume by " + (100 - need) + "%.",
        "这批样本里，能装下全部重大异常的最小队列是 <b>" + need + "% 的案件</b>，审核量可以减少 " + (100 - need) + "%。");
      $("#q-set", box).setAttribute("data-k", need);
      Q.draw(smp, st.k);
    }
    kIn.addEventListener("input", function () { st.k = +kIn.value; draw(); });
    aIn.addEventListener("input", function () { st.auc = +aIn.value / 100; resample(); draw(); });
    $("#q-set", box).addEventListener("click", function (e) { st.k = Math.max(1, Math.min(100, +e.currentTarget.getAttribute("data-k"))); draw(); });
    $("#q-new", box).addEventListener("click", function () { st.seed = (st.seed * 48271 + 11) % 2147483647; resample(); draw(); });
    resample(); draw();
    redraws.push(draw);
  };

  Q.draw = function (smp, k) {
    var svg = $("#q-plot"); clear(svg);
    var W = widthOf(svg), H = W < 520 ? 230 : 280, m = { l: 44, r: 16, t: 12, b: 30 };
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var x = function (v) { return m.l + v * (W - m.l - m.r); }, y = function (v) { return m.t + (1 - v) * (H - m.t - m.b); };
    var g = s("g", { "class": "ax" }, svg);
    [0, 0.25, 0.5, 0.75, 1].forEach(function (v) {
      s("line", { x1: m.l, x2: W - m.r, y1: y(v), y2: y(v), "class": v === 0 ? "base" : "grid" }, g);
      s("text", { x: m.l - 8, y: y(v) + 4, "text-anchor": "end" }, g).textContent = v * 100 + "%";
      s("text", { x: x(v), y: H - 10, "text-anchor": "middle" }, g).textContent = v * 100 + "%";
    });
    s("line", { x1: x(0), y1: y(0), x2: x(1), y2: y(1), "class": "ln ref dash" }, svg);
    function path(cum, tot) {
      var d = "";
      for (var i = 0; i <= Q.N; i += 20) d += (i ? "L" : "M") + x(i / Q.N).toFixed(1) + " " + y(cum[i] / tot).toFixed(1);
      return d;
    }
    s("path", { d: path(smp.cumMat, smp.mat), "class": "ln s2" }, svg);
    s("path", { d: path(smp.cumEx, smp.ex), "class": "ln s1" }, svg);
    var K = Math.round(Q.N * k / 100);
    s("line", { x1: x(k / 100), x2: x(k / 100), y1: m.t, y2: H - m.b, "class": "mark" }, svg);
    s("circle", { cx: x(k / 100), cy: y(smp.cumEx[K] / smp.ex), r: 4.5, "class": "dot s1" }, svg);
    s("circle", { cx: x(k / 100), cy: y(smp.cumMat[K] / smp.mat), r: 4.5, "class": "dot s2" }, svg);
        var cross = s("line", { y1: m.t, y2: H - m.b, "class": "cross", visibility: "hidden" }, svg);
    var hit = s("rect", { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b, fill: "transparent" }, svg);
    hit.addEventListener("pointermove", function (e) {
      var b = svg.getBoundingClientRect(), v = Math.min(1, Math.max(0, ((e.clientX - b.left) / b.width * W - m.l) / (W - m.l - m.r)));
      var i = Math.round(v * Q.N);
      cross.setAttribute("x1", x(i / Q.N)); cross.setAttribute("x2", x(i / Q.N)); cross.setAttribute("visibility", "visible");
      showTip(ZH
        ? "<b>审核前 " + pct(i / Q.N, 0) + "</b><span class='k s1'></span>抓到 " + pct(smp.cumEx[i] / smp.ex, 0) + " 的异常<br><span class='k s2'></span>重大异常 " + smp.cumMat[i] + " / " + smp.mat
        : "<b>Review top " + pct(i / Q.N, 0) + "</b><span class='k s1'></span>" + pct(smp.cumEx[i] / smp.ex, 0) + " of exceptions<br><span class='k s2'></span>" + smp.cumMat[i] + " of " + smp.mat + " material", e.clientX, e.clientY);
    });
    hit.addEventListener("pointerleave", function () { cross.setAttribute("visibility", "hidden"); hideTip(); });
  };

  /* ======================================================================
     4. A/B planner: two-sided two-proportion z-test
     ====================================================================== */
  var AB = {};
  AB.n = function (p1, rel, alpha, power) {
    var p2 = p1 * (1 + rel), pb = (p1 + p2) / 2, za = qnorm(1 - alpha / 2), zb = qnorm(power);
    var num = za * Math.sqrt(2 * pb * (1 - pb)) + zb * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2));
    return Math.ceil(num * num / ((p2 - p1) * (p2 - p1)));
  };
  AB.power = function (p1, rel, alpha, n) {
    if (rel <= 0) return alpha / 2;
    var p2 = p1 * (1 + rel), pb = (p1 + p2) / 2, za = qnorm(1 - alpha / 2);
    return phi((Math.abs(p2 - p1) * Math.sqrt(n) - za * Math.sqrt(2 * pb * (1 - pb))) / Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2)));
  };
  AB.mde = function (p1, alpha, power, n) {
    var lo = 0.0001, hi = 10;
    if (AB.power(p1, hi, alpha, n) < power) return Infinity;
    for (var i = 0; i < 60; i++) { var md = (lo + hi) / 2; if (AB.power(p1, md, alpha, n) >= power) hi = md; else lo = md; }
    return hi;
  };

  AB.init = function () {
    var box = $("#ab"), st = { p: 3, mde: 10, alpha: 0.05, power: 0.8, daily: 2000, days: 14 };
    seg($("#ab-alpha", box), function (v) { st.alpha = +v; draw(); });
    seg($("#ab-power", box), function (v) { st.power = +v; draw(); });
    ["p", "mde", "daily", "days"].forEach(function (k) {
      $("#ab-" + k, box).addEventListener("input", function (e) { var v = parseFloat(e.target.value); if (isFinite(v) && v > 0) { st[k] = v; draw(); } });
    });
    function draw() {
      var p1 = Math.min(st.p, 99) / 100, rel = st.mde / 100;
      if (p1 * (1 + rel) >= 1) { $("#ab-n", box).textContent = "—"; return; }
      var n = AB.n(p1, rel, st.alpha, st.power), days = Math.ceil(2 * n / st.daily);
      var nCap = Math.floor(st.days * st.daily / 2), mdeCap = AB.mde(p1, st.alpha, st.power, nCap);
      $("#ab-n", box).textContent = comma(n);
      $("#ab-total", box).textContent = comma(2 * n);
      $("#ab-dur", box).textContent = comma(days) + L(days === 1 ? " day" : " days", " 天");
      $("#ab-cap", box).textContent = isFinite(mdeCap) ? "+" + fmt(mdeCap * 100, 1) + "%" : L("out of reach", "测不出");
      $("#ab-read", box).innerHTML = days <= st.days
        ? L("Fits: " + comma(days) + " days at " + comma(st.daily) + " visitors a day, inside your " + comma(st.days) + "-day window.",
            "来得及：每天 " + comma(st.daily) + " 个访客，需要 " + comma(days) + " 天，在你的 " + comma(st.days) + " 天之内。")
        : L("Doesn't fit: this needs " + comma(days) + " days. In " + comma(st.days) + " days the smallest lift you can reliably detect is " + (isFinite(mdeCap) ? "<b>+" + fmt(mdeCap * 100, 1) + "%</b>" : "out of reach") + ", so either test a bolder change or run longer.",
            "来不及：需要 " + comma(days) + " 天。" + comma(st.days) + " 天内能可靠测出的最小提升是 " + (isFinite(mdeCap) ? "<b>+" + fmt(mdeCap * 100, 1) + "%</b>" : "测不出") + "，要么测一个改动更大的方案，要么跑更久。");
      AB.draw(p1, rel, st.alpha, st.power, n, nCap);
    }
    draw();
    redraws.push(draw);
  };

  AB.draw = function (p1, rel, alpha, power, n, nCap) {
    var svg = $("#ab-plot"); clear(svg);
    var W = widthOf(svg), narrow = W < 520, H = narrow ? 220 : 250, m = { l: 44, r: 16, t: 12, b: 30 };
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var xmax = Math.max(rel * 2, 0.02);
    var x = function (v) { return m.l + v / xmax * (W - m.l - m.r); }, y = function (v) { return m.t + (1 - v) * (H - m.t - m.b); };
    var g = s("g", { "class": "ax" }, svg);
    [0, 0.25, 0.5, 0.75, 1].forEach(function (v) {
      s("line", { x1: m.l, x2: W - m.r, y1: y(v), y2: y(v), "class": v === 0 ? "base" : "grid" }, g);
      s("text", { x: m.l - 8, y: y(v) + 4, "text-anchor": "end" }, g).textContent = v * 100 + "%";
    });
    niceTicks(0, xmax, narrow ? 4 : 6).forEach(function (v) {
      s("text", { x: x(v), y: H - 10, "text-anchor": "middle" }, g).textContent = "+" + +(v * 100).toFixed(1) + "%";
    });
    s("line", { x1: m.l, x2: W - m.r, y1: y(power), y2: y(power), "class": "mark" }, svg);
    function path(nn) {
      var d = "";
      for (var i = 0; i <= 120; i++) { var v = xmax * i / 120; d += (i ? "L" : "M") + x(v).toFixed(1) + " " + y(AB.power(p1, v, alpha, nn)).toFixed(1); }
      return d;
    }
    var pC = path(nCap), pN = path(n);
    s("path", { d: pC, "class": "ln s2" }, svg);
    s("path", { d: pN, "class": "ln s1" }, svg);
    s("circle", { cx: x(rel), cy: y(AB.power(p1, rel, alpha, n)), r: 4.5, "class": "dot s1" }, svg);
    s("text", { x: m.l + 6, y: y(power) - 6, "class": "dl muted" }, svg).textContent = L("target power ", "目标 power ") + pct(power, 0);
    var cross = s("line", { y1: m.t, y2: H - m.b, "class": "cross", visibility: "hidden" }, svg);
    var hit = s("rect", { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b, fill: "transparent" }, svg);
    hit.addEventListener("pointermove", function (e) {
      var b = svg.getBoundingClientRect(), v = Math.min(1, Math.max(0, ((e.clientX - b.left) / b.width * W - m.l) / (W - m.l - m.r))) * xmax;
      cross.setAttribute("x1", x(v)); cross.setAttribute("x2", x(v)); cross.setAttribute("visibility", "visible");
      showTip(ZH
        ? "<b>真实提升 +" + fmt(v * 100, 1) + "%</b><span class='k s1'></span>每组 " + comma(n) + " 人时 power " + pct(AB.power(p1, v, alpha, n), 0) + "<br><span class='k s2'></span>每组 " + comma(nCap) + " 人时 power " + pct(AB.power(p1, v, alpha, nCap), 0)
        : "<b>True lift +" + fmt(v * 100, 1) + "%</b><span class='k s1'></span>Power " + pct(AB.power(p1, v, alpha, n), 0) + " at " + comma(n) + " per arm<br><span class='k s2'></span>Power " + pct(AB.power(p1, v, alpha, nCap), 0) + " at " + comma(nCap) + " per arm", e.clientX, e.clientY);
    });
    hit.addEventListener("pointerleave", function () { cross.setAttribute("visibility", "hidden"); hideTip(); });
  };

  /* ======================================================================
     5. RenewalLens: which renewal reviews are worth the time (synthetic queue)
     A port of code/review_economics.py; the 231 accounts come from the project pipeline.
     ====================================================================== */
  var RL = {};
  RL.DEF = { u: 4, d: 1.5, m: 80, pc: 70, pe: 15, hrs: 4, h: 3, cap: 50 };
  RL.RATE = 100;
  RL.ORDERS = [
    { key: "adj", cls: "s1", en: "Signal-adjusted ARR", zh: "信号调整后的 ARR" },
    { key: "arr", cls: "s2", en: "ARR only", zh: "只看 ARR" },
    { key: "prio", cls: "s3", en: "Priority score", zh: "优先级分数" },
    { key: "orc", cls: "ink", en: "Upper bound (knows the exceptions)", zh: "上限（已知哪些是例外）" },
    { key: "rnd", cls: "ref", en: "Random order (expected)", zh: "随机顺序（期望值）" }
  ];
  RL.money = function (v) {
    var a = Math.abs(Math.round(v));
    return (v < -0.5 ? "−$" : "$") + a.toLocaleString("en-US");
  };
  RL.kmoney = function (v) {
    var a = Math.abs(v) / 1000;
    if (a < 0.0005) return "$0";
    return (v < -0.5 ? "−$" : "$") + (a >= 10 ? a.toFixed(0) : a.toFixed(1)) + "k";
  };
  RL.sortIdx = function (n, cmp) {
    var idx = []; for (var i = 0; i < n; i++) idx.push(i);
    return idx.sort(function (a, b) { return cmp(a, b) || a - b; });
  };
  RL.compute = function (D, p) {
    var n = D.gap.length, u = p.u / 100, d = p.d / 100, m = p.m / 100, pc = p.pc / 100, pe = p.pe / 100;
    var rate = (1 - d) * u - d * m, cost = p.hrs * RL.RATE, net = new Float64Array(n), tot = 0, head = 0, g1 = 0, n1 = 0;
    for (var i = 0; i < n; i++) {
      var pr = D.ex[i] ? pe : pc;
      net[i] = pr * D.gap[i] * rate * p.h - cost; tot += net[i];
      head += D.gap[i] * u; g1 += pr * D.gap[i] * u; n1 += pr * D.gap[i] * rate;
    }
    var by = {
      prio: RL.sortIdx(n, function (a, b) { return D.ps[b] - D.ps[a] || D.gap[b] - D.gap[a]; }),
      arr: RL.sortIdx(n, function (a, b) { return D.gap[b] - D.gap[a]; }),
      adj: RL.sortIdx(n, function (a, b) { return (D.sig[b] ? pe : pc) * D.gap[b] - (D.sig[a] ? pe : pc) * D.gap[a]; }),
      orc: RL.sortIdx(n, function (a, b) { return (D.ex[a] - D.ex[b]) || D.gap[b] - D.gap[a]; })
    };
    var curves = {}, best = {};
    Object.keys(by).forEach(function (k) {
      var c = new Float64Array(n + 1), s = 0, bi = 1, bv = -Infinity;
      for (var j = 0; j < n; j++) { s += net[by[k][j]]; c[j + 1] = s; if (s > bv + 1e-9) { bv = s; bi = j + 1; } }
      curves[k] = c; best[k] = { n: bi, v: bv };
    });
    var mean = tot / n, cr = new Float64Array(n + 1), rb = { n: 1, v: mean };
    for (var j2 = 1; j2 <= n; j2++) { cr[j2] = mean * j2; if (cr[j2] > rb.v + 1e-9) rb = { n: j2, v: cr[j2] }; }
    curves.rnd = cr; best.rnd = rb;
    return { n: n, curves: curves, best: best, total: tot, head: head, g1: g1, n1: n1, cost: cost, rate: rate, be: u / (u + m) };
  };

  RL.init = function (D) {
    var box = $("#renewal"); if (!box) return;
    var st = {}; for (var k in RL.DEF) st[k] = RL.DEF[k];
    var fields = [
      ["u", function (v) { return fmt(v, 1) + "%"; }], ["d", function (v) { return fmt(v, 2) + "%"; }],
      ["m", function (v) { return v + "%"; }], ["pc", function (v) { return v + "%"; }], ["pe", function (v) { return v + "%"; }],
      ["hrs", function (v) { return fmt(v, 1) + L(" h", " 小时") + " · $" + (v * RL.RATE); }],
      ["h", function (v) { return v + L(v === 1 ? " year" : " years", " 年"); }],
      ["cap", function (v) { return v; }]
    ];
    fields.forEach(function (f) {
      $("#rl-" + f[0], box).addEventListener("input", function (e) { st[f[0]] = +e.target.value; draw(); });
    });
    $("#rl-reset", box).addEventListener("click", function () { for (var k2 in RL.DEF) st[k2] = RL.DEF[k2]; draw(); });
    function draw() {
      fields.forEach(function (f) { $("#rl-" + f[0], box).value = st[f[0]]; $("#rl-" + f[0] + "-v", box).textContent = f[1](st[f[0]]); });
      $("#rl-reset", box).classList.toggle("is-on", Object.keys(RL.DEF).every(function (k3) { return st[k3] === RL.DEF[k3]; }));
      var R = RL.compute(D, st), labelFree = ["adj", "arr", "prio"], top = labelFree[0];
      labelFree.forEach(function (k4) { if (R.best[k4].v > R.best[top].v) top = k4; });
      var tb = R.best[top], name = function (k5) { var o = RL.ORDERS.filter(function (x) { return x.key === k5; })[0]; return L(o.en, o.zh); };
      $("#rl-be", box).textContent = pct(R.be, 1);
      $("#rl-best", box).textContent = tb.v > 0 ? RL.money(tb.v) : RL.money(0);
      $("#rl-best-l", box).textContent = tb.v > 0
        ? L("Best: " + name(top) + ", stop after " + tb.n + " reviews", "最好：按" + name(top) + " 排，审到第 " + tb.n + " 个停")
        : L("No order pays: don't run manual reviews", "怎么排都亏：不值得人工审");
      $("#rl-all", box).textContent = RL.money(R.total);
      $("#rl-exp", box).textContent = RL.money(R.n1);
      $("#rl-exp-l", box).textContent = L("Expected first-year gain out of the " + RL.money(R.head) + " headline, before review cost",
        RL.money(R.head) + " 的理论值里，扣掉审核成本前第一年预期能拿到的");
      var cap = st.cap, pr = R.curves.prio[cap], ad = R.curves.adj[cap];
      $("#rl-read", box).innerHTML = R.rate <= 0
        ? L("At this churn the increase loses money on every account it touches: extra churn is above the " + pct(R.be, 1) + " break-even.",
            "在这个流失率下，涨价对每个账户都是亏的：额外流失已经超过 " + pct(R.be, 1) + " 的盈亏平衡点。")
        : L("With capacity for <b>" + cap + "</b> reviews: " + name("adj") + " order nets <b>" + RL.money(ad) + "</b>, the priority-score order nets <b>" + RL.money(pr) + "</b>.",
            "如果只能审 <b>" + cap + "</b> 个：按" + name("adj") + " 排序净赚 <b>" + RL.money(ad) + "</b>，按优先级分数排序净赚 <b>" + RL.money(pr) + "</b>。");
      RL.draw(R, cap);
    }
    draw();
    redraws.push(draw);
  };

  RL.draw = function (R, cap) {
    var svg = $("#rl-plot"); clear(svg);
    var W = widthOf(svg), narrow = W < 560, H = narrow ? 250 : 300, m = { l: 56, r: 16, t: 14, b: 30 }, n = R.n;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var lo = 0, hi = 0;
    RL.ORDERS.forEach(function (o) { var c = R.curves[o.key]; for (var i = 0; i <= n; i++) { lo = Math.min(lo, c[i]); hi = Math.max(hi, c[i]); } });
    var pad = (hi - lo) * 0.06 || 1; lo -= pad; hi += pad;
    var x = function (k) { return m.l + k / n * (W - m.l - m.r); }, y = function (v) { return m.t + (hi - v) / (hi - lo) * (H - m.t - m.b); };
    var g = s("g", { "class": "ax" }, svg);
    niceTicks(lo, hi, 5).forEach(function (v) {
      s("line", { x1: m.l, x2: W - m.r, y1: y(v), y2: y(v), "class": v === 0 ? "base" : "grid" }, g);
      s("text", { x: m.l - 8, y: y(v) + 4, "text-anchor": "end" }, g).textContent = RL.kmoney(v);
    });
    niceTicks(0, n, narrow ? 4 : 8).forEach(function (v) {
      s("text", { x: x(v), y: H - 10, "text-anchor": "middle" }, g).textContent = v;
    });
    s("line", { x1: x(cap), x2: x(cap), y1: m.t, y2: H - m.b, "class": "mark" }, svg);
    RL.ORDERS.slice().reverse().forEach(function (o) {
      var c = R.curves[o.key], d = "";
      for (var i = 0; i <= n; i++) d += (i ? "L" : "M") + x(i).toFixed(1) + " " + y(c[i]).toFixed(1);
      s("path", { d: d, "class": "ln " + o.cls + (o.key === "orc" ? " dash" : o.key === "rnd" ? " dot2" : "") }, svg);
    });
    ["adj", "arr", "prio"].forEach(function (k) {
      var o = RL.ORDERS.filter(function (z) { return z.key === k; })[0], b = R.best[k];
      if (b.v > 0) s("circle", { cx: x(b.n), cy: y(b.v), r: 4.5, "class": "dot " + o.cls }, svg);
    });
    // legend with the value at capacity
    var leg = $("#rl-legend"); leg.innerHTML = "";
    RL.ORDERS.forEach(function (o) {
      var sp = document.createElement("span");
      sp.innerHTML = "<i class='sw " + o.cls + (o.key === "orc" ? " dash" : "") + "'></i>" + L(o.en, o.zh) + " <b>" + RL.money(R.curves[o.key][cap]) + "</b>";
      leg.appendChild(sp);
    });
    var cross = s("line", { y1: m.t, y2: H - m.b, "class": "cross", visibility: "hidden" }, svg);
    var hit = s("rect", { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b, fill: "transparent" }, svg);
    hit.addEventListener("pointermove", function (e) {
      var b = svg.getBoundingClientRect(), k = Math.round(Math.min(1, Math.max(0, ((e.clientX - b.left) / b.width * W - m.l) / (W - m.l - m.r))) * n);
      cross.setAttribute("x1", x(k)); cross.setAttribute("x2", x(k)); cross.setAttribute("visibility", "visible");
      var h = "<b>" + L("After " + k + " reviews", "审完 " + k + " 个") + "</b>";
      RL.ORDERS.forEach(function (o) { h += "<span class='k " + o.cls + "'></span>" + L(o.en, o.zh) + " " + RL.money(R.curves[o.key][k]) + "<br>"; });
      showTip(h, e.clientX, e.clientY);
    });
    hit.addEventListener("pointerleave", function () { cross.setAttribute("visibility", "hidden"); hideTip(); });
  };

  /* ======================================================================
     6. Fintech onboarding: tune the alarm (synthetic data, project pipeline)
     A port of the alert backtest in onboarding/monitor.py. The scaled z-scores
     per day come from the project; the thresholds are yours.
     ====================================================================== */
  var MON = {};
  MON.DEF = { view: "Signal", tp: 3, ts: 4 };
  MON.EVENTS = {
    release: ["Android 5.3.0 broke selfie capture", "安卓 5.3.0 把自拍拍坏了"],
    cluster: ["Tampered IDs from reused devices", "复用设备提交的篡改证件"],
    timeouts: ["Provider timeouts logged as rejections", "供应商超时被记成拒绝"],
    newid: ["Market B's new ID card not supported", "B 市场新版身份证不被支持"],
    backlog: ["Manual-review backlog", "人工审核积压"]
  };
  MON.SIG_ZH = { "Provider error": "供应商错误", "Document capture": "证件拍摄", "Unsupported document": "证件不支持",
    "Expired document": "证件过期", "Document tampering": "证件篡改", "Selfie quality": "自拍质量", "Spoof suspected": "疑似伪造",
    "Face mismatch": "人脸不匹配", "Review rejected": "人工审核拒绝", "Withdrew during review": "审核中放弃", "Left before selfie": "自拍前离开" };
  MON.label = function (rule, t) {
    if (rule === "Blended") return L("All applicants", "全部申请");
    if (rule === "Signal") return ZH ? (MON.SIG_ZH[t] || t) : t;
    return ZH ? t.replace(" / ", " 市场 / ").replace("android", "安卓").replace("ios", "iOS").replace("web", "网页") : t.replace("ios", "iOS").replace("android", "Android");
  };
  MON.fires = function (rule, v, st) { return v != null && v >= (rule === "Signal" ? st.ts : st.tp); };
  MON.date = function (D, i) { return new Date(Date.parse(D.start + "T00:00:00Z") + i * 864e5); };
  MON.short = function (D, i) {
    var d = MON.date(D, i);
    return ZH ? (d.getUTCMonth() + 1) + "月" + d.getUTCDate() + "日" : d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
  };
  MON.detect = function (D, st) {
    var rows = D.events.map(function (e) {
      var out = { key: e.key, start: e.start };
      ["Blended", "Segment", "Signal"].forEach(function (rule) {
        var targets = Object.keys(D.z[rule]).filter(function (t) {
          if (rule === "Segment") return !e.seg || t.indexOf(e.seg) !== -1;
          if (rule === "Signal") return t === e.sig;
          return true;
        });
        var lag = null;
        for (var d = e.start; d < D.n && lag === null; d++) {
          for (var j = 0; j < targets.length; j++) if (MON.fires(rule, D.z[rule][targets[j]][d], st)) { lag = d - e.start; break; }
        }
        out[rule] = lag;
      });
      return out;
    });
    var base = {}, recent = {};
    ["Blended", "Segment", "Signal"].forEach(function (rule) {
      var b = 0, days = 0;
      D.base.forEach(function (d) { Object.keys(D.z[rule]).forEach(function (t) { if (MON.fires(rule, D.z[rule][t][d], st)) b++; }); });
      D.recent.forEach(function (d) { if (Object.keys(D.z[rule]).some(function (t) { return MON.fires(rule, D.z[rule][t][d], st); })) days++; });
      base[rule] = b; recent[rule] = days;
    });
    return { rows: rows, base: base, recent: recent };
  };

  MON.init = function (D) {
    var box = $("#onboard"); if (!box) return;
    var st = { view: MON.DEF.view, tp: MON.DEF.tp, ts: MON.DEF.ts };
    seg($("#mo-view", box), function (v) { st.view = v; draw(); });
    $("#mo-tp", box).addEventListener("input", function (e) { st.tp = +e.target.value; draw(); });
    $("#mo-ts", box).addEventListener("input", function (e) { st.ts = +e.target.value; draw(); });
    $("#mo-reset", box).addEventListener("click", function () { st.tp = MON.DEF.tp; st.ts = MON.DEF.ts; draw(); });
    function cell(lag) {
      if (lag === null) return "<td class='mo-miss'>" + L("missed", "没抓到") + "</td>";
      return "<td>" + (lag === 0 ? L("same day", "当天") : L("+" + lag + (lag === 1 ? " day" : " days"), "+" + lag + " 天")) + "</td>";
    }
    function draw() {
      $("#mo-tp", box).value = st.tp; $("#mo-ts", box).value = st.ts;
      $("#mo-tp-v", box).textContent = fmt(st.tp, 1); $("#mo-ts-v", box).textContent = fmt(st.ts, 1);
      $("#mo-reset", box).classList.toggle("is-on", st.tp === MON.DEF.tp && st.ts === MON.DEF.ts);
      setSeg($("#mo-view", box), st.view);
      var R = MON.detect(D, st), h = "<thead><tr><th>" + L("Incident", "事件") + "</th><th>" + L("Overall", "整体") + "</th><th>" + L("Market × platform", "市场 × 平台") + "</th><th>" + L("Failure reason", "失败原因") + "</th></tr></thead><tbody>";
      R.rows.forEach(function (r, i) {
        h += "<tr><td><span class='mo-num'>" + (i + 1) + "</span>" + L(MON.EVENTS[r.key][0], MON.EVENTS[r.key][1]) + "</td>" + cell(r.Blended) + cell(r.Segment) + cell(r.Signal) + "</tr>";
      });
      h += "</tbody><tfoot><tr><td>" + L("Alerts on 42 normal days", "42 个正常日里的误报") + "</td><td>" + R.base.Blended + "</td><td>" + R.base.Segment + "</td><td>" + R.base.Signal + "</td></tr>" +
        "<tr><td>" + L("Days red in the last 42", "最近 42 天里亮红灯的天数") + "</td><td>" + R.recent.Blended + "</td><td>" + R.recent.Segment + "</td><td>" + R.recent.Signal + "</td></tr></tfoot>";
      $("#mo-table", box).innerHTML = h;
      var caught = function (rule) { return R.rows.filter(function (r) { return r[rule] !== null; }).length; };
      var sum = function (rule) { return R.rows.reduce(function (a, r) { return a + (r[rule] === null ? 0 : r[rule]); }, 0); };
      $("#mo-read", box).innerHTML = L(
        "The failure-reason alarm catches <b>" + caught("Signal") + " of 5</b> incidents with " + R.base.Signal + " false " + (R.base.Signal === 1 ? "alert" : "alerts") + " on normal days. The overall alarm catches " + caught("Blended") + " and is red on <b>" + R.recent.Blended + " of 42</b> recent days, but a red light on every day can't tell you what broke.",
        "按失败原因报警抓到 <b>5 个里的 " + caught("Signal") + " 个</b>，正常日误报 " + R.base.Signal + " 次。整体报警抓到 " + caught("Blended") + " 个，最近 42 天里有 <b>" + R.recent.Blended + " 天</b>亮红灯，可天天都红，也就说不出到底哪里坏了。");
      MON.draw(D, st);
    }
    draw();
    redraws.push(draw);
  };

  MON.draw = function (D, st) {
    var svg = $("#mo-plot"); clear(svg);
    var rule = st.view, targets = Object.keys(D.z[rule]);
    if (rule === "Signal") targets = targets.filter(function (t) { return D.z[rule][t].some(function (v) { return v != null && v > 1; }); });
    var W = Math.max(widthOf(svg), 640), lw = ZH ? 118 : 150, m = { l: lw, r: 10, t: 22 }, lineH = 80, rowH = 17, gap = 14;
    var H = m.t + lineH + gap + rowH * targets.length + 26;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var cw = (W - m.l - m.r) / D.n, x = function (d) { return m.l + d * cw; };
    // pass-rate line
    var lo = 0.55, hi = 0.9, y = function (v) { return m.t + (hi - v) / (hi - lo) * lineH; };
    var g = s("g", { "class": "ax" }, svg);
    [0.6, 0.7, 0.8, 0.9].forEach(function (v) {
      s("line", { x1: m.l, x2: W - m.r, y1: y(v), y2: y(v), "class": "grid" }, g);
      s("text", { x: m.l - 8, y: y(v) + 4, "text-anchor": "end" }, g).textContent = (v * 100) + "%";
    });
    s("text", { x: 0, y: m.t - 8, "class": "dl muted" }, svg).textContent = L("Daily pass rate", "每日通过率");
    var dd = "";
    D.pass.forEach(function (v, i) { dd += (i ? "L" : "M") + (x(i) + cw / 2).toFixed(1) + " " + y(v).toFixed(1); });
    s("path", { d: dd, "class": "ln s1" }, svg);
    // heatmap rows
    var top = m.t + lineH + gap;
    targets.forEach(function (t, r) {
      var yy = top + r * rowH;
      s("text", { x: m.l - 8, y: yy + rowH / 2 + 4, "text-anchor": "end", "class": "rl" }, svg).textContent = MON.label(rule, t);
      D.z[rule][t].forEach(function (v, d) {
        if (v == null) return;
        var thr = rule === "Signal" ? st.ts : st.tp, cls;
        if (v >= thr) cls = "hm-n4"; else if (v <= 0) cls = "hm-0"; else cls = "hm-p" + Math.min(4, Math.max(1, Math.ceil(v / thr * 4)));
        var c = s("rect", { x: x(d) + 0.5, y: yy + 1, width: Math.max(cw - 1, 1), height: rowH - 2, rx: 1.5, "class": cls }, svg);
        c.addEventListener("pointermove", function (e) {
          showTip("<b>" + MON.short(D, d) + " · " + MON.label(rule, t) + "</b>" + L("Score ", "偏离程度 ") + fmt(v, 1) + L(" (alarm at ", "（报警线 ") + fmt(thr, 1) + L(")", "）") + "<br>" +
            (v >= thr ? L("Alarm fires", "报警") : L("No alarm", "不报警")), e.clientX, e.clientY);
        });
        c.addEventListener("pointerleave", hideTip);
      });
    });
    // event markers
    D.events.forEach(function (e, i) {
      s("line", { x1: x(e.start), x2: x(e.start), y1: m.t - 4, y2: top + rowH * targets.length, "class": "mark" }, svg);
      var cx = x(e.start), cy = m.t - 12;
      s("circle", { cx: cx, cy: cy, r: 7, "class": "mo-badge" }, svg);
      s("text", { x: cx, y: cy + 3.5, "text-anchor": "middle", "class": "mo-badge-t" }, svg).textContent = i + 1;
    });
    for (var d = 0; d < D.n; d += 14) s("text", { x: x(d) + cw / 2, y: H - 6, "text-anchor": "middle" }, g).textContent = MON.short(D, d);
  };

  /* ---------- boot ---------- */
  CR.init(); Q.init(); AB.init();
  fetch(BASE + "/assets/data/usdcad.json")
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(FX.init)
    .catch(function () { $("#fx-note").textContent = L("The price series didn't load. Refresh to try again.", "价格数据没有加载出来，刷新再试一次。"); });
  if ($("#renewal")) {
    fetch(BASE + "/assets/data/renewal_queue.json")
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(RL.init)
      .catch(function () { $("#rl-read").textContent = L("The account data didn't load. Refresh to try again.", "账户数据没有加载出来，刷新再试一次。"); });
  }
  if ($("#onboard")) {
    fetch(BASE + "/assets/data/onboarding_alerts.json")
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(MON.init)
      .catch(function () { $("#mo-read").textContent = L("The daily data didn't load. Refresh to try again.", "每日数据没有加载出来，刷新再试一次。"); });
  }
  window.LabTest = { FX: FX, AB: AB, Q: Q, CR: CR, RL: RL, MON: MON };
})();
