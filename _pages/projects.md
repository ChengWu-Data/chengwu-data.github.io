---
layout: default
permalink: /projects/
title: "Projects"
excerpt: "A collection of my research and professional projects."
author_profile: true
---

<div class="cw-hero">
  <span class="cw-eyebrow">PROJECTS</span>
  <h1>Projects that turn data into <em>decisions</em></h1>
  <p class="cw-sub">Quantitative research and applied ML across markets, finance, and social impact — the same focus areas from my analyst work, built out here as full, reproducible projects with real results.</p>
  <div class="cw-stats">
    <div class="cw-stat"><b>9</b><span>PROJECTS</span></div>
    <div class="cw-stat"><b>7</b><span>DOMAINS</span></div>
    <div class="cw-stat"><b>8</b><span>GITHUB REPOS</span></div>
  </div>
</div>

<div class="cw-project-section">

<div class="cw-toolbar" data-role="project-filter">
  <div class="cw-search-wrap">
    <i class="fa-solid fa-magnifying-glass"></i>
    <input class="cw-search" type="text" placeholder="Search projects or tech stack…">
  </div>
  <div class="cw-chips">
    <button type="button" class="cw-chip is-active" data-tag="all">All</button>
    <button type="button" class="cw-chip" data-tag="product">Product &amp; Tools</button>
    <button type="button" class="cw-chip" data-tag="revenue">Revenue &amp; Pricing</button>
    <button type="button" class="cw-chip" data-tag="risk">Risk &amp; Operations</button>
    <button type="button" class="cw-chip" data-tag="quant">Quant &amp; Finance</button>
    <button type="button" class="cw-chip" data-tag="ml">Machine Learning</button>
    <button type="button" class="cw-chip" data-tag="causal">Causal Inference</button>
    <button type="button" class="cw-chip" data-tag="other">Web &amp; Design</button>
  </div>
</div>

<div class="cw-result-count" data-template="Showing {n} of {total} projects" aria-live="polite"></div>

<!-- Project: SponsorScope -->
<div class="project-card project-card--featured" id="card-project_sponsorscope" data-tags="product" style="display:block">
  <img src="{{ site.baseurl }}/images/sponsorscope/cover-art.jpg" style="width:100%;height:auto;aspect-ratio:1672/941;margin-bottom:1.25rem;display:block" alt="Illustration: an Australian Shepherd at a desk reviewing a job posting in SponsorScope, with the verdict Skip and the no-sponsorship sentence highlighted" class="project-image">

  <div class="project-content">
    <div class="project-kicker"><i class="fa-solid fa-magnifying-glass"></i> ★ Featured · 01 · PRODUCT &amp; TOOLS</div>
    <div class="project-title">SponsorScope: job-posting checker for visa sponsorship</div>
    <p class="project-description">
      A free tool I built and use daily. Paste a posting, or scan dozens of company job boards at once, and it finds the sentences
      that rule out candidates who need sponsorship, checks experience and pay against your limits, and highlights the exact words behind
      each verdict, alongside the company's H-1B filings from three years of Department of Labor data (1.6 million filings). Grounded in research on 36 job-seeker posts and tested blind on 324 hand-labeled sentences from 77 companies it had never seen.
      It shows my work in <strong>product discovery, decision trade-offs, evaluation design, and shipping a usable tool</strong>.
    </p>

    <div class="metric-chart">
      <div class="metric-chart-row">
        <span class="metric-chart-label">Say it</span>
        <div class="metric-chart-track"><div class="metric-chart-bar" style="width:7.3%"></div></div>
        <span class="metric-chart-value">10</span>
      </div>
      <div class="metric-chart-row">
        <span class="metric-chart-label">Silent</span>
        <div class="metric-chart-track"><div class="metric-chart-bar metric-chart-bar--accent" style="width:92.7%"></div></div>
        <span class="metric-chart-value">127</span>
      </div>
      <div class="metric-chart-caption">Of 137 analyst postings sampled, how many state a sponsorship policy</div>
    </div>

    <div class="button-row">
      <a href="{{ site.baseurl }}/sponsorscope/" class="html-btn"><i class="fa-solid fa-play"></i> Try it live</a>
      <a href="{{ site.baseurl }}/projects/sponsorscope/" class="github-btn"><i class="fa-solid fa-book-open"></i> Case study</a>
    </div>
  </div>
</div>

<!-- Project: RenewalLens -->
<div class="project-card tex2jax_ignore" id="card-project_renewal" data-tags="revenue" data-details-id="project_renewal">
  <img src="{{ site.baseurl }}/images/renewal-lens/cover.jpg?v=2" alt="RenewalLens cover image" class="project-image">

  <div class="project-content">
    <div class="project-kicker"><i class="fa-solid fa-file-invoice-dollar"></i> 02 · REVENUE &amp; PRICING</div>
    <div class="project-title">RenewalLens: which subscription renewals missed a price increase, and which are worth fixing</div>
    <p class="project-description">
      Billing systems record transactions, but renewal decisions are made per customer and per contract. I turned 21,936 billing rows
      into a review queue: rebuilt 702 current customers and 10,107 renewal terms, compared prices per month instead of per invoice,
      and found 227 product lines renewing with no price adjustment ($1.63M ARR). Then I asked what the headline number skips: which of
      those accounts are worth an analyst's time? About 50 reviews in the right order capture nearly all the value, and reviewing all 231 loses money.
      Built on generated data, with the core logic rebuilt in SQL and matched to the Python pipeline on every count.
      It shows my work in <strong>revenue analytics, pricing operations, SQL, decision economics and pilot design</strong>.
    </p>

    <div class="metric-chart">
      <div class="metric-chart-row">
        <span class="metric-chart-label">Scenario</span>
        <div class="metric-chart-track"><div class="metric-chart-bar" style="width:100%"></div></div>
        <span class="metric-chart-value">$65.3k</span>
      </div>
      <div class="metric-chart-row">
        <span class="metric-chart-label">Allowed</span>
        <div class="metric-chart-track"><div class="metric-chart-bar" style="width:51.8%"></div></div>
        <span class="metric-chart-value">$33.9k</span>
      </div>
      <div class="metric-chart-row">
        <span class="metric-chart-label">Net</span>
        <div class="metric-chart-track"><div class="metric-chart-bar metric-chart-bar--accent" style="width:35.5%"></div></div>
        <span class="metric-chart-value">$23.2k</span>
      </div>
      <div class="metric-chart-caption">First-year value of a 4% increase: the headline, what contracts allow, what's left after churn</div>
    </div>

    <div class="card-actions">
      <button class="details-btn" onclick="toggleDetails('project_renewal')">View Details</button>
      <a class="card-lab-link" href="{{ site.baseurl }}/lab/#renewal"><i class="fa-solid fa-sliders"></i> Try it live</a>
    </div>
  </div>
