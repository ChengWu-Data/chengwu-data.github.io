---
layout: default
permalink: /lab/
title: "Decision Lab"
excerpt: "Four small instruments built from decisions in my projects: a backtest on the real USD/CAD series, the SF crime paper's published coefficients, a review-queue cutoff, and an A/B test planner."
author_profile: true
---

<style>
.lab { --s1: #6d4195; --s2: #d0782a; --ref: #a59bb0; --grid: rgba(109,65,149,.10); --axis: rgba(43,34,51,.28);
  --band: rgba(109,65,149,.035); --rule: var(--cw-purple-border); color: var(--cw-body-text); }
:root[data-theme="dark"] .lab { --s1: #a27ad6; --s2: #d0822f; --ref: #6e607d; --grid: rgba(180,143,224,.12); --axis: rgba(241,234,248,.3); --band: rgba(180,143,224,.04); }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) .lab { --s1: #a27ad6; --s2: #d0822f; --ref: #6e607d; --grid: rgba(180,143,224,.12); --axis: rgba(241,234,248,.3); --band: rgba(180,143,224,.04); } }

.lab h1, .lab h2, .lab h3 { border: 0; padding: 0; }
.lab p { line-height: 1.65; max-width: 70ch; }
.lab-index { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: .75rem; margin: 1.5rem 0 2.5rem; padding: 0; list-style: none; }
.lab-index a { display: block; height: 100%; padding: .9rem 1rem; border: 1px solid var(--rule); border-radius: var(--cw-radius-md); background: var(--cw-surface); text-decoration: none !important; color: var(--cw-ink) !important; box-shadow: var(--cw-shadow-sm); transition: border-color .15s, transform .15s; }
.lab-index a:hover { border-color: var(--cw-purple); transform: translateY(-1px); }
.lab-index b { display: block; font-size: .98rem; line-height: 1.35; margin-top: .35rem; }
.lab-index span.q { display: block; font-size: .86rem; color: var(--cw-muted); margin-top: .3rem; line-height: 1.4; }

.src { display: inline-block; font-size: .72rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; padding: .15rem .45rem; border-radius: 4px; background: var(--cw-purple-soft); color: var(--cw-purple-dark); border: 1px solid var(--rule); }
.src.sim { background: transparent; color: var(--cw-muted); border-style: dashed; }

.lab-card { background: var(--cw-surface); border: 1px solid var(--rule); border-radius: var(--cw-radius-md); box-shadow: var(--cw-shadow-sm); padding: 1.6rem 1.75rem 1.4rem; margin: 0 0 2rem; scroll-margin-top: 80px; }
.lab-card > header { margin-bottom: 1.1rem; }
.lab-card h2 { font-size: 1.4rem; font-weight: 800; letter-spacing: -.01em; color: var(--cw-ink); margin: .55rem 0 .4rem; line-height: 1.25; }
.lab-card .from { font-size: .9rem; color: var(--cw-muted); margin: 0; }
.lab-card .from a { color: var(--cw-purple); }
.lab-card h3 { font-size: .8rem; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; color: var(--cw-muted); margin: 1.4rem 0 .5rem; }

.ctl { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: .9rem 1.5rem; padding: 1rem 0; border-top: 1px solid var(--rule); border-bottom: 1px solid var(--rule); margin: 0 0 1rem; }
.ctl label, .ctl .lbl { display: block; font-size: .84rem; font-weight: 600; color: var(--cw-ink); margin-bottom: .35rem; }
.ctl label output, .ctl .lbl output { float: right; font-weight: 700; color: var(--cw-purple); font-variant-numeric: tabular-nums; }
.ctl input[type=range] { width: 100%; accent-color: var(--cw-purple); margin: .2rem 0 0; }
.ctl input[type=number] { width: 100%; padding: .4rem .55rem; border: 1px solid var(--rule); border-radius: 6px; background: var(--cw-surface); color: var(--cw-ink); font: inherit; font-size: .95rem; font-variant-numeric: tabular-nums; }
.ctl .check { display: flex; align-items: center; gap: .5rem; font-weight: 600; font-size: .88rem; color: var(--cw-ink); margin-top: .2rem; }
.ctl .check input { accent-color: var(--cw-purple); width: 1rem; height: 1rem; }
.ctl .hint { display: block; font-size: .78rem; color: var(--cw-muted); font-weight: 400; margin-top: .3rem; line-height: 1.35; }

.tg { display: inline-flex; flex-wrap: wrap; border: 1px solid var(--rule); border-radius: 7px; overflow: hidden; }
.tg button { font: inherit; font-size: .84rem; padding: .38rem .7rem; border: 0; border-right: 1px solid var(--rule); background: transparent; color: var(--cw-body-text); cursor: pointer; }
.tg button:last-child { border-right: 0; }
.tg button.is-on { background: var(--cw-purple); color: #fff; font-weight: 600; }
.tg button:focus-visible, .preset:focus-visible, .lab-btn:focus-visible { outline: 2px solid var(--cw-purple); outline-offset: 2px; }
.bar { display: flex; flex-wrap: wrap; align-items: center; gap: .6rem 1rem; margin: 0 0 1rem; }
.bar .lbl { font-size: .84rem; font-weight: 600; color: var(--cw-ink); }
.preset, .lab-btn { font: inherit; font-size: .84rem; padding: .38rem .75rem; border: 1px solid var(--rule); border-radius: 7px; background: transparent; color: var(--cw-purple); cursor: pointer; font-weight: 600; }
.preset.is-on { background: var(--cw-purple-soft); border-color: var(--cw-purple); }
.lab-btn:hover, .preset:hover { border-color: var(--cw-purple); }

.kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: .5rem 1.25rem; margin: 0 0 .4rem; }
.kpis div { min-width: 0; }
.kpis b { display: block; font-size: 1.75rem; font-weight: 800; color: var(--cw-ink); letter-spacing: -.02em; line-height: 1.1; font-variant-numeric: tabular-nums; }
.kpis span { display: block; font-size: .82rem; color: var(--cw-muted); margin-top: .2rem; line-height: 1.35; }
.read { font-size: .93rem; color: var(--cw-body-text); margin: .4rem 0 0; min-height: 1.5em; }
.read b { color: var(--cw-ink); }

.lab svg.chart { display: block; width: 100%; height: auto; margin: .3rem 0 0; overflow: visible; touch-action: pan-y; }
.chart .ax text { font-size: 11px; fill: var(--cw-muted); font-variant-numeric: tabular-nums; }
.chart .ax .axt { font-size: 13px; font-style: italic; fill: var(--cw-body-text); }
.chart .grid { stroke: var(--grid); stroke-width: 1; }
.chart .base { stroke: var(--axis); stroke-width: 1; }
.chart .ln { fill: none; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
.chart .ln.s1 { stroke: var(--s1); } .chart .ln.s2 { stroke: var(--s2); } .chart .ln.ref { stroke: var(--ref); }
.chart .ln.dash { stroke-dasharray: 4 4; stroke-width: 1.5; }
.chart .dot { stroke: var(--cw-surface); stroke-width: 2; }
.chart .dot.s1 { fill: var(--s1); } .chart .dot.s2 { fill: var(--s2); }
.chart .cross, .chart .mark { stroke: var(--cw-muted); stroke-width: 1; stroke-dasharray: 3 3; }
.chart .dl { font-size: 12px; font-weight: 600; fill: var(--cw-ink); }
.chart .dl.muted { fill: var(--cw-muted); font-weight: 500; }
.chart .rl { font-size: 12px; fill: var(--cw-body-text); }
.chart .band { fill: var(--band); }
.chart .ci { stroke-width: 2; stroke-linecap: round; } .chart .ci.s1 { stroke: var(--s1); } .chart .ci.s2 { stroke: var(--s2); }
.chart .pt { fill: var(--cw-surface); stroke-width: 2; } .chart .pt.s1 { stroke: var(--s1); } .chart .pt.s2 { stroke: var(--s2); }
.chart .pt.is-sig.s1 { fill: var(--s1); } .chart .pt.is-sig.s2 { fill: var(--s2); }
.chart .cell { cursor: pointer; outline: none; }
.chart .cell:focus-visible .hm-sel, .chart .cell:hover rect:first-child { stroke: var(--cw-ink); stroke-width: 1; }
.chart .hm-t { font-size: 11px; fill: var(--cw-ink); font-variant-numeric: tabular-nums; pointer-events: none; }
.chart .hm-t.on-dark { fill: #fff; }
.chart .hm-sel { fill: none; stroke: var(--cw-ink); stroke-width: 2.5; pointer-events: none; }
.hm-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; }
.hm-wrap svg.chart { max-width: 620px; min-width: 520px; }
.hm-0 { fill: #efeaf3; }
.hm-p1 { fill: #e4d8f0; } .hm-p2 { fill: #c9b1e2; } .hm-p3 { fill: #a988cf; } .hm-p4 { fill: #8660b5; } .hm-p5 { fill: #5f3787; }
.hm-n1 { fill: #f6e2cf; } .hm-n2 { fill: #efc49b; } .hm-n3 { fill: #e39f62; } .hm-n4 { fill: #c8722a; } .hm-n5 { fill: #9c5216; }
:root[data-theme="dark"] .lab .hm-0 { fill: #342a40; }
:root[data-theme="dark"] .lab .hm-p1 { fill: #3d3052; } :root[data-theme="dark"] .lab .hm-p2 { fill: #503c72; } :root[data-theme="dark"] .lab .hm-p3 { fill: #6a4f98; } :root[data-theme="dark"] .lab .hm-p4 { fill: #8a68c0; } :root[data-theme="dark"] .lab .hm-p5 { fill: #b393e6; }
:root[data-theme="dark"] .lab .hm-n1 { fill: #4a3529; } :root[data-theme="dark"] .lab .hm-n2 { fill: #6b4528; } :root[data-theme="dark"] .lab .hm-n3 { fill: #92592a; } :root[data-theme="dark"] .lab .hm-n4 { fill: #bb7430; } :root[data-theme="dark"] .lab .hm-n5 { fill: #e39a4c; }
:root[data-theme="dark"] .lab .chart .hm-t.on-dark { fill: #1b1322; }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) .lab .hm-0 { fill: #342a40; }
  :root:not([data-theme="light"]) .lab .hm-p1 { fill: #3d3052; } :root:not([data-theme="light"]) .lab .hm-p2 { fill: #503c72; } :root:not([data-theme="light"]) .lab .hm-p3 { fill: #6a4f98; } :root:not([data-theme="light"]) .lab .hm-p4 { fill: #8a68c0; } :root:not([data-theme="light"]) .lab .hm-p5 { fill: #b393e6; }
  :root:not([data-theme="light"]) .lab .hm-n1 { fill: #4a3529; } :root:not([data-theme="light"]) .lab .hm-n2 { fill: #6b4528; } :root:not([data-theme="light"]) .lab .hm-n3 { fill: #92592a; } :root:not([data-theme="light"]) .lab .hm-n4 { fill: #bb7430; } :root:not([data-theme="light"]) .lab .hm-n5 { fill: #e39a4c; }
  :root:not([data-theme="light"]) .lab .chart .hm-t.on-dark { fill: #1b1322; } }

.side { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.25rem; margin-top: 1.25rem; padding-top: 1rem; border-top: 1px solid var(--rule); }
.side .takeaway { grid-column: 1 / -1; margin-top: 0; }
.legend { display: flex; flex-wrap: wrap; gap: .4rem 1.1rem; font-size: .84rem; color: var(--cw-body-text); margin: .2rem 0 .3rem; }
.legend .sw { display: inline-block; width: 14px; height: 3px; border-radius: 2px; vertical-align: middle; margin-right: .4rem; }
.legend .sw.s1 { background: var(--s1); } .legend .sw.s2 { background: var(--s2); } .legend .sw.ref { background: var(--ref); }
.legend .m { color: var(--cw-muted); }
.note { font-size: .86rem; color: var(--cw-muted); margin: .9rem 0 0; line-height: 1.55; }
.note b { color: var(--cw-body-text); }
.takeaway { border-left: 3px solid var(--cw-purple); padding: .15rem 0 .15rem 1rem; margin: 1.2rem 0 0; }
.takeaway p { margin: 0; font-size: .95rem; }
.lab details { margin-top: .9rem; font-size: .88rem; }
.lab summary { cursor: pointer; color: var(--cw-purple); font-weight: 600; }
.lab table { border-collapse: collapse; width: 100%; margin-top: .6rem; font-variant-numeric: tabular-nums; font-size: .85rem; }
.lab th, .lab td { text-align: left; padding: .35rem .5rem; border-bottom: 1px solid var(--rule); }
.lab th { color: var(--cw-ink); font-weight: 700; }
.side .stat b { display: block; font-size: 1.45rem; font-weight: 800; color: var(--cw-ink); font-variant-numeric: tabular-nums; line-height: 1.15; }
.side .stat span { display: block; font-size: .82rem; color: var(--cw-muted); margin-top: .15rem; line-height: 1.4; }
.assume { margin: .6rem 0 0; padding-left: 1.1rem; font-size: .86rem; color: var(--cw-muted); }
.assume li { margin: .2rem 0; line-height: 1.5; }

.lab-tip { position: absolute; z-index: 60; pointer-events: none; max-width: 280px; padding: .5rem .65rem; border-radius: 7px; background: var(--cw-surface); color: var(--cw-body-text); border: 1px solid var(--cw-purple-border); box-shadow: var(--cw-shadow-md); font-size: .8rem; line-height: 1.5; font-variant-numeric: tabular-nums; }
.lab-tip b { display: block; color: var(--cw-ink); margin-bottom: .15rem; }
.lab-tip .k { display: inline-block; width: 10px; height: 3px; border-radius: 2px; margin-right: .4rem; vertical-align: middle; }
.lab-tip .k.s1 { background: var(--s1, #6d4195); } .lab-tip .k.s2 { background: var(--s2, #d0782a); } .lab-tip .k.ref { background: var(--ref, #a59bb0); }
.lab-tip .m { color: var(--cw-muted); }
body { --s1: #6d4195; --s2: #d0782a; --ref: #a59bb0; }
:root[data-theme="dark"] body { --s1: #a27ad6; --s2: #d0822f; --ref: #6e607d; }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) body { --s1: #a27ad6; --s2: #d0822f; --ref: #6e607d; } }

@media (max-width: 900px) {
  .lab-index { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .side { grid-template-columns: minmax(0, 1fr); gap: .9rem; }
}
@media (max-width: 560px) {
  .lab-card { padding: 1.2rem 1rem 1.1rem; }
  .kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .9rem 1rem; }
  .kpis b { font-size: 1.45rem; }
  .lab-index { grid-template-columns: minmax(0, 1fr); }
}
</style>

<div class="lab" id="lab" data-base="{{ site.baseurl }}" markdown="0">

<div class="cw-hero">
  <span class="cw-eyebrow">DECISION LAB</span>
  <h1>Change the assumptions behind my <em>work</em></h1>
  <p class="cw-sub">Each project below came down to one decision: which parameters to trust, which model's error bars to believe, where to cut a review queue, how long to run a test. These four tools let you make that call yourself. Two run on the real data and the published tables. The other two use simulated inputs or plain formulas, because the original data belongs to the companies I worked for. Each tool is labeled.</p>
</div>

<ol class="lab-index">
  <li><a href="#fx"><span class="src">Real data</span><b>USD/CAD crossover backtest</b><span class="q">Which settings hold up, and do they survive trading costs?</span></a></li>
  <li><a href="#crime"><span class="src">Published tables</span><b>SF crime: which effects survive</b><span class="q">What happens to the findings when the count model is right?</span></a></li>
  <li><a href="#queue"><span class="src sim">Simulated</span><b>Where to cut a review queue</b><span class="q">How much review can you drop without losing a material case?</span></a></li>
  <li><a href="#ab"><span class="src sim">Formula</span><b>Size an A/B test</b><span class="q">Can your traffic detect the lift you're hoping for?</span></a></li>
</ol>

<!-- ============ 1. FX ============ -->
<section class="lab-card" id="fx" aria-labelledby="fx-h">
  <header>
    <span class="src">Real data · 5,767 trading days</span>
    <h2 id="fx-h">USD/CAD crossover backtest, 2003–2025</h2>
    <p class="from">From <a href="{{ site.baseurl }}/projects/#card-project_fx">Exponential Smoothing Trend Strategy</a>. This is the notebook's rule, ported line for line: the two report settings reproduce its Sharpe ratios of 0.26 and 0.45.</p>
  </header>

  <div class="bar">
    <span class="lbl">Start from</span>
    <button type="button" class="preset" data-preset="2,3">Report baseline · α 0.10, β 0.25</button>
    <button type="button" class="preset" data-preset="4,6">Report best · α 0.20, β 0.60</button>
  </div>

  <div class="ctl">
    <div><label for="fx-a">Smoothing α <output id="fx-a-v">0.20</output></label><input id="fx-a" type="range" min="1" max="10" step="1" value="4"></div>
    <div><label for="fx-b">Smoothing β <output id="fx-b-v">0.60</output></label><input id="fx-b" type="range" min="1" max="8" step="1" value="6"><span class="hint">α stays below β, as in the report's grid.</span></div>
    <div><span class="lbl" id="fx-buf-l">Entry buffer (pips)</span>
      <div class="tg" id="fx-buf" role="group" aria-labelledby="fx-buf-l"><button type="button" data-v="0" class="is-on">None</button><button type="button" data-v="0.0002">2</button><button type="button" data-v="0.0005">5</button><button type="button" data-v="0.001">10</button></div>
      <label class="check"><input type="checkbox" id="fx-decel"> Exit when ES(β) turns</label></div>
    <div><label for="fx-cost">Cost per unit traded <output id="fx-cost-v">none</output></label><input id="fx-cost" type="range" min="0" max="6" step="1" value="0"><span class="hint">In basis points. A reversal trades two units. The report assumed zero.</span></div>
  </div>

  <div class="kpis" aria-live="polite">
    <div><b id="fx-sharpe">–</b><span>Sharpe ratio</span></div>
    <div><b id="fx-total">–</b><span>Total return</span></div>
    <div><b id="fx-trades">–</b><span>Completed trades</span></div>
    <div><b id="fx-hit">–</b><span>Trades that made money</span></div>
  </div>
  <p class="read" id="fx-note"></p>

  <h3>Growth of $1</h3>
  <div class="legend"><span><i class="sw s1"></i>Strategy</span><span><i class="sw ref"></i>Hold USD/CAD</span></div>
  <svg class="chart" id="fx-curve" role="img" aria-label="Growth of one dollar for the strategy and for holding USD/CAD, 2003 to 2025"></svg>

  <h3>Sharpe ratio across the report's grid</h3>
  <p class="note" style="margin-top:0">Click a cell to load it. The grid reruns with your buffer, exit and cost settings. <span id="fx-best"></span></p>
  <div class="hm-wrap"><svg class="chart" id="fx-grid" role="img" aria-label="Sharpe ratio for each alpha and beta pair"></svg></div>

  <div class="takeaway"><p><b>Try this:</b> the best setting trades more than twice as often as the baseline. Raise the cost to 1 bp and check whether it still wins.</p></div>
  <p class="note">Rules as in the notebook: ES(α) and ES(β) are exponential smoothers of the daily close. Go long when ES(α) crosses above ES(β) by more than the buffer, short on the opposite cross. Positions earn the next day's return, Sharpe is annualized over 252 days, and a trade closes when the position flips or goes flat. Costs are my addition; the rest is unchanged.</p>
</section>

<!-- ============ 2. SF crime ============ -->
<section class="lab-card" id="crime" aria-labelledby="cr-h">
  <header>
    <span class="src">Published tables · 913,732 incidents</span>
    <h2 id="cr-h">SF crime: which effects survive the right model?</h2>
    <p class="from">From <a href="{{ site.baseurl }}/projects/#card-project2">Socioeconomic Factors of Crime in San Francisco</a>. Every coefficient and standard error is from Tables 2 to 5 of the paper. Intervals are coefficient ± 1.96 SE.</p>
  </header>

  <div class="bar">
    <div class="tg" id="cr-type" role="group" aria-label="Crime type"><button type="button" data-v="0" class="is-on">Public order</button><button type="button" data-v="1">Violent</button><button type="button" data-v="2">Property</button></div>
    <div class="tg" id="cr-view" role="group" aria-label="Level of analysis"><button type="button" data-v="tract" class="is-on">Tract counts</button><button type="button" data-v="logit">Single incidents</button></div>
  </div>

  <div>
    <div>
      <p class="read" id="cr-sum" aria-live="polite"></p>
      <div class="legend" id="cr-legend"></div>
      <svg class="chart" id="cr-plot" role="img" aria-label="Coefficient estimates with 95 percent intervals"></svg>
      <details><summary>Show the numbers</summary><table id="cr-table"></table></details>
    </div>
    <aside class="side">
      <div class="stat"><b id="cr-auc">–</b><span>AUC predicting single incidents (fixed-effects logit). 0.5 is a coin flip.</span></div>
      <div class="stat"><b id="cr-r2">–</b><span>Out-of-sample R² for tract-year counts, Poisson / negative binomial.</span></div>
      <div class="stat"><b>&lt; 0.1</b><span>Intraclass correlation for every crime type, so most variation is within tracts. That's why the logit uses tract fixed effects.</span></div>
      <div class="takeaway"><p><b>What I'd tell a decision-maker:</b> neighborhood conditions are weak at predicting any single incident, but they do predict how many incidents a tract will see. Plan at the tract level and quote the negative binomial error bars, not the Poisson ones.</p></div>
    </aside>
  </div>
  <p class="note">Population and year terms are left out of the chart because their scale is far from the others. They are in the paper.</p>
</section>

<!-- ============ 3. Review queue ============ -->
<section class="lab-card" id="queue" aria-labelledby="q-h">
  <header>
    <span class="src sim">Simulated cases · method from real work</span>
    <h2 id="q-h">Where to cut a ranked review queue</h2>
    <p class="from">From my <a href="{{ site.baseurl }}/about/#exp-tarte">risk-analytics internship</a>, where I replaced case-by-case review with a ranked queue checked against reviewers' past decisions. The real cases are confidential. These 4,000 are generated, so the shape of the trade-off is real but the numbers aren't the company's.</p>
  </header>

  <div class="ctl">
    <div><label for="q-k">Review the top <output id="q-k-v">30%</output></label><input id="q-k" type="range" min="1" max="100" step="1" value="30"></div>
    <div><label for="q-auc">Ranking quality (AUC) <output id="q-auc-v">0.80</output></label><input id="q-auc" type="range" min="60" max="95" step="1" value="80"><span class="hint">How well the score separates exceptions from clean cases.</span></div>
    <div><span class="lbl">&nbsp;</span><button type="button" class="lab-btn" id="q-set">Cut at the safe point</button> <button type="button" class="lab-btn" id="q-new">New sample</button></div>
  </div>

  <div class="kpis" aria-live="polite">
    <div><b id="q-prec">–</b><span>Precision@K: reviewed cases that are exceptions</span></div>
    <div><b id="q-rec">–</b><span>Recall: exceptions caught</span></div>
    <div><b id="q-mat">–</b><span>Material cases caught</span></div>
    <div><b id="q-lift">–</b><span>Lift over random order</span></div>
  </div>
  <p class="read" id="q-need"></p>

  <h3>Share of cases caught, by share of the queue reviewed</h3>
  <div class="legend"><span><i class="sw s1"></i>All exceptions</span><span><i class="sw s2"></i>Material exceptions</span><span><i class="sw ref"></i>Random order</span></div>
  <svg class="chart" id="q-plot" role="img" aria-label="Capture curve for all exceptions and for material exceptions"></svg>
  <ul class="assume">
    <li>About 8% of cases are exceptions; one in five of those is material.</li>
    <li>Scores are normally distributed. Material cases score a bit higher than minor ones, since they tend to leave clearer traces.</li>
    <li>The real decision used reviewers' historical calls as ground truth. Here, the labels come from the simulation.</li>
  </ul>
</section>

<!-- ============ 4. A/B ============ -->
<section class="lab-card" id="ab" aria-labelledby="ab-h">
  <header>
    <span class="src sim">Formula · your inputs</span>
    <h2 id="ab-h">Size an A/B test before you run it</h2>
    <p class="from">From my <a href="{{ site.baseurl }}/about/#exp-donglai">data science internship</a>, where I sized three price and promotion tests this way before launch. The defaults are placeholders, not that company's numbers.</p>
  </header>

  <div class="ctl">
    <div><label for="ab-p">Baseline conversion (%)</label><input id="ab-p" type="number" min="0.1" max="90" step="0.1" value="3"></div>
    <div><label for="ab-mde">Lift to detect (relative %)</label><input id="ab-mde" type="number" min="0.5" max="200" step="0.5" value="10"></div>
    <div><label for="ab-daily">Visitors per day in the test</label><input id="ab-daily" type="number" min="10" step="100" value="2000"></div>
    <div><label for="ab-days">Days you can run</label><input id="ab-days" type="number" min="1" max="365" step="1" value="14"></div>
    <div><span class="lbl" id="ab-a-l">Significance (two-sided)</span><div class="tg" id="ab-alpha" role="group" aria-labelledby="ab-a-l"><button type="button" data-v="0.1">0.10</button><button type="button" data-v="0.05" class="is-on">0.05</button><button type="button" data-v="0.01">0.01</button></div></div>
    <div><span class="lbl" id="ab-p-l">Power</span><div class="tg" id="ab-power" role="group" aria-labelledby="ab-p-l"><button type="button" data-v="0.8" class="is-on">80%</button><button type="button" data-v="0.9">90%</button></div></div>
  </div>

  <div class="kpis" aria-live="polite">
    <div><b id="ab-n">–</b><span>Visitors per arm</span></div>
    <div><b id="ab-total">–</b><span>Visitors in total, 50/50 split</span></div>
    <div><b id="ab-dur">–</b><span>Days at your traffic</span></div>
    <div><b id="ab-cap">–</b><span>Smallest detectable lift in your window</span></div>
  </div>
  <p class="read" id="ab-read"></p>

  <h3>Chance of detecting each true lift</h3>
  <div class="legend"><span><i class="sw s1"></i>Sample sized for your lift</span><span><i class="sw s2"></i>Sample your time window allows</span></div>
  <svg class="chart" id="ab-plot" role="img" aria-label="Power curve by true lift"></svg>
  <p class="note">Two-sided two-proportion z-test with an equal split. The real tests also tracked guardrail metrics alongside conversion.</p>
</section>

</div>

<script src="{{ site.baseurl }}/assets/js/lab.js" defer></script>
