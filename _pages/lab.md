---
layout: default
permalink: /lab/
title: "Decision Lab"
excerpt: "Six small instruments built from decisions in my projects: renewal-review economics on a synthetic subscription book, an alerting backtest for a fintech onboarding funnel, a backtest on the real USD/CAD series, the SF crime paper's published coefficients, a review-queue cutoff, and an A/B test planner."
author_profile: true
---

{% include lab-style.html %}

<div class="lab tex2jax_ignore" id="lab" data-base="{{ site.baseurl }}" markdown="0">

<div class="cw-hero">
  <span class="cw-eyebrow">DECISION LAB</span>
  <h1>Change the assumptions behind my <em>work</em></h1>
  <p class="cw-sub">Each project below came down to one decision: how many accounts are worth a person's time, which alarm would have caught a problem, which parameters to trust, which model's error bars to believe, where to cut a review queue, how long to run a test. These six tools let you make that call yourself. Each one says where its numbers come from: a project's own synthetic data, real market data, a paper's published tables, a simulation or a formula. Where the original data belongs to a company I worked for, I used generated data instead.</p>
</div>

<ol class="lab-index">
  <li><a href="#renewal"><span class="src">Project data · synthetic</span><b>Which renewals are worth reviewing</b><span class="q">How many accounts should a person check, and in what order?</span></a></li>
  <li><a href="#onboard"><span class="src">Project data · synthetic</span><b>Tune a monitoring alarm</b><span class="q">Which alarm would have caught five incidents, and how fast?</span></a></li>
  <li><a href="#fx"><span class="src">Real data</span><b>USD/CAD crossover backtest</b><span class="q">Which settings hold up, and do they survive trading costs?</span></a></li>
  <li><a href="#crime"><span class="src">Published tables</span><b>SF crime: which effects survive</b><span class="q">What happens to the findings when the count model is right?</span></a></li>
  <li><a href="#queue"><span class="src sim">Simulated</span><b>Where to cut a review queue</b><span class="q">How much review can you drop without losing a material case?</span></a></li>
  <li><a href="#ab"><span class="src sim">Formula</span><b>Size an A/B test</b><span class="q">Can your traffic detect the lift you're hoping for?</span></a></li>
</ol>

<!-- ============ 0. RenewalLens ============ -->
<section class="lab-card" id="renewal" aria-labelledby="rl-h">
  <header>
    <span class="src">Project data · 231 synthetic accounts</span>
    <h2 id="rl-h">Which renewals are worth a person's time?</h2>
    <p class="from">From <a href="{{ site.baseurl }}/projects/#card-project_renewal">RenewalLens</a>. My pipeline found 231 subscription accounts that need a pricing review. The 4% scenario says the gap is worth $65,319 a year, but every review costs analyst time, some contracts won't allow a change, and some customers leave. This is the review-economics model from the project, ported line for line: with the project's assumptions it gives the same numbers as the report.</p>
  </header>

  <div class="bar">
    <button type="button" class="preset" id="rl-reset">Project assumptions</button>
  </div>

  <div class="ctl">
    <div><label for="rl-u">Price increase <output id="rl-u-v">4.0%</output></label><input id="rl-u" type="range" min="2.5" max="6" step="0.5" value="4"></div>
    <div><label for="rl-d">Extra churn it causes <output id="rl-d-v">1.50%</output></label><input id="rl-d" type="range" min="0" max="6" step="0.25" value="1.5"><span class="hint">Added chance the customer leaves because of the increase.</span></div>
    <div><label for="rl-m">Gross margin <output id="rl-m-v">80%</output></label><input id="rl-m" type="range" min="60" max="100" step="5" value="80"></div>
    <div><label for="rl-h">Horizon <output id="rl-h-v">3 years</output></label><input id="rl-h" type="range" min="1" max="5" step="1" value="3"></div>
    <div><label for="rl-pc">Contract allows it, clean history <output id="rl-pc-v">70%</output></label><input id="rl-pc" type="range" min="40" max="95" step="5" value="70"></div>
    <div><label for="rl-pe">Contract allows it, exception pattern <output id="rl-pe-v">15%</output></label><input id="rl-pe" type="range" min="0" max="40" step="5" value="15"><span class="hint">Recent repricing, manual price, ended discount and similar.</span></div>
    <div><label for="rl-hrs">Review time per account <output id="rl-hrs-v">4.0 h</output></label><input id="rl-hrs" type="range" min="1" max="8" step="0.5" value="4"><span class="hint">At $100 an hour, contract lookup included.</span></div>
    <div><label for="rl-cap">Reviews your team can do <output id="rl-cap-v">50</output></label><input id="rl-cap" type="range" min="1" max="231" step="1" value="50"></div>
  </div>

  <div class="kpis" aria-live="polite">
    <div><b id="rl-be">–</b><span>Extra churn that wipes out the increase</span></div>
    <div><b id="rl-exp">–</b><span id="rl-exp-l">Expected first-year gain, before review cost</span></div>
    <div><b id="rl-best">–</b><span id="rl-best-l">Best review order</span></div>
    <div><b id="rl-all">–</b><span>Reviewing all 231 by hand</span></div>
  </div>
  <p class="read" id="rl-read"></p>

  <h3>Expected net value after reviewing the first N accounts</h3>
  <div class="legend" id="rl-legend"></div>
  <svg class="chart" id="rl-plot" role="img" aria-label="Cumulative expected net value by review order"></svg>
  <p class="note" style="margin-top:.4rem">Dots mark where each order should stop. The dashed line is an upper bound that knows which accounts hold an exception, which no analyst knows before a review.</p>

  <div class="takeaway"><p><b>What changed my mind:</b> the priority score I built is good at finding accounts that need a look, because it leaves account size out on purpose. Once review time costs money, size matters, so the score became the filter and a value-weighted order became the queue. Try raising review time to 6 hours, or the horizon to 1 year.</p></div>
  <p class="note">Each account's value is the chance its contract allows the change × its no-uplift ARR × (increase − extra churn × (increase + margin)) × horizon, minus the review cost. All 231 accounts and their signals come from the project's synthetic billing export; none of it is a real company's data, and every economic input is an assumption.</p>