</div>

<!-- Hidden Details for RenewalLens -->
<div id="project_renewal" class="project-details tex2jax_ignore">

  <div class="project-problem">
    <strong>Problem:</strong> A subscription business renews hundreds of contracts a year. Some renew at last year's price when they
    should carry the standard adjustment, and nobody notices, because billing exports are organized by transaction, not by customer.
    But a missing adjustment isn't proof of a mistake: it can be a negotiated exception, a manual deal, a recent repricing or just a fee line.
    A simple "no renewal factor" filter gives a misleading list, and the dollar headline ignores what each review costs.
  </div>

  <div class="project-summary" style="background:#faf7ff; padding:1.5rem; border-radius:8px; margin-bottom:1.5rem; border-left:4px solid #6d4195;">
    <h2 style="color:#6d4195;">📌 Project Summary</h2>

    <p><strong>Objective:</strong> Turn a transaction-level billing export into a customer-level review queue a commercial team can act on,
    with the evidence behind every account and an honest estimate of what the reviews are worth.</p>

    <p><strong>How I built it:</strong></p>
    <ul>
      <li>Audited the 46-field export: identifier uniqueness, contract links, dates, and whether the <code>Active</code> flag agrees with the snapshot-date rule</li>
      <li>Classified every line (product, self-serve plan, fee, discount, revenue share) so fees aren't treated as products</li>
      <li>Reconstructed current subscriptions and renewal chains (10,107 terms), comparing monthly recurring revenue so a switch from monthly to annual billing doesn't read as a price change</li>
      <li>Defined 9 overlapping evidence signals and 7 mutually exclusive review buckets, then an explainable 7-part priority score that leaves ARR out on purpose</li>
      <li>Kept two questions apart: which accounts to review first, and which account makes the cleanest first test case</li>
      <li>Rebuilt the core logic independently in SQL (DuckDB, recursive CTE for price history) and cross-checked it against Python</li>
      <li>Built a review-economics model (break-even churn, review order, stopping point) and designed the first-wave pilot: metrics, control group, sample size, stop rule</li>
    </ul>

    <p><strong>Key Results:</strong></p>
    <ul>
      <li>702 current customers → <strong>231</strong> need a closer look → 119 long-standing → <strong>4</strong> proposed first cases</li>
      <li>Validation on planted scenarios: <strong>702 / 702</strong> customers land in the expected bucket across 23 scenario types; 8 of 9 signals at 100% recall</li>
      <li>Ranking: pairwise AUC <strong>0.709</strong> vs 0.462 for sorting by ARR; stable under ±50% weight changes (median rank correlation 0.981 over 2,000 draws)</li>
      <li>SQL and Python agree on every count, from 859 current lines to all 7 bucket sizes</li>
      <li>Economics: a 4% increase pays only while it adds less than <strong>4.8 points</strong> of churn. The $65.3k headline is about $23.2k of expected first-year value. The best order stops at <strong>53 reviews</strong> (+$23.9k over 3 years); reviewing all 231 comes to −$22.8k</li>
    </ul>

    <p><strong>The decision that changed:</strong> my priority score was built to find accounts whose pattern is unexplained, so it leaves account size out.
    Once review time has a cost, size matters too. The score now decides <em>who gets a look</em>; a value-weighted order decides <em>who goes first</em>.</p>

    <p style="font-style:italic; color:#444;">All data is generated by a seeded script, and validation checks the pipeline against its own planted scenarios. That shows the logic is consistent, not that it predicts outcomes in a live business. The economic inputs are assumptions, which is what the pilot is designed to measure.</p>
  </div>

  <div class="photo-gallery" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">
    <a href="{{ site.baseurl }}/images/renewal-lens/brief-narrowing.jpg" target="_blank"><img src="{{ site.baseurl }}/images/renewal-lens/brief-narrowing.jpg" alt="Decision brief page: 702 customers narrow to 231 to review, then 119 long-standing accounts as the first batch" class="project-photo" loading="lazy"></a>
    <a href="{{ site.baseurl }}/images/renewal-lens/brief-signals.jpg" target="_blank"><img src="{{ site.baseurl }}/images/renewal-lens/brief-signals.jpg" alt="Decision brief page: the same missing uplift points to different situations that need different handling" class="project-photo" loading="lazy"></a>
    <a href="{{ site.baseurl }}/images/renewal-lens/brief-cases.jpg" target="_blank"><img src="{{ site.baseurl }}/images/renewal-lens/brief-cases.jpg" alt="Decision brief page: two sample accounts traced term by term" class="project-photo" loading="lazy"></a>
    <a href="{{ site.baseurl }}/images/renewal-lens/review-order.jpg" target="_blank"><img src="{{ site.baseurl }}/images/renewal-lens/review-order.jpg" alt="Chart: expected net value of the review queue by review order" class="project-photo" loading="lazy"></a>
  </div>

  <div class="button-row">
    <a href="https://github.com/ChengWu-Data/renewal-lens" class="github-btn" target="_blank">
      <i class="fa-brands fa-github"></i> GitHub
    </a>
    <a href="https://github.com/ChengWu-Data/renewal-lens/blob/main/outputs/decision_review/Pricing_Gap_Decision_Review.pdf" class="html-btn" target="_blank">
      <i class="fa-solid fa-file-pdf"></i> Decision Brief
    </a>
    <a href="{{ site.baseurl }}/lab/#renewal" class="html-btn">
      <i class="fa-solid fa-sliders"></i> Run the review economics
    </a>
  </div>

</div>

<!-- Project: Fintech Onboarding -->
<div class="project-card tex2jax_ignore" id="card-project_onboarding" data-tags="risk" data-details-id="project_onboarding">
  <img src="{{ site.baseurl }}/images/fintech-onboarding/cover.jpg?v=2" alt="Fintech Onboarding cover image" class="project-image">

  <div class="project-content">
    <div class="project-kicker"><i class="fa-solid fa-shield-halved"></i> 03 · RISK &amp; OPERATIONS</div>
    <div class="project-title">Fintech Onboarding: why identity-verification approvals fell, and what to fix first</div>
    <p class="project-description">
      A digital wallet's verification pass rate fell from 84.6% to 78.2% in six weeks while volume grew 23%. I split the 6.4-point drop
      into its causes with a shift-share decomposition and bootstrap intervals, separated the rejections that cost good customers from the
      ones that stop fraud, priced each fix with a Monte Carlo, tested the cheapest fix with an A/B test sized in advance (+13.5 pp approvals),
      and backtested alerts that would have caught each problem days earlier. Built on 141,300 synthetic verification attempts, with every
      SQL query tested against the Python result. It shows my work in <strong>root-cause analysis, risk vs growth trade-offs, experiment design,
      unit economics and monitoring</strong>.
    </p>

    <div class="metric-chart">
      <div class="metric-chart-row">
        <span class="metric-chart-label">New ID</span>
        <div class="metric-chart-track"><div class="metric-chart-bar metric-chart-bar--accent" style="width:100%"></div></div>
        <span class="metric-chart-value">−3.8</span>
      </div>
      <div class="metric-chart-row">
        <span class="metric-chart-label">Android</span>
        <div class="metric-chart-track"><div class="metric-chart-bar" style="width:27.4%"></div></div>
        <span class="metric-chart-value">−1.0</span>
      </div>
      <div class="metric-chart-row">
        <span class="metric-chart-label">Tampering</span>
        <div class="metric-chart-track"><div class="metric-chart-bar" style="width:18.4%"></div></div>
        <span class="metric-chart-value">−0.7</span>
      </div>
      <div class="metric-chart-row">
        <span class="metric-chart-label">Timeouts</span>
        <div class="metric-chart-track"><div class="metric-chart-bar" style="width:13.7%"></div></div>
        <span class="metric-chart-value">−0.5</span>
      </div>
      <div class="metric-chart-caption">Largest causes of the 6.4-point drop in pass rate, in points</div>
    </div>

    <div class="card-actions">
      <button class="details-btn" onclick="toggleDetails('project_onboarding')">View Details</button>
      <a class="card-lab-link" href="{{ site.baseurl }}/lab/#onboard"><i class="fa-solid fa-sliders"></i> Try it live</a>
    </div>
  </div>
</div>

<!-- Hidden Details for Fintech Onboarding -->
<div id="project_onboarding" class="project-details tex2jax_ignore">

  <div class="project-problem">
    <strong>Problem:</strong> When the verification pass rate drops, the easy reaction is to loosen the checks. But one pass rate mixes very
    different things: real customers the vendor can't verify, a broken app release, an outage, a slow review queue, a growing market that
    converts lower, and fraud controls doing their job. Treating them as one number leads to the wrong fix, and an alert on that one number
    fires every day without saying what broke.
  </div>

  <div class="project-summary" style="background:#faf7ff; padding:1.5rem; border-radius:8px; margin-bottom:1.5rem; border-left:4px solid #6d4195;">
    <h2 style="color:#6d4195;">📌 Project Summary</h2>

    <p><strong>Objective:</strong> Tell leadership what caused the decline, which fixes are worth funding, and how to catch the next problem sooner.</p>

    <p><strong>How I built it:</strong></p>
    <ul>
      <li>Defined the KPI (approved ÷ submitted attempts) and compared weeks 1–6 with weeks 8–13, leaving a buffer week between them</li>
      <li>Gave every failed attempt one primary failure signal, the first failing step in flow order, so no failure is counted twice</li>
      <li>Shift-share decomposition into market mix and per-signal rate effects that add up exactly to the −6.39 pp change, with a day-block bootstrap (2,000 resamples) for 95% intervals</li>
      <li>Drilled into each signal along the cut that separates causes: document type, app version × platform, device reuse × channel, hour of day, review wait</li>
      <li>Judged the risk rejections by 90-day fraud losses among approved customers: $733 per approval from the device cluster against $2.29 overall</li>
      <li>Valued each fix (net value and break-even contribution) with a Monte Carlo over the business assumptions</li>
      <li>Designed and read out an A/B test for the cheapest fix: sized in advance (450 per arm to detect +5 pp at 80% power), sample-ratio check, guardrail metrics</li>
      <li>Backtested three alert rules; rebuilt the core metrics in SQL (DuckDB) and tested them equal to Python, 25 automated tests in CI</li>
    </ul>

    <p><strong>Key Results:</strong></p>
    <ul>
      <li><strong>5.5 of the 6.4 points</strong> need a fix or a decision; the other 0.9 are a new market growing and a fraud control working (95% CI for the total: −7.7 to −5.3 pp)</li>
      <li>Largest cause: Market B's new national ID isn't supported by the vendor (19% pass vs 83%), <strong>−3.8 pp</strong> and growing every week</li>
      <li>Vendor support is worth about <strong>$1.3M a year</strong> (pays off in 100% of simulations); relaxing the tampering threshold would lose about $2.0M</li>
      <li>A/B test of a "use your passport" message: approval within 7 days <strong>8.8% → 22.3%</strong> (+13.5 pp, 95% CI +9.8 to +17.3; n = 1,375)</li>
      <li>Alerts per failure signal flag the new-ID gap 9 days after it appeared, against 20 for the overall alert; the review also surfaced 137 approvals made while sanctions screening was still pending</li>
    </ul>

    <p><strong>The decision that changed:</strong> the loudest problem internally was a one-day vendor outage, and it cost 0.5 points. The quiet one, a new
    ID card the vendor didn't support, cost 3.8 and grew every week. Hiring more reviewers, the obvious fix for the backlog, paid off in only 9% of
    simulations, so the recommendation was to triage the queue first.</p>

    <p style="font-style:italic; color:#444;">All data is synthetic: the company, markets, vendor and dates are invented. The analysis never reads the generator's settings; the tests use its planted answer key to check that each problem is found on its own.</p>
  </div>

  <div class="photo-gallery" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">
    <a href="{{ site.baseurl }}/images/fintech-onboarding/decline-bridge.jpg" target="_blank"><img src="{{ site.baseurl }}/images/fintech-onboarding/decline-bridge.jpg" alt="Chart: where the pass-rate decline came from, signal by signal" class="project-photo" loading="lazy"></a>
    <a href="{{ site.baseurl }}/images/fintech-onboarding/market-b-new-id.jpg" target="_blank"><img src="{{ site.baseurl }}/images/fintech-onboarding/market-b-new-id.jpg" alt="Chart: the new ID format's growing share of Market B and its low pass rate" class="project-photo" loading="lazy"></a>
    <a href="{{ site.baseurl }}/images/fintech-onboarding/experiment-result.jpg" target="_blank"><img src="{{ site.baseurl }}/images/fintech-onboarding/experiment-result.jpg" alt="Chart: A/B test result for the passport message" class="project-photo" loading="lazy"></a>
    <a href="{{ site.baseurl }}/images/fintech-onboarding/value-by-initiative.jpg" target="_blank"><img src="{{ site.baseurl }}/images/fintech-onboarding/value-by-initiative.jpg" alt="Chart: net value and break-even for each option" class="project-photo" loading="lazy"></a>
  </div>

  <div class="button-row">
    <a href="https://github.com/ChengWu-Data/fintech-onboarding-analytics" class="github-btn" target="_blank">
      <i class="fa-brands fa-github"></i> GitHub
    </a>
    <a href="https://github.com/ChengWu-Data/fintech-onboarding-analytics/blob/main/report/onboarding_case_study.pdf" class="html-btn" target="_blank">
      <i class="fa-solid fa-file-pdf"></i> PDF Report
    </a>
    <a href="https://github.com/ChengWu-Data/fintech-onboarding-analytics/blob/main/docs/decision_memo.md" class="html-btn" target="_blank">
      <i class="fa-solid fa-file-lines"></i> Decision Memo
    </a>
    <a href="{{ site.baseurl }}/lab/#onboard" class="html-btn">
      <i class="fa-solid fa-sliders"></i> Tune the alarm
    </a>
  </div>