</section>

<!-- ============ 0b. Fintech onboarding ============ -->
<section class="lab-card" id="onboard" aria-labelledby="mo-h">
  <header>
    <span class="src">Project data · 91 days, 141,300 synthetic attempts</span>
    <h2 id="mo-h">Tune the alarm: would you have caught it?</h2>
    <p class="from">From <a href="{{ site.baseurl }}/projects/#card-project_onboarding">Fintech Onboarding</a>. A wallet's identity-verification pass rate fell from 84.6% to 78.2% because of five different problems. A single alert on the overall pass rate was red on 38 of the last 42 days and never said what was wrong. Below are the same 91 days scored three ways, using the project's own daily scores. Move the alarm lines and see which incidents each alarm catches, how fast, and how often it fires on normal days.</p>
  </header>

  <div class="bar">
    <div class="tg" id="mo-view" role="group" aria-label="Rows to show"><button type="button" data-v="Blended">Overall</button><button type="button" data-v="Segment">Market × platform</button><button type="button" data-v="Signal" class="is-on">Failure reason</button></div>
    <button type="button" class="preset" id="mo-reset">Project thresholds</button>
  </div>

  <div class="ctl">
    <div><label for="mo-tp">Pass-rate alarm line <output id="mo-tp-v">3.0</output></label><input id="mo-tp" type="range" min="1.5" max="6" step="0.5" value="3"><span class="hint">Fires when a pass rate falls this many standard deviations below its normal level (overall and per market × platform).</span></div>
    <div><label for="mo-ts">Failure-reason alarm line <output id="mo-ts-v">4.0</output></label><input id="mo-ts" type="range" min="2" max="8" step="0.5" value="4"><span class="hint">Fires when one reason's share of failures rises this far above normal.</span></div>
  </div>

  <p class="read" id="mo-read" aria-live="polite"></p>

  <h3>Days until each alarm first fires</h3>
  <div class="mo-tablewrap"><table class="mo-table" id="mo-table"></table></div>

  <h3>Daily score for each row</h3>
  <div class="legend"><svg width="14" height="10" aria-hidden="true" style="vertical-align:middle;margin-right:.4rem"><rect class="hm-p1" width="14" height="10" rx="2"/></svg><span>Below the alarm line (darker = closer)</span><svg width="14" height="10" aria-hidden="true" style="vertical-align:middle;margin-right:.4rem"><rect class="hm-n4" width="14" height="10" rx="2"/></svg><span>Alarm fires</span><span class="m">Numbered markers are when each incident started</span></div>
  <div class="mo-wrap"><svg class="chart" id="mo-plot" role="img" aria-label="Daily pass rate and daily alarm scores, with incident start dates"></svg></div>

  <div class="takeaway"><p><b>What the backtest showed:</b> the biggest problem, Market B's new ID card, took 20 days to move the overall number. An alarm on the share of "unsupported document" failures caught it on day 9 and pointed straight at the cause. Try lowering the failure-reason line to 3 and watch the false alerts climb.</p></div>
  <p class="note">Each score is a binomial z-score for that day against the first six weeks, divided by how much the score varied on those normal days, so a line of 3 fires about as rarely as a z-score of 3 should. Thresholds are illustrative. All data is generated for the case study; the company, markets and vendor are invented.</p>
</section>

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