</div>

<!-- Project 0: Exponential Smoothing FX Trend Strategy -->
<div class="project-card" id="card-project_fx" data-tags="quant" data-details-id="project_fx">
  <img src="{{ site.baseurl }}/images/project_fx.jpg" alt="FX Project Image" class="project-image">
  
  <div class="project-content">
    <div class="project-kicker"><i class="fa-solid fa-chart-line"></i> 04 · QUANT &amp; FINANCE</div>
    <div class="project-title">FX Trend Strategy using Exponential Smoothing</div>
    <p class="project-description">
      A fully reproducible quantitative research project analyzing USD/CAD trend persistence using dual exponential smoothing filters. 
      I built a complete forecasting and trading pipeline: signal engineering, α–β parameter tuning, long/short asymmetry testing, 
      buffer and deceleration exit experiments, backtesting, Sharpe evaluation, and trade-level accuracy modeling.  
      This project demonstrates my capabilities in <strong>quantitative analysis, data science workflow design, 
      mathematical modeling, statistical reasoning, and technical communication</strong>.
    </p>

    <div class="metric-chart">
      <div class="metric-chart-row">
        <span class="metric-chart-label">Before</span>
        <div class="metric-chart-track"><div class="metric-chart-bar" style="width:58%"></div></div>
        <span class="metric-chart-value">0.26</span>
      </div>
      <div class="metric-chart-row">
        <span class="metric-chart-label">After</span>
        <div class="metric-chart-track"><div class="metric-chart-bar metric-chart-bar--accent" style="width:100%"></div></div>
        <span class="metric-chart-value">0.45</span>
      </div>
      <div class="metric-chart-caption">Sharpe ratio, dual-ES crossover strategy</div>
    </div>

    <div class="card-actions">
      <button class="details-btn" onclick="toggleDetails('project_fx')">View Details</button>
      <a class="card-lab-link" href="{{ site.baseurl }}/lab/#fx"><i class="fa-solid fa-sliders"></i> Try it live</a>
    </div>
  </div>
</div>

<!-- Hidden Details for FX Project -->
<div id="project_fx" class="project-details">

  <!-- 🎯 Problem Section -->
  <div class="project-problem">
    <strong>Problem:</strong> Most simple FX trend-following rules look good in toy backtests but fall apart once you
    change parameters, markets, or exit rules. I wanted to design a <em>robust, parameterized</em> exponential smoothing
    system and understand exactly when a “dual-ES crossover” strategy actually adds value versus noise.
  </div>
  
  <!-- 🔥 Summary Section -->
  <div class="project-summary" style="background:#faf7ff; padding:1.5rem; border-radius:8px; margin-bottom:1.5rem; border-left:4px solid #6d4195;">
    <h2 style="color:#6d4195;">📌 Project Summary</h2>

    <p><strong>Objective:</strong> Build a trend-following FX trading system for USD/CAD using dual exponential smoothing filters (ESα, ESβ) and evaluate long/short symmetry, parameter sensitivity, and exit logic.</p>

    <p><strong>Methodology:</strong> Designed full pipeline including parameter grid search, regime-specific performance evaluation, trade-level accuracy analysis, and experiments on buffer thresholds and deceleration-based exits.</p>

    <ul>
      <li>Dual ES crossover signals with α < β</li>
      <li>Trade-level performance aggregation (not just daily returns)</li>
      <li>Long-only vs short-only optimization</li>
      <li>Buffer & deceleration exit experiments</li>
    </ul>

    <p><strong>Key Results:</strong></p>
    <ul>
      <li>Optimal parameters: <code>α = 0.20</code>, <code>β = 0.60</code></li>
      <li>Sharpe ratio improves <strong>0.26 → 0.45</strong></li>
      <li>Trade-level accuracy ≈ <strong>73%</strong></li>
      <li>Distance buffer & deceleration exit <strong>reduce performance</strong></li>
    </ul>

    <p style="font-style:italic; color:#444;">See full technical report below.</p>
  </div>

  <!-- 🔽 PDF Preview -->
  <iframe class="preview-frame" src="https://drive.google.com/file/d/1waRGZB_vFinXPfDzRqbshjq4p5y41fQI/preview"></iframe>

  <!-- 🔗 Buttons -->
  <div class="button-row">
    <a href="https://github.com/ChengWu-Data/Exponential-Smoothing-Trend-Strategy-with-Parameter-Tuning-Exit-Rules" 
       class="github-btn" target="_blank">
      <i class="fa-brands fa-github"></i> GitHub
    </a>
    <a href="https://drive.google.com/file/d/1waRGZB_vFinXPfDzRqbshjq4p5y41fQI/view?usp=sharing" 
       class="html-btn" target="_blank">
      <i class="fa-solid fa-file-pdf"></i> View Report
    </a>
    <a href="{{ site.baseurl }}/lab/#fx" class="html-btn">
      <i class="fa-solid fa-sliders"></i> Run the backtest
    </a>
  </div>

</div>

<!-- Project 5: MultiDocRAG -->
<div class="project-card" id="card-project_multidoc" data-tags="ml" data-details-id="project_multidoc">
  <img src="{{ site.baseurl }}/images/MultiDocRAG_cover.jpg" alt="MultiDocRAG Cover Image" class="project-image">
  
  <div class="project-content">
    <div class="project-kicker"><i class="fa-solid fa-robot"></i> 05 · MACHINE LEARNING</div>
    <div class="project-title">MultiDocRAG</div>
    <p class="project-description">
      A full-stack retrieval-augmented generation (RAG) system designed to perform 
      <strong>multi-document reasoning</strong> across uploaded PDFs. The system supports 
      scalable document ingestion, semantic chunking, vector search retrieval, 
      transparent evidence inspection, and automated evaluation. 
      This project demonstrates my ability to integrate <strong>LLM engineering, 
      applied machine learning, data pipeline design, evaluation methodology,
      and end-to-end product prototyping</strong>.
    </p>

    <div class="project-stats">
      <span class="stat-chip">27-Q eval benchmark</span>
      <span class="stat-chip">Live demo on HF Spaces</span>
    </div>

    <button class="details-btn" onclick="toggleDetails('project_multidoc')">View Details</button>
  </div>
</div>

<!-- Hidden Details for MultiDocRAG Project -->
<div id="project_multidoc" class="project-details">

  <!-- 🎯 Problem Section -->
  <div class="project-problem">
    <strong>Problem:</strong> Traditional RAG pipelines work well for <em>single-document</em> lookup, 
    but real-world analysis often requires <strong>synthesizing information across multiple sources</strong>. 
    MultiDocRAG addresses this challenge by building a retrieval and reasoning pipeline capable of 
    cross-document evidence comparison, grounded generation, and systematic evaluation.
  </div>

  <!-- 🔥 Summary Section -->
  <div class="project-summary" style="background:#faf7ff; padding:1.5rem; border-radius:8px; margin-bottom:1.5rem; border-left:4px solid #6d4195;">
    <h2 style="color:#6d4195;">📌 Project Summary</h2>

    <p><strong>Objective:</strong> Build an AI assistant that can perform <strong>cross-document synthesis</strong> 
    and answer questions using grounded, evidence-retrieved context from multiple PDFs.</p>

    <p><strong>System Design:</strong> Implemented an end-to-end pipeline including:</p>
    <ul>
      <li>Multi-PDF ingestion and cleaning</li>
      <li>Sliding-window chunking with semantic overlap</li>
      <li>Embedding generation via Sentence-Transformers</li>
      <li>FAISS vector search retrieval with score transparency</li>
      <li>LLM reasoning layer with contextual grounding + controlled refusals</li>
      <li>Automated evaluation framework across correctness, groundedness, and refusal safety</li>
      <li>Streamlit demo UI with prompt inspection and retrieval visibility</li>
    </ul>

    <p><strong>Applications:</strong></p>
    <ul>
      <li>Cross-document analytics for research & reporting</li>
      <li>Policy / business intelligence synthesis across multiple PDFs</li>
      <li>Technical documentation QA and comparison</li>
      <li>Automated literature review</li>
    </ul>

    <p><strong>What This Shows About My Skillset:</strong></p>
    <ul>
      <li>Ability to design end-to-end ML/LLM systems</li>
      <li>Strength in data engineering workflow (cleaning → chunking → indexing → retrieval)</li>
      <li>Evaluation methodology formulation and metric-driven iteration</li>
      <li>Full-stack prototyping (backend + model + frontend UI)</li>
      <li>Clear communication of system design and reasoning behavior</li>
    </ul>

    <p><strong>Current Progress:</strong></p>
    <ul>
      <li>Core ingestion, chunking, and vector retrieval implemented</li>
      <li>LLM reasoning module integrated with memory + grounded prompting</li>
      <li>Automated evaluation pipeline complete (27-question benchmark)</li>
      <li>Live demo deployed via HuggingFace Spaces</li>
      <li>Full report available</li>
    </ul>

    <p style="font-style:italic; color:#444;">This project is actively evolving as I benchmark, refine prompts, evaluate failure modes, and introduce reranking & improved LLM backends.</p>
  </div>

  <!-- 🔗 Buttons -->
  <div class="button-row">
    <a href="https://github.com/ChengWu-Data/MultiDocRAG" 
       class="github-btn" target="_blank">
      <i class="fa-brands fa-github"></i> GitHub
    </a>

    <a href="https://chengwu1210-multidocrag.hf.space/" 
       class="html-btn" target="_blank">
      <i class="fa-solid fa-globe"></i> Demo
    </a>

    <a href="https://drive.google.com/file/d/1cJG3CEvquydOJhJv0aWaZ4-eonIwfNJi/view?usp=sharing" 
       class="html-btn" target="_blank">
      <i class="fa-solid fa-file-code"></i> Report
    </a>
  </div>

</div>

<!-- Project: Iris Recognition System -->
<div class="project-card" id="card-project_iris" data-tags="ml" data-details-id="project_iris">
  <img src="{{ site.baseurl }}/images/iris_recognition_cover.jpg" alt="Iris Recognition System Cover Image" class="project-image">
  
  <div class="project-content">
    <div class="project-kicker"><i class="fa-solid fa-robot"></i> 06 · MACHINE LEARNING</div>
    <div class="project-title">Iris Recognition System</div>
    <p class="project-description">
      A full computer vision and pattern recognition pipeline for <strong>iris-based biometric identification</strong>, 
      implemented as a <strong>Columbia University course project</strong> based on Ma et al. (2003). 
      I built and refined an end-to-end system including iris localization, normalization, image enhancement, 
      handcrafted feature extraction, PCA + Fisher Linear Discriminant matching, and verification/identification evaluation. 
      This project demonstrates my ability in <strong>computer vision, machine learning system design, mathematical modeling, 
      experimental debugging, evaluation methodology, and technical implementation</strong>.
    </p>

    <div class="metric-chart">
      <div class="metric-chart-row">
        <span class="metric-chart-label">Original</span>
        <div class="metric-chart-track"><div class="metric-chart-bar" style="width:85%"></div></div>
        <span class="metric-chart-value">73.4%</span>
      </div>
      <div class="metric-chart-row">
        <span class="metric-chart-label">Reduced</span>
        <div class="metric-chart-track"><div class="metric-chart-bar metric-chart-bar--accent" style="width:100%"></div></div>
        <span class="metric-chart-value">86.1%</span>
      </div>
      <div class="metric-chart-caption">Cosine-distance CRR, original vs. PCA+FLD reduced space</div>
    </div>

    <button class="details-btn" onclick="toggleDetails('project_iris')">View Details</button>
  </div>
</div>

<!-- Hidden Details for Iris Recognition Project -->
<div id="project_iris" class="project-details">

  <!-- Problem Section -->
  <div class="project-problem">
    <strong>Problem:</strong> Iris recognition requires much more than just classification. Raw eye images must first be 
    localized, geometrically normalized, enhanced, converted into discriminative texture features, and then matched under 
    rotation and illumination variation. I wanted to implement a full pipeline based on a classic paper and understand 
    which design choices actually drive recognition performance.
  </div>

  <!-- Summary Section -->
  <div class="project-summary" style="background:#faf7ff; padding:1.5rem; border-radius:8px; margin-bottom:1.5rem; border-left:4px solid #6d4195;">
    <h2 style="color:#6d4195;">📌 Project Summary</h2>

    <p><strong>Objective:</strong> Reproduce and refine a complete iris recognition system based on <strong>Ma et al. (2003)</strong>, using the <strong>CASIA-IrisV1</strong> dataset under a fixed training/testing protocol.</p>

    <p><strong>System Design:</strong> Implemented an end-to-end modular pipeline including:</p>
    <ul>
      <li>Iris localization using projection minima, thresholding, contour analysis, and Hough circle detection</li>
      <li>Non-concentric rubber-sheet normalization into a fixed-size rectangular iris representation</li>
      <li>Image enhancement through background illumination correction and local histogram equalization</li>
      <li>Handcrafted texture feature extraction using two circularly symmetric spatial filters</li>
      <li>Block-wise statistical encoding (Mean + Average Absolute Deviation) into a 1536-dimensional feature vector</li>
      <li>PCA + Fisher Linear Discriminant (FLD) for dimensionality reduction</li>
      <li>Nearest-center / multi-template matching with L1, L2, and cosine distance metrics</li>
      <li>Performance evaluation through CRR and verification ROC curves</li>
    </ul>

    <p><strong>What problem I solved:</strong></p>
    <ul>
      <li>Turned raw grayscale eye images into a reproducible recognition pipeline rather than a single classifier</li>
      <li>Handled geometric variation through normalization and rotation-aware template matching</li>
      <li>Reduced sensitivity to illumination and local noise through enhancement and block-level feature design</li>
      <li>Improved performance through iterative debugging of ROI selection, matching strategy, and evaluation protocol alignment</li>
    </ul>

    <p><strong>Key Results:</strong></p>
    <ul>
      <li><strong>Original Space CRR:</strong> L1 = 73.38%, L2 = 71.99%, Cosine = 73.38%</li>
      <li><strong>Reduced Space CRR:</strong> L1 = 80.79%, L2 = 81.25%, Cosine = 86.11%</li>
      <li><strong>Verification ROC AUC:</strong> L1 = 0.9476, L2 = 0.9555, Cosine = 0.9912</li>
      <li>Reduced-space matching substantially outperformed original-space matching</li>
      <li>Cosine distance produced the strongest final identification and verification performance</li>
    </ul>

    <p><strong>What this shows about my skillset:</strong></p>
    <ul>
      <li>Ability to implement a full ML / CV pipeline from raw data to final evaluation</li>
      <li>Strong debugging and iteration skills guided by metrics rather than guesswork</li>
      <li>Experience translating research-paper methodology into working code</li>
      <li>Comfort with classical machine learning, feature engineering, and experimental analysis</li>
      <li>Ability to structure technical projects in a modular, reproducible way</li>
    </ul>

    <p style="font-style:italic; color:#444;">
      This project was completed as a Columbia University course project and reflects both technical implementation and iterative performance improvement under a fixed experimental protocol.
    </p>
  </div>

  <!-- Buttons -->
  <div class="button-row">
    <a href="https://github.com/ChengWu-Data/iris-recognition-system.git" 
       class="github-btn" target="_blank">
      <i class="fa-brands fa-github"></i> GitHub
    </a>
  </div>

</div>

<!-- Project 1: Housing Price Prediction -->
<div class="project-card" data-tags="ml" data-details-id="project1">
  <img src="{{ site.baseurl }}/images/project1.jpg" alt="Housing Project Image" class="project-image">
  
  <div class="project-content">
    <div class="project-kicker"><i class="fa-solid fa-robot"></i> 07 · MACHINE LEARNING</div>
    <div class="project-title">Housing Price Prediction: An Exploratory Analysis</div>
    <p class="project-description">
      Built a housing price prediction pipeline using exploratory data analysis, feature engineering, and regression/ML models including Ridge, LASSO, Random Forest, and Group LASSO. 
      The models achieved strong predictive accuracy while consistently identifying space, quality, and utility as the key drivers of value. 
      Beyond forecasting, the project emphasized interpretability and stakeholder communication — turning high-dimensional data into actionable insights for decisions.
    </p>

    <div class="project-stats">
      <span class="stat-chip">Ridge</span>
      <span class="stat-chip">LASSO</span>
      <span class="stat-chip">Random Forest</span>
      <span class="stat-chip">Group LASSO</span>
    </div>

    <button class="details-btn" onclick="toggleDetails('project1')">View Details</button>
  </div>
</div>

<!-- Hidden Details for Project 1 -->
<div id="project1" class="project-details">

  <!-- 🎯 Problem Section -->
  <div class="project-problem">
    <strong>Problem:</strong> House price models often chase leaderboard metrics but fail to answer a practical question:
    <em>what exactly is driving value?</em> For a buyer, developer, or bank, we need an interpretable decomposition of
    space, quality, and neighborhood effects rather than a pure black-box forecast.
  </div>

  <!-- 🔥 Summary Section -->
  <div class="project-summary" style="background:#faf7ff; padding:1.5rem; border-radius:8px; margin-bottom:1.5rem; border-left:4px solid #6d4195;">
    <h2 style="color:#6d4195;">📌 Project Summary</h2>

    <p><strong>Objective:</strong> Build an interpretable housing analytics pipeline that identifies economic drivers of value — not just produce a black-box prediction model.</p>

    <p><strong>Methodology:</strong> Starting from the full Ames dataset (80+ variables), we:</p>
    <ul>
      <li>Separated <strong>numeric vs categorical</strong> features & re-classified ordinal variables (<code>OverallQual</code>, <code>MoSold</code>)</li>
      <li>Used <strong>correlation + effect size (η²)</strong> to evaluate predictor strength</li>
      <li>Applied <strong>adjusted GVIF</strong> to control multicollinearity</li>
      <li>Built <strong>interactive visualizations</strong>: heatmaps, neighborhood maps, STL trend decomposition</li>
    </ul>

    <p><strong>Key Insights:</strong></p>
    <ul>
      <li><strong>Space & construction quality are the dominant drivers</strong> (<code>GrLivArea</code>, <code>TotalBsmtSF</code>, <code>OverallQual</code>)</li>
      <li><strong>Neighborhood effects persist even after controlling for features</strong></li>
      <li><strong>Garage & exterior finishing add second-tier but significant value</strong></li>
      <li><strong>Time-series structure aligns with macro events</strong> (e.g., subprime crisis, tax credits)</li>
    </ul>

    <p><strong>What this demonstrates:</strong></p>
    <ul>
      <li>Ability to turn raw municipal data into <strong>decision-oriented insights</strong></li>
      <li>Bridging <strong>EDA → feature engineering → modeling → communication</strong></li>
      <li>Transferable to pricing, risk modeling, and applied analytics pipelines</li>
    </ul>

    <p style="font-style:italic; color:#444;">Full interactive analysis available below.</p>
  </div>

  <!-- 🔽 Embedded HTML Preview -->
  <iframe class="preview-frame" src="https://htmlpreview.github.io/?https://github.com/ChengWu-Data/Housing-Price-Prediction-An-Exploratory-Analysis/blob/8a49d8ae0d2514d014c7d304ea081a2002fbd0f4/Housing_Price_Prediction-AnExploratoryAnalysis.html"></iframe>

  <!-- 🔗 Buttons -->
  <div class="button-row">
    <a href="https://github.com/ChengWu-Data/Housing-Price-Prediction-An-Exploratory-Analysis.git" class="github-btn" target="_blank">
      <i class="fa-brands fa-github"></i> GitHub
    </a>
    <a href="{{ site.baseurl }}/assets/Housing_Price_Prediction-AnExploratoryAnalysis.html" class="html-btn" target="_blank">
      <i class="fa-solid fa-file"></i> View Page
    </a>
  </div>

</div>

<!-- Project 2 -->
<div class="project-card" id="card-project2" data-tags="causal" data-details-id="project2">
  <img src="{{ site.baseurl }}/images/project2.jpg" alt="Project Image" class="project-image">
  <div class="project-content">
    <div class="project-kicker"><i class="fa-solid fa-scale-balanced"></i> 08 · CAUSAL INFERENCE</div>
    <div class="project-title">Socioeconomic Drivers of Crime in San Francisco</div>
    <p class="project-description">
      Built a large-scale spatial econometrics pipeline linking 900k+ SF police incident records with ACS socioeconomic panel data. 
      Applied fixed-effects logistic models, Poisson/NegBin count models, and time-series forecasting to quantify how inequality, unemployment, and mobility patterns shape crime trends. 
      The project demonstrates skills in <strong>causal inference, longitudinal modeling, data integration, and policy analytics</strong>—transferable to business forecasting & systems design.
    </p>
    <div class="project-stats">
      <span class="stat-chip">913K+ incident records</span>
      <span class="stat-chip">Tract × year panel</span>
    </div>
    <div class="card-actions">
      <button class="details-btn" onclick="toggleDetails('project2')">View Details</button>
      <a class="card-lab-link" href="{{ site.baseurl }}/lab/#crime"><i class="fa-solid fa-sliders"></i> Try it live</a>
    </div>
  </div>
</div>

<!-- Hidden Details for Project 2 -->
<div id="project2" class="project-details">

  <!-- 🎯 Problem Section -->
  <div class="project-problem">
    <strong>Problem:</strong> City agencies and planners see crime as an “economic problem”, but it’s unclear whether
    inequality, unemployment, or mobility actually explain crime patterns once we control for where people live and move.
    This project builds a tract–year panel to test whether the data supports that narrative.
  </div>

  <!-- （可选）一张展示问题的图，比如时间趋势 -->
  <!--
  <img src="{{ site.baseurl }}/images/fig_time_trend.png" 
       alt="Crime time trend" 
       style="width:100%; border-radius:6px; margin-bottom:1rem;">
  -->

  <!-- 🔥 Summary Section -->
  
<div class="project-summary" style="background:#faf7ff; padding:1.5rem; border-radius:8px; margin-bottom:1.5rem; border-left:4px solid #6d4195;">
    <h2 style="color:#6d4195;">📌 Project Summary</h2>

    <p><strong>Objective:</strong> Quantify whether crime patterns are driven by economic factors such as inequality, unemployment, transit patterns, and demographic changes.</p>

    <p><strong>Pipeline:</strong> Merged 913,732 incident-level crime records with census-tract ACS data (2017–2022) using spatial joins and longitudinal panel construction.</p>

    <ul>
      <li>Panel structure: <strong>tract × year</strong></li>
      <li>Models: Fixed-effects logistic (individual), Poisson/Negative Binomial (aggregate)</li>
      <li>Time-series forecasting using ARIMAX/SARIMAX</li>
      <li>Feature engineering for economic deltas + mobility metrics</li>
    </ul>

    <p><strong>Key Findings:</strong></p>

    <ul>
      <li>Higher transit usage (public transit, cycling) → <strong>consistent increases in crime rates</strong> across categories</li>
      <li>Income inequality + unemployment <strong>negatively associated with crime at tract level</strong> (counter-intuitive, suggests urban confounds)</li>
      <li>Bachelor’s degree rate <strong>reduces violent/public order crime but increases property crime</strong></li>
      <li>COVID years: fewer public order crimes, more property crimes</li>
    </ul>

    <p><strong>Methodological Insights (Transferable):</strong></p>
    <ul>
      <li>Importance of panel vs individual-level inference: aggregate models outperform individual classifiers</li>
      <li>Negative Binomial superior under over-dispersion → similar logic applies to ops forecasting</li>
      <li>Mobility + density better predictors than pure economic indicators</li>
    </ul>

    <p style="font-style:italic; color:#444;">Full methodology and regression tables available in report below.</p>
  </div>

  <!-- 🔽 PDF PREVIEW -->
  <iframe class="preview-frame" src="https://drive.google.com/file/d/1VjV4sNFC9NrD7N8A9QoP_Ss2yWV_5WkI/preview"></iframe>

  <!-- 🔗 BUTTONS -->
  <div class="button-row">
    <a href="https://github.com/ChengWu-Data/sf-crime-socioeconomic-analysis" 
       class="github-btn" target="_blank">
      <i class="fa-brands fa-github"></i> GitHub
    </a>
    <a href="https://drive.google.com/file/d/1VjV4sNFC9NrD7N8A9QoP_Ss2yWV_5WkI/view?usp=sharing" 
       class="html-btn" target="_blank">
      <i class="fa-solid fa-file-pdf"></i> View Report
    </a>
    <a href="{{ site.baseurl }}/lab/#crime" class="html-btn">
      <i class="fa-solid fa-sliders"></i> Explore the coefficients
    </a>
  </div>

</div>

<!-- Project 3: Ikebana Portfolio Site -->
<div class="project-card" data-tags="other" data-details-id="project3">
  <img src="{{ site.baseurl }}/images/project3.jpg" alt="Ikebana Site Image" class="project-image">
  <div class="project-content">
    <div class="project-kicker"><i class="fa-solid fa-palette"></i> 09 · WEB &amp; DESIGN</div>
    <div class="project-title">Ikebana Portfolio — Immersive Front-End Microsite</div>
    <p class="project-description">
      A handcrafted, single-page microsite that turns my Ikebana course portfolio into an immersive digital experience. 
      Built from scratch (no frameworks) with responsive layout, CSS animations, JavaScript-driven interactions, and background audio integration, 
      this project reflects my attention to detail in <strong>UX, visual hierarchy, and front-end systems thinking</strong> rather than just static pages.
    </p>
    <div class="project-stats">
      <span class="stat-chip">No framework</span>
      <span class="stat-chip">Vanilla JS/CSS</span>
    </div>
    <button class="details-btn" onclick="toggleDetails('project3')">View Details</button>
  </div>
</div>

<!-- Hidden Details for Project 3 -->
<div id="project3" class="project-details">

  <!-- 🎯 Problem Section -->
  <div class="project-problem">
    <strong>Problem:</strong> Most “portfolio sites” for creative work are either static grids of images or generic templates.
    I wanted to see if I could turn an Ikebana course portfolio into a small, product-like web experience with deliberate
    motion, sound, and layout — without relying on heavy frameworks.
  </div>

  <!-- 🔥 Summary Section -->
  <div class="project-summary" style="background:#faf7ff; padding:1.5rem; border-radius:8px; margin-bottom:1.5rem; border-left:4px solid #6d4195;">
    <h2 style="color:#6d4195;">📌 Project Summary</h2>

    <p><strong>Objective:</strong> Design and implement a small, self-contained web experience that presents Ikebana work 
    in a way that feels more like a product than a static gallery — with smooth transitions, responsive layout, and ambient audio.</p>

    <p><strong>What I built:</strong></p>
    <ul>
      <li>A fully responsive single-page site that adapts to different screen sizes and dark/light environments</li>
      <li>Custom <strong>CSS animation system</strong> (entrance transitions, hover states, text reveals) without external libraries</li>
      <li>JavaScript controllers for <strong>navigation, scroll-based effects, and HTML5 audio playback</strong></li>
      <li>A layout that balances photography, text, and whitespace so the site reads like a curated story rather than a code demo</li>
    </ul>

    <p><strong>Why it matters for my broader work:</strong></p>
    <ul>
      <li>Shows I can go from <strong>concept → UX structure → visual design → implementation</strong> on my own</li>
      <li>Reinforces skills that are directly reusable for <strong>analytics dashboards, internal tools, and stakeholder-facing UIs</strong></li>
      <li>Demonstrates that I care about the last mile of data/insights — <strong>how people actually experience what we build</strong></li>
    </ul>

    <p style="font-style:italic; color:#444;">Below are selected screenshots from the live site.</p>
  </div>

  <!-- 📸 Photo Gallery -->
  <div class="photo-gallery">
    <img src="{{ site.baseurl }}/images/followerJP_1.jpg" alt="FollowerJP Screenshot 1" class="project-photo">
    <img src="{{ site.baseurl }}/images/followerJP_2.jpg" alt="FollowerJP Screenshot 2" class="project-photo">
    <img src="{{ site.baseurl }}/images/followerJP_3.jpg" alt="FollowerJP Screenshot 3" class="project-photo">
    <img src="{{ site.baseurl }}/images/followerJP_4.jpg" alt="FollowerJP Screenshot 4" class="project-photo">
  </div>

  <!-- 🔗 Button Row -->
  <div class="button-row">
    <a href="https://chengwu-data.github.io/followerJP/" class="html-btn" target="_blank">
      <i class="fa-solid fa-globe"></i> Visit Website
    </a>
    <a href="https://github.com/ChengWu-Data/followerJP" class="github-btn" target="_blank">
      <i class="fa-brands fa-github"></i> GitHub
    </a>
  </div>
</div>

<div class="cw-empty-state">
  <i class="fa-solid fa-magnifying-glass" style="font-size:1.3rem; display:block; margin-bottom:.6rem;"></i>
  No projects match your search — try a different keyword or filter.
</div>

</div>

<script>
function toggleDetails(id) {
  var details = document.getElementById(id);
  if (details.style.display === "none" || details.style.display === "") {
    details.style.display = "block";
    // Add a transition effect for the expanded section
    details.style.opacity = 0;
    setTimeout(() => {
      details.style.opacity = 1;
      details.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  } else {
    details.style.opacity = 0;
    setTimeout(() => {
      details.style.display = "none";
    }, 200);
  }
}
</script>
<script src="{{ site.baseurl }}/assets/js/project-filters.js"></script>
