---
layout: default
permalink: /zh/projects/
title: "研究项目"
excerpt: "我的研究与专业项目合集。"
author_profile: true
lang: "zh"
---

<div class="cw-hero">
  <span class="cw-eyebrow">研究项目</span>
  <h1>把复杂数据<em>变成清楚的决策</em></h1>
  <p class="cw-sub">量化研究与应用机器学习项目，横跨市场、金融与社会影响领域——和我在分析师工作中关注的方向一致，这里是它们完整、可复现的项目版本。</p>
  <div class="cw-stats">
    <div class="cw-stat"><b>9</b><span>项目</span></div>
    <div class="cw-stat"><b>7</b><span>领域</span></div>
    <div class="cw-stat"><b>8</b><span>GITHUB 仓库</span></div>
  </div>
</div>

<div class="cw-project-section">

<div class="cw-toolbar" data-role="project-filter">
  <div class="cw-search-wrap">
    <i class="fa-solid fa-magnifying-glass"></i>
    <input class="cw-search" type="text" placeholder="搜索项目 / 技术栈…">
  </div>
  <div class="cw-chips">
    <button type="button" class="cw-chip is-active" data-tag="all">全部</button>
    <button type="button" class="cw-chip" data-tag="product">产品 / 工具</button>
    <button type="button" class="cw-chip" data-tag="revenue">营收 / 定价</button>
    <button type="button" class="cw-chip" data-tag="risk">风控 / 运营</button>
    <button type="button" class="cw-chip" data-tag="quant">量化 / 金融</button>
    <button type="button" class="cw-chip" data-tag="ml">机器学习</button>
    <button type="button" class="cw-chip" data-tag="causal">因果推断</button>
    <button type="button" class="cw-chip" data-tag="other">前端 / 设计</button>
  </div>
</div>

<div class="cw-result-count" data-template="显示 {n} / 共 {total} 个项目" aria-live="polite"></div>

<!-- Project: SponsorScope -->
<div class="project-card project-card--featured" id="card-project_sponsorscope" data-tags="product" style="display:block">
  <img src="{{ site.baseurl }}/images/sponsorscope/cover-art.jpg" style="width:100%;height:auto;aspect-ratio:1672/941;margin-bottom:1.25rem;display:block" alt="插画：一只澳牧坐在桌前用 SponsorScope 检查岗位，屏幕上判定为跳过，并高亮了不提供签证担保的原句" class="project-image">

  <div class="project-content">
    <div class="project-kicker"><i class="fa-solid fa-magnifying-glass"></i> ★ 精选 · 01 · 产品 / 工具</div>
    <div class="project-title">SponsorScope：岗位签证担保体检工具</div>
    <p class="project-description">
      我自己每天在用的免费工具。粘贴一份岗位描述，或一次扫描几十家公司的招聘页，它会找出排除需要签证担保者的原句，
      按你的经验年限和薪资底线判断，并高亮每个判定依据的原文，同时显示这家公司过去三年的 H-1B 申请记录（来自美国劳工部 160 万条数据）。前期研究了 36 篇求职者帖子，并在 77 家从未见过的公司、324 条人工标注的句子上做了盲测。
      体现了我在<strong>用户研究、产品取舍、评估设计和把工具真正做出来上线</strong>上的能力。
    </p>
    <div class="button-row">
      <a href="{{ site.baseurl }}/sponsorscope/" class="html-btn"><i class="fa-solid fa-play"></i> 在线试用</a>
      <a href="{{ site.baseurl }}/projects/sponsorscope/" class="github-btn"><i class="fa-solid fa-book-open"></i> 案例详情（英文）</a>
    </div>
  </div>
</div>

<!-- Project: RenewalLens -->
<div class="project-card tex2jax_ignore" id="card-project_renewal" data-tags="revenue" data-details-id="project_renewal">
  <img src="{{ site.baseurl }}/images/renewal-lens/cover.jpg?v=2" alt="RenewalLens 封面图" class="project-image">

  <div class="project-content">
    <div class="project-kicker"><i class="fa-solid fa-file-invoice-dollar"></i> 02 · 营收 / 定价</div>
    <div class="project-title">RenewalLens：哪些订阅续约漏了涨价，哪些值得去补</div>
    <p class="project-description">
      账单系统记的是一笔笔交易，续约决策却是按客户、按合同来做的。我把 21,936 行账单数据整理成一个审核队列：
      还原出 702 个在约客户和 10,107 个续约周期，按月度收入而不是单张发票比价格，找到 227 条续约时没有调价的产品线（ARR 163 万美元）。
      接着我去回答那个总数没回答的问题：这里面哪些账户值得分析师花时间？答案是按对的顺序审大约 50 个，就能拿到几乎全部价值；231 个全审反而亏钱。
      数据全部由脚本生成，核心逻辑另用 SQL 重写一遍，和 Python 流程逐项对上。
      这个项目体现我在<strong>营收分析、定价运营、SQL、决策经济学和试点设计</strong>上的能力。
    </p>

    <div class="metric-chart">
      <div class="metric-chart-row">
        <span class="metric-chart-label">理论值</span>
        <div class="metric-chart-track"><div class="metric-chart-bar" style="width:100%"></div></div>
        <span class="metric-chart-value">$65.3k</span>
      </div>
      <div class="metric-chart-row">
        <span class="metric-chart-label">合同允许</span>
        <div class="metric-chart-track"><div class="metric-chart-bar" style="width:51.8%"></div></div>
        <span class="metric-chart-value">$33.9k</span>
      </div>
      <div class="metric-chart-row">
        <span class="metric-chart-label">净值</span>
        <div class="metric-chart-track"><div class="metric-chart-bar metric-chart-bar--accent" style="width:35.5%"></div></div>
        <span class="metric-chart-value">$23.2k</span>
      </div>
      <div class="metric-chart-caption">4% 涨价第一年的价值：理论总数、合同允许的部分、扣掉流失后剩下的</div>
    </div>

    <div class="card-actions">
      <button class="details-btn" onclick="toggleDetails('project_renewal')">查看详情</button>
      <a class="card-lab-link" href="{{ site.baseurl }}/zh/lab/#renewal"><i class="fa-solid fa-sliders"></i> 在线试试</a>
    </div>
  </div>
</div>

<!-- Hidden Details for RenewalLens -->
<div id="project_renewal" class="project-details tex2jax_ignore">

  <div class="project-problem">
    <strong>问题：</strong>一家订阅制公司每年要续几百份合同。有些续约本该按标准幅度调价，却按去年的价格续了，而且没人发现，因为账单导出是按交易组织的，不是按客户。
    但没调价不等于出错：它可能是谈好的例外、手动定的价、刚调过价，或者只是一行手续费。
    直接筛“没有续约系数”的行会得到一份误导人的名单，而美元总数也没算每次审核的成本。
  </div>

  <div class="project-summary" style="background:#faf7ff; padding:1.5rem; border-radius:8px; margin-bottom:1.5rem; border-left:4px solid #6d4195;">
    <h2 style="color:#6d4195;">📌 项目概览</h2>

    <p><strong>目标：</strong>把交易级的账单导出变成一份客户级的审核队列，让商务团队可以直接用：每个账户都附上证据，并且诚实地估算审核到底值多少钱。</p>

    <p><strong>怎么做的：</strong></p>
    <ul>
      <li>审计 46 个字段：ID 唯一性、合同关联、日期，以及 <code>Active</code> 标记和快照日期规则是否一致</li>
      <li>给每一行分类（产品、自助套餐、手续费、折扣、收入分成），不把手续费当成产品</li>
      <li>还原在约订阅和续约链（10,107 个周期），按月度经常性收入比价，避免把月付改年付误读成调价</li>
      <li>定义 9 个可重叠的证据信号和 7 个互斥的审核分组，再做一个可解释的 7 项优先级分数，刻意不放 ARR</li>
      <li>把两个问题分开：先审哪些账户，以及哪个账户最适合当第一个试点案例</li>
      <li>用 SQL（DuckDB，价格历史用递归 CTE）独立重写核心逻辑，和 Python 交叉核对</li>
      <li>搭了审核经济模型（盈亏平衡流失率、审核顺序、停止点），并设计第一轮试点：指标、对照组、样本量、停止规则</li>
    </ul>

    <p><strong>主要结果：</strong></p>
    <ul>
      <li>702 个在约客户 → <strong>231</strong> 个需要细看 → 119 个老客户 → <strong>4</strong> 个建议的首批案例</li>
      <li>在预埋场景上验证：<strong>702 / 702</strong> 个客户落入预期分组，覆盖 23 类场景；9 个信号里 8 个召回率 100%</li>
      <li>排序：成对 AUC <strong>0.709</strong>，只按 ARR 排是 0.462；权重上下浮动 50% 抽 2,000 次，排名相关系数中位数 0.981</li>
      <li>SQL 和 Python 的每个数都对得上，从 859 条在约产品线到 7 个分组的人数</li>
      <li>经济账：4% 的涨价只有在额外流失低于 <strong>4.8 个百分点</strong>时才划算；$65.3k 的理论值，第一年预期大约只有 $23.2k；最好的顺序在第 <strong>53</strong> 个停（3 年净赚 $23.9k），231 个全审是 −$22.8k</li>
    </ul>

    <p><strong>改变了的决定：</strong>我的优先级分数是用来找“模式说不通”的账户的，所以刻意不看账户大小。可一旦审核时间要花钱，大小就很重要。
    最后分数决定<em>谁需要被看</em>，按价值加权的顺序决定<em>谁先被看</em>。</p>

    <p style="font-style:italic; color:#444;">所有数据都由带固定种子的脚本生成，验证是拿流程去对它自己预埋的场景，所以证明的是逻辑前后一致，而不是能预测真实业务的结果。经济参数都是假设，试点要测的正是这些。</p>
  </div>

  <div class="photo-gallery" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">
    <a href="{{ site.baseurl }}/images/renewal-lens/brief-narrowing.jpg" target="_blank"><img src="{{ site.baseurl }}/images/renewal-lens/brief-narrowing.jpg" alt="决策简报：702 个客户缩到 231 个待审，再到首批 119 个老客户" class="project-photo" loading="lazy"></a>
    <a href="{{ site.baseurl }}/images/renewal-lens/brief-signals.jpg" target="_blank"><img src="{{ site.baseurl }}/images/renewal-lens/brief-signals.jpg" alt="决策简报：同样是没调价，背后是需要不同处理的不同情况" class="project-photo" loading="lazy"></a>
    <a href="{{ site.baseurl }}/images/renewal-lens/brief-cases.jpg" target="_blank"><img src="{{ site.baseurl }}/images/renewal-lens/brief-cases.jpg" alt="决策简报：逐个续约周期追溯的两个样例账户" class="project-photo" loading="lazy"></a>
    <a href="{{ site.baseurl }}/images/renewal-lens/review-order.jpg" target="_blank"><img src="{{ site.baseurl }}/images/renewal-lens/review-order.jpg" alt="图：不同审核顺序下审核队列的预期净值" class="project-photo" loading="lazy"></a>
  </div>

  <div class="button-row">
    <a href="https://github.com/ChengWu-Data/renewal-lens" class="github-btn" target="_blank">
      <i class="fa-brands fa-github"></i> GitHub
    </a>
    <a href="https://github.com/ChengWu-Data/renewal-lens/blob/main/outputs/decision_review/Pricing_Gap_Decision_Review.pdf" class="html-btn" target="_blank">
      <i class="fa-solid fa-file-pdf"></i> 决策简报（英文）
    </a>
    <a href="{{ site.baseurl }}/zh/lab/#renewal" class="html-btn">
      <i class="fa-solid fa-sliders"></i> 动手算审核经济账
    </a>
  </div>

</div>

<!-- Project: Fintech Onboarding -->
<div class="project-card tex2jax_ignore" id="card-project_onboarding" data-tags="risk" data-details-id="project_onboarding">
  <img src="{{ site.baseurl }}/images/fintech-onboarding/cover.jpg?v=2" alt="Fintech Onboarding 封面图" class="project-image">

  <div class="project-content">
    <div class="project-kicker"><i class="fa-solid fa-shield-halved"></i> 03 · 风控 / 运营</div>
    <div class="project-title">Fintech Onboarding：开户身份验证通过率为什么下降，先修什么</div>
    <p class="project-description">
      一个电子钱包的身份验证通过率六周内从 84.6% 掉到 78.2%，同期申请量涨了 23%。我用 shift-share 分解加 bootstrap 区间把这 6.4 个点拆到各个原因上，
      分清哪些拒绝是在丢好客户、哪些是在拦欺诈；用 Monte Carlo 给每个修复方案算账；对最便宜的方案做了事先定好样本量的 A/B 测试（通过率 +13.5 个点）；
      还回测了能提前好几天发现问题的报警规则。数据是 141,300 次合成的验证记录，每条 SQL 都有测试保证和 Python 结果一致。
      这个项目体现我在<strong>根因分析、风控与增长的取舍、实验设计、单位经济和监控</strong>上的能力。
    </p>

    <div class="metric-chart">
      <div class="metric-chart-row">
        <span class="metric-chart-label">新证件</span>
        <div class="metric-chart-track"><div class="metric-chart-bar metric-chart-bar--accent" style="width:100%"></div></div>
        <span class="metric-chart-value">−3.8</span>
      </div>
      <div class="metric-chart-row">
        <span class="metric-chart-label">安卓版本</span>
        <div class="metric-chart-track"><div class="metric-chart-bar" style="width:27.4%"></div></div>
        <span class="metric-chart-value">−1.0</span>
      </div>
      <div class="metric-chart-row">
        <span class="metric-chart-label">证件篡改</span>
        <div class="metric-chart-track"><div class="metric-chart-bar" style="width:18.4%"></div></div>
        <span class="metric-chart-value">−0.7</span>
      </div>
      <div class="metric-chart-row">
        <span class="metric-chart-label">供应商超时</span>
        <div class="metric-chart-track"><div class="metric-chart-bar" style="width:13.7%"></div></div>
        <span class="metric-chart-value">−0.5</span>
      </div>
      <div class="metric-chart-caption">通过率下降 6.4 个点里最大的几个原因（单位：百分点）</div>
    </div>

    <div class="card-actions">
      <button class="details-btn" onclick="toggleDetails('project_onboarding')">查看详情</button>
      <a class="card-lab-link" href="{{ site.baseurl }}/zh/lab/#onboard"><i class="fa-solid fa-sliders"></i> 在线试试</a>
    </div>
  </div>
</div>

<!-- Hidden Details for Fintech Onboarding -->
<div id="project_onboarding" class="project-details tex2jax_ignore">

  <div class="project-problem">
    <strong>问题：</strong>验证通过率一掉，最容易的反应是把审核放松。但一个通过率里混着完全不同的事：供应商认不出的真实客户、一次坏掉的 App 发版、一次系统故障、
    排太久的人工审核队列、一个转化本来就低但在快速增长的新市场，还有正在正常拦截欺诈的风控规则。把它们当成一个数来处理，会修错地方；
    盯着这一个数的报警会天天响，却说不出到底哪里坏了。
  </div>

  <div class="project-summary" style="background:#faf7ff; padding:1.5rem; border-radius:8px; margin-bottom:1.5rem; border-left:4px solid #6d4195;">
    <h2 style="color:#6d4195;">📌 项目概览</h2>

    <p><strong>目标：</strong>告诉管理层下降是什么造成的、哪些修复值得投入，以及下次怎么更早发现问题。</p>

    <p><strong>怎么做的：</strong></p>
    <ul>
      <li>定义 KPI（通过数 ÷ 提交证件的验证次数），对比第 1–6 周和第 8–13 周，中间留一周缓冲</li>
      <li>给每次失败只分配一个主要失败信号，即流程里第一个没通过的步骤，避免重复计算</li>
      <li>做 shift-share 分解，拆成市场结构效应和各信号的比率效应，加总正好等于 −6.39 个点；用按天分块的 bootstrap（2,000 次重抽样）给出 95% 区间</li>
      <li>对每个信号按最能区分原因的维度下钻：证件类型、App 版本 × 平台、设备复用 × 渠道、小时、审核等待时长</li>
      <li>用已通过客户 90 天内的欺诈损失判断风控拒绝对不对：设备团伙里每通过一人损失 $733，整体只有 $2.29</li>
      <li>为每个修复方案算净值和盈亏平衡贡献，并对业务假设做 Monte Carlo</li>
      <li>为最便宜的方案设计并解读 A/B 测试：事先定样本量（每组 450 人，80% power 检测 +5 个点）、样本比例检查、护栏指标</li>
      <li>回测三种报警规则；用 SQL（DuckDB）重写核心指标并测试与 Python 一致，CI 里共 25 个自动化测试</li>
    </ul>

    <p><strong>主要结果：</strong></p>
    <ul>
      <li>6.4 个点里有 <strong>5.5 个</strong>需要修复或决策；另外 0.9 个是新市场增长和风控正常工作（总下降的 95% 区间：−7.7 到 −5.3 个点）</li>
      <li>最大原因：B 市场的新版身份证不被供应商支持（通过率 19%，旧证 83%），<strong>−3.8 个点</strong>，而且每周都在扩大</li>
      <li>让供应商支持新证件一年净值约 <strong>130 万美元</strong>（模拟中 100% 回本）；放松篡改检测阈值一年会亏约 200 万美元</li>
      <li>“改用护照”提示的 A/B 测试：7 天内通过率 <strong>8.8% → 22.3%</strong>（+13.5 个点，95% 区间 +9.8 到 +17.3；n = 1,375）</li>
      <li>按失败信号报警在新证件问题出现后第 9 天就抓到，整体报警要 20 天；分析中还发现 137 人在制裁名单筛查仍未完成时被自动通过</li>
    </ul>

    <p><strong>改变了的决定：</strong>内部讨论最多的是一次一天的供应商故障，它只占 0.5 个点。安静的那个问题，供应商不支持的新证件，占了 3.8 个点，而且每周都在变大。
    审核积压最显而易见的解法是加人，但模拟中只有 9% 的情况能回本，所以建议先给审核队列分流排序。</p>

    <p style="font-style:italic; color:#444;">所有数据都是合成的，公司、市场、供应商和日期都是虚构的。分析代码从不读取生成器的设定；测试用它预埋的答案来检查每个问题是否能被独立找出来。</p>
  </div>

  <div class="photo-gallery" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">
    <a href="{{ site.baseurl }}/images/fintech-onboarding/decline-bridge.jpg" target="_blank"><img src="{{ site.baseurl }}/images/fintech-onboarding/decline-bridge.jpg" alt="图：通过率下降按信号拆分" class="project-photo" loading="lazy"></a>
    <a href="{{ site.baseurl }}/images/fintech-onboarding/market-b-new-id.jpg" target="_blank"><img src="{{ site.baseurl }}/images/fintech-onboarding/market-b-new-id.jpg" alt="图：新版证件在 B 市场的占比和它的低通过率" class="project-photo" loading="lazy"></a>
    <a href="{{ site.baseurl }}/images/fintech-onboarding/experiment-result.jpg" target="_blank"><img src="{{ site.baseurl }}/images/fintech-onboarding/experiment-result.jpg" alt="图：护照提示 A/B 测试结果" class="project-photo" loading="lazy"></a>
    <a href="{{ site.baseurl }}/images/fintech-onboarding/value-by-initiative.jpg" target="_blank"><img src="{{ site.baseurl }}/images/fintech-onboarding/value-by-initiative.jpg" alt="图：各方案的净值和盈亏平衡点" class="project-photo" loading="lazy"></a>
  </div>

  <div class="button-row">
    <a href="https://github.com/ChengWu-Data/fintech-onboarding-analytics" class="github-btn" target="_blank">
      <i class="fa-brands fa-github"></i> GitHub
    </a>
    <a href="https://github.com/ChengWu-Data/fintech-onboarding-analytics/blob/main/report/onboarding_case_study.pdf" class="html-btn" target="_blank">
      <i class="fa-solid fa-file-pdf"></i> PDF 报告（英文）
    </a>
    <a href="https://github.com/ChengWu-Data/fintech-onboarding-analytics/blob/main/docs/decision_memo.md" class="html-btn" target="_blank">
      <i class="fa-solid fa-file-lines"></i> 决策备忘录（英文）
    </a>
    <a href="{{ site.baseurl }}/zh/lab/#onboard" class="html-btn">
      <i class="fa-solid fa-sliders"></i> 动手调报警线
    </a>
  </div>

</div>

<!-- Project 0: Exponential Smoothing FX Trend Strategy -->
<div class="project-card" id="card-project_fx" data-tags="quant" data-details-id="project_fx">
  <img src="{{ site.baseurl }}/images/project_fx.jpg" alt="FX Project Image" class="project-image">
  
  <div class="project-content">
    <div class="project-kicker"><i class="fa-solid fa-chart-line"></i> 04 · 量化 / 金融</div>
    <div class="project-title">基于指数平滑的外汇趋势交易策略（USD/CAD）</div>
    <p class="project-description">
      一个<strong>完全可复现的量化研究项目</strong>，围绕 USD/CAD 汇率趋势持续性，构建基于双指数平滑（Dual ES）的完整预测与交易流水线：
      信号工程、α–β 参数调优、多空非对称性检验、缓冲区与减速退出实验、回测评估、夏普比率测算以及逐笔交易级准确率分析。
      <br><br>
      项目系统呈现了我在 <strong>量化分析、数据科学工作流设计、数学建模、统计推断与技术沟通</strong> 方面的能力。
    </p>

    <div class="metric-chart">
      <div class="metric-chart-row">
        <span class="metric-chart-label">优化前</span>
        <div class="metric-chart-track"><div class="metric-chart-bar" style="width:58%"></div></div>
        <span class="metric-chart-value">0.26</span>
      </div>
      <div class="metric-chart-row">
        <span class="metric-chart-label">优化后</span>
        <div class="metric-chart-track"><div class="metric-chart-bar metric-chart-bar--accent" style="width:100%"></div></div>
        <span class="metric-chart-value">0.45</span>
      </div>
      <div class="metric-chart-caption">夏普比率，双 ES 交叉策略</div>
    </div>

    <div class="card-actions">
      <button class="details-btn" onclick="toggleDetails('project_fx')">查看详情</button>
      <a class="card-lab-link" href="{{ site.baseurl }}/zh/lab/#fx"><i class="fa-solid fa-sliders"></i> 在线试试</a>
    </div>
  </div>
</div>

<!-- Hidden Details for FX Project -->
<div id="project_fx" class="project-details">

  <!-- 🎯 Problem Section -->
  <div class="project-problem">
    <strong>研究问题：</strong> 许多简单的外汇趋势跟随规则在“玩具级回测”中表现亮眼，但当我们改变参数、市场或退出规则时往往迅速失效。
    本项目希望设计一个 <em>参数化且稳健</em> 的双指数平滑系统，并弄清楚：在什么条件下，“双 ES 交叉”是真正有用的信号，而不是噪声。
  </div>
  
  <!-- 🔥 Summary Section -->
  <div class="project-summary" style="background:#faf7ff; padding:1.5rem; border-radius:8px; margin-bottom:1.5rem; border-left:4px solid #6d4195;">
    <h2 style="color:#6d4195;">📌 项目总结</h2>

    <p><strong>目标：</strong> 为 USD/CAD 构建一个基于双指数平滑（ESα, ESβ）的趋势跟随交易系统，并评估多空对称性、参数敏感性及退出逻辑。</p>

    <p><strong>方法与流水线：</strong></p>
    <ul>
      <li>基于 α &lt; β 的双 ES 交叉趋势信号</li>
      <li>对 α、β 进行网格搜索与稳健性分析</li>
      <li>分别评估多头 / 空头策略的最优参数与表现差异</li>
      <li>设计并测试“价格距离缓冲区”“动量减速退出”等退出机制</li>
      <li>以逐笔交易为单位汇总收益、胜率与回撤，而不仅是日度收益</li>
    </ul>

    <p><strong>关键结果：</strong></p>
    <ul>
      <li>最优参数：<code>α = 0.20</code>，<code>β = 0.60</code></li>
      <li>策略夏普比率从 <strong>0.26 提升至 0.45</strong></li>
      <li>逐笔交易胜率约 <strong>73%</strong></li>
      <li>引入距离缓冲与减速退出后，整体收益和风险调整表现 <strong>反而下降</strong></li>
    </ul>

    <p><strong>展现能力：</strong></p>
    <ul>
      <li>以研究思维搭建完整量化策略生命周期（信号 → 参数 → 回测 → 诊断）</li>
      <li>不只看“好看曲线”，而是关注稳健性、解释性和可推广性</li>
      <li>能将技术细节整理成面向 PM / 风控 / 同行研究者的清晰报告</li>
    </ul>

    <p style="font-style:italic; color:#444;">完整技术报告见下方嵌入文档。</p>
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
      <i class="fa-solid fa-file-pdf"></i> 查看报告
    </a>
  </div>

</div>

<!-- Project: Iris Recognition System -->
<div class="project-card" id="card-project_iris" data-tags="ml" data-details-id="project_iris">
  <img src="{{ site.baseurl }}/images/iris_recognition_cover.jpg" alt="虹膜识别系统项目封面图" class="project-image">
  
  <div class="project-content">
    <div class="project-kicker"><i class="fa-solid fa-robot"></i> 05 · 机器学习</div>
    <div class="project-title">端到端虹膜识别系统</div>
    <p class="project-description">
      一个基于经典论文方法实现的<strong>完整计算机视觉与模式识别项目</strong>，作为<strong>哥伦比亚大学课程项目</strong>完成。
      项目围绕虹膜生物识别任务，搭建了从原始眼部图像到最终识别结果的完整流水线，包括虹膜定位、归一化、图像增强、手工特征提取、PCA + Fisher 线性判别匹配，以及识别与验证评估。
      <br><br>
      项目系统展现了我在 <strong>计算机视觉、机器学习系统设计、数学建模、实验调试、指标评估与技术实现</strong> 方面的能力。
    </p>

    <div class="metric-chart">
      <div class="metric-chart-row">
        <span class="metric-chart-label">原始空间</span>
        <div class="metric-chart-track"><div class="metric-chart-bar" style="width:85%"></div></div>
        <span class="metric-chart-value">73.4%</span>
      </div>
      <div class="metric-chart-row">
        <span class="metric-chart-label">降维后</span>
        <div class="metric-chart-track"><div class="metric-chart-bar metric-chart-bar--accent" style="width:100%"></div></div>
        <span class="metric-chart-value">86.1%</span>
      </div>
      <div class="metric-chart-caption">Cosine 距离 CRR，原始空间 vs. PCA+FLD 降维空间</div>
    </div>

    <button class="details-btn" onclick="toggleDetails('project_iris')">查看详情</button>
  </div>
</div>

<!-- Hidden Details for Iris Recognition Project -->
<div id="project_iris" class="project-details">

  <!-- 🎯 Problem Section -->
  <div class="project-problem">
    <strong>研究问题：</strong> 虹膜识别并不是“把图片丢进分类器”这么简单。原始眼部图像首先需要完成边界定位、几何归一化、亮度校正与局部增强，再提取稳定的纹理特征，并在存在旋转、噪声和成像差异的情况下完成匹配。
    本项目希望基于经典论文方法，真正实现一个 <em>从原始图像到最终评估指标</em> 的完整识别系统，并弄清楚：哪些设计选择真正影响最终识别性能。
  </div>
  
  <!-- 🔥 Summary Section -->
  <div class="project-summary" style="background:#faf7ff; padding:1.5rem; border-radius:8px; margin-bottom:1.5rem; border-left:4px solid #6d4195;">
    <h2 style="color:#6d4195;">📌 项目总结</h2>

    <p><strong>目标：</strong> 基于 Ma et al. (2003) 的经典方法，在 CASIA-IrisV1 数据集上实现一个完整的虹膜识别系统，并在固定训练/测试协议下完成识别与验证评估。</p>

    <p><strong>方法与流水线：</strong></p>
    <ul>
      <li>使用投影极小值、阈值分割、轮廓分析与 Hough Circle 进行虹膜与瞳孔定位</li>
      <li>基于非同心 rubber-sheet 模型，将虹膜区域归一化为固定大小的矩形表示</li>
      <li>通过背景光照校正与局部直方图均衡化提升纹理可见性</li>
      <li>使用两个 circularly symmetric spatial filters 提取虹膜纹理响应</li>
      <li>基于 8×8 block 的 Mean + Average Absolute Deviation 构建 1536 维特征向量</li>
      <li>结合 PCA + Fisher Linear Discriminant (FLD) 进行降维</li>
      <li>采用多模板最近中心匹配，并比较 L1、L2、Cosine 三种距离度量</li>
      <li>通过 CRR 与 Verification ROC 曲线评估系统性能</li>
    </ul>

    <p><strong>我解决了什么问题：</strong></p>
    <ul>
      <li>将原始灰度眼部图像转化为一个可复现的完整识别流水线，而不只是单一步骤分类器</li>
      <li>通过归一化与旋转模板匹配，处理了几何变化和角度偏移问题</li>
      <li>通过图像增强和局部块统计特征，降低了亮度不均与局部噪声带来的干扰</li>
      <li>通过多轮调试 ROI、匹配策略和评估协议，使实现更贴近论文和课程要求，并显著提升最终识别效果</li>
    </ul>

    <p><strong>关键结果：</strong></p>
    <ul>
      <li><strong>Original Space CRR：</strong>L1 = 73.38%，L2 = 71.99%，Cosine = 73.38%</li>
      <li><strong>Reduced Space CRR：</strong>L1 = 80.79%，L2 = 81.25%，Cosine = 86.11%</li>
      <li><strong>Verification ROC AUC：</strong>L1 = 0.9476，L2 = 0.9555，Cosine = 0.9912</li>
      <li>降维后的匹配空间相比原始特征空间明显提升了识别性能</li>
      <li>Cosine 距离在最终识别与验证结果中表现最好</li>
    </ul>

    <p><strong>展现能力：</strong></p>
    <ul>
      <li>能够从原始图像出发，搭建完整的计算机视觉 / 机器学习识别系统</li>
      <li>能够根据实验结果迭代调试，而不是只停留在“代码能跑”层面</li>
      <li>能够将论文方法转化为模块化、可复现的工程实现</li>
      <li>熟悉经典机器学习、特征工程、降维与指标分析</li>
      <li>具备将复杂技术流程整理为清晰项目结构与技术文档的能力</li>
    </ul>

    <p style="font-style:italic; color:#444;">
      本项目作为哥伦比亚大学课程项目完成，重点体现了从论文实现、系统搭建到性能优化的完整技术过程。
    </p>
  </div>

  <!-- 🔗 Buttons -->
  <div class="button-row">
    <a href="https://github.com/ChengWu-Data/iris-recognition-system.git" 
       class="github-btn" target="_blank">
      <i class="fa-brands fa-github"></i> GitHub
    </a>
  </div>

</div>

<!-- Project 5: MultiDocRAG -->
<div class="project-card" id="card-project_multidoc" data-tags="ml" data-details-id="project_multidoc">
  <img src="{{ site.baseurl }}/images/MultiDocRAG_cover.jpg" alt="MultiDocRAG Cover Image" class="project-image">
  
  <div class="project-content">
    <div class="project-kicker"><i class="fa-solid fa-robot"></i> 06 · 机器学习</div>
    <div class="project-title">MultiDocRAG：多文档检索增强推理系统</div>
    <p class="project-description">
      一个面向<strong>多文档场景</strong>的全栈检索增强生成（RAG）系统，可对多份上传 PDF 进行跨文档推理。
      系统支持可扩展的文档摄入、语义分块、向量检索、透明的证据展示以及自动化评估框架。
      本项目体现了我在 <strong>LLM 工程、应用机器学习、数据管道设计、评估方法论以及端到端产品原型设计</strong> 方面的能力。
    </p>

    <div class="project-stats">
      <span class="stat-chip">27 题评测基准</span>
      <span class="stat-chip">HF Spaces 在线 Demo</span>
    </div>

    <button class="details-btn" onclick="toggleDetails('project_multidoc')">查看详情</button>
  </div>
</div>

<!-- Hidden Details for MultiDocRAG Project -->
<div id="project_multidoc" class="project-details">

  <!-- 🎯 Problem Section -->
  <div class="project-problem">
    <strong>研究问题：</strong> 传统 RAG 流水线更适合<strong>单文档检索</strong>，而现实任务往往要求在
    <strong>多份报告 / 文献 / 政策文件之间综合证据</strong>。MultiDocRAG 旨在构建一个能够进行跨文档对比、
    证据融合与可解释推理的检索与生成系统。
  </div>

  <!-- 🔥 Summary Section -->
  <div class="project-summary" style="background:#faf7ff; padding:1.5rem; border-radius:8px; margin-bottom:1.5rem; border-left:4px solid #6d4195;">
    <h2 style="color:#6d4195;">📌 项目总结</h2>

    <p><strong>目标：</strong> 构建一个可以进行<strong>跨文档综合</strong>的 AI 助手，以多份 PDF 为知识源，给出有证据支撑且可追溯的回答。</p>

    <p><strong>系统设计：</strong></p>
    <ul>
      <li>多 PDF 文档上传、清洗与规范化处理</li>
      <li>滑窗式语义分块 + 重叠区设计，避免上下文割裂</li>
      <li>基于 Sentence-Transformers 的向量嵌入，使用 FAISS 进行高效检索</li>
      <li>检索结果带相似度得分与原文片段，支持用户检查证据</li>
      <li>LLM 推理层采用“有证据生成 + 安全拒答”策略，避免胡编乱造</li>
      <li>自动评估框架，从正确性、证据支撑和拒答安全性三个维度打分</li>
      <li>基于 Streamlit 的 Demo 页面，支持上传文件、查看检索结果及完整提示词</li>
    </ul>

    <p><strong>应用场景：</strong></p>
    <ul>
      <li>科研与政策报告的跨文档信息整合与对比</li>
      <li>商业 / 行业情报分析（多国法规、多家机构报告并行）</li>
      <li>大型技术文档与 API 文档的问答系统</li>
      <li>自动化文献综述与综述草稿生成</li>
    </ul>

    <p><strong>我在项目中的能力体现：</strong></p>
    <ul>
      <li>从零设计并落地完整 ML / LLM 系统，而不仅是单一模型</li>
      <li>对数据工程链路（清洗 → 分块 → 嵌入 → 检索）的细节有实战经验</li>
      <li>能主动设计评估方法而不是只凭“感觉好用”</li>
      <li>具备将技术系统包装成对用户友好的工具 / 产品原型的能力</li>
    </ul>

    <p><strong>当前进展：</strong></p>
    <ul>
      <li>文档摄入、语义分块与向量检索模块已稳定运行</li>
      <li>LLM 推理模块已接入记忆与拒答逻辑</li>
      <li>基于 27 个问题的自动评测数据集已完成并跑通</li>
      <li>Demo 已部署在 HuggingFace Spaces，完整报告可下载</li>
    </ul>

    <p style="font-style:italic; color:#444;">项目仍在持续迭代中，包括 rerank 策略、模型替换与失败案例系统分析等。</p>
  </div>

  <!-- 🔗 Buttons -->
  <div class="button-row">
    <a href="https://github.com/ChengWu-Data/MultiDocRAG" 
       class="github-btn" target="_blank">
      <i class="fa-brands fa-github"></i> GitHub
    </a>

    <a href="https://chengwu1210-multidocrag.hf.space/" 
       class="html-btn" target="_blank">
      <i class="fa-solid fa-globe"></i> 网站展示
    </a>

    <a href="https://drive.google.com/file/d/1cJG3CEvquydOJhJv0aWaZ4-eonIwfNJi/view?usp=sharing" 
       class="html-btn" target="_blank">
      <i class="fa-solid fa-file-code"></i> 查看报告
    </a>
  </div>

</div>

<!-- Project 1: Housing Price Prediction -->
<div class="project-card" data-tags="ml" data-details-id="project1">
  <img src="{{ site.baseurl }}/images/project1.jpg" alt="Housing Project Image" class="project-image">
  
  <div class="project-content">
    <div class="project-kicker"><i class="fa-solid fa-robot"></i> 07 · 机器学习</div>
    <div class="project-title">房价预测：探索性分析与可解释建模</div>
    <p class="project-description">
      基于 Ames 房价数据构建完整预测流水线：从探索性数据分析、特征工程，到岭回归、LASSO、随机森林、Group LASSO 等多种模型。
      在获得较强预测精度的同时，更关注于回答一个现实问题：<strong>到底是什么在驱动房价？</strong><br><br>
      项目强调模型的可解释性与面向非技术决策者的沟通，将高维数据转化为开发商、购房者、银行等可以直接使用的决策信息。
    </p>

    <div class="project-stats">
      <span class="stat-chip">岭回归</span>
      <span class="stat-chip">LASSO</span>
      <span class="stat-chip">随机森林</span>
      <span class="stat-chip">Group LASSO</span>
    </div>

    <button class="details-btn" onclick="toggleDetails('project1')">查看详情</button>
  </div>
</div>

<!-- Hidden Details for Project 1 -->
<div id="project1" class="project-details">

  <!-- 🎯 Problem Section -->
  <div class="project-problem">
    <strong>研究问题：</strong> 许多房价模型只追求评分与榜单，但很少真正回答“价值从何而来”这一现实问题。
    对于买家、开发商或银行而言，比起一个黑箱预测，更需要的是对<strong>面积、质量、小区与时间效应等变量的可解释分解</strong>。
  </div>

  <!-- 🔥 Summary Section -->
  <div class="project-summary" style="background:#faf7ff; padding:1.5rem; border-radius:8px; margin-bottom:1.5rem; border-left:4px solid #6d4195;">
    <h2 style="color:#6d4195;">📌 项目总结</h2>

    <p><strong>目标：</strong> 不仅仅是训练一个“准确”的房价模型，而是构建一个可解释的房产分析流水线，清晰识别驱动价值的经济因素。</p>

    <p><strong>方法：</strong> 以 80+ 变量的 Ames 数据为起点，主要步骤包括：</p>
    <ul>
      <li>区分 <strong>数值型 / 分类型</strong> 自变量，并对 <code>OverallQual</code>、<code>MoSold</code> 等变量进行有序重编码</li>
      <li>通过 <strong>相关性 + 效应量（η²）</strong> 评估变量重要性</li>
      <li>利用 <strong>调整后 GVIF</strong> 控制多重共线性</li>
      <li>构建岭回归、LASSO、随机森林与 Group LASSO 等模型进行对比</li>
      <li>制作热力图、社区地图、STL 趋势分解等可视化用于结果解释</li>
    </ul>

    <p><strong>关键发现：</strong></p>
    <ul>
      <li><strong>面积与建造质量是核心价值驱动因素</strong>（如 <code>GrLivArea</code>、<code>TotalBsmtSF</code>、<code>OverallQual</code>）</li>
      <li>在控制房屋属性后，<strong>社区 / 邻里效应仍然显著存在</strong></li>
      <li>车库配置、外立面材质等形成第二梯队但仍重要的增值因素</li>
      <li>时间结构与宏观事件高度相关，例如次贷危机与税收激励时期的价格波动</li>
    </ul>

    <p><strong>能力体现：</strong></p>
    <ul>
      <li>能够将原始市政/交易数据清理并转化为<strong>可用于决策的分析结果</strong></li>
      <li>贯通 <strong>EDA → 特征工程 → 建模 → 可视化解释 → 业务沟通</strong> 的完整链路</li>
      <li>方法论可平移至定价、风险建模与其他应用型分析场景</li>
    </ul>

    <p style="font-style:italic; color:#444;">完整交互式分析见下方 HTML 报告。</p>
  </div>

  <!-- 🔽 Embedded HTML Preview -->
  <iframe class="preview-frame" src="https://htmlpreview.github.io/?https://github.com/ChengWu-Data/Housing-Price-Prediction-An-Exploratory-Analysis/blob/8a49d8ae0d2514d014c7d304ea081a2002fbd0f4/Housing_Price_Prediction-AnExploratoryAnalysis.html"></iframe>

  <!-- 🔗 Buttons -->
  <div class="button-row">
    <a href="https://github.com/ChengWu-Data/Housing-Price-Prediction-An-Exploratory-Analysis.git" class="github-btn" target="_blank">
      <i class="fa-brands fa-github"></i> GitHub
    </a>
    <a href="{{ site.baseurl }}/assets/Housing_Price_Prediction-AnExploratoryAnalysis.html" class="html-btn" target="_blank">
      <i class="fa-solid fa-file"></i> 查看页面
    </a>
  </div>

</div>

<!-- Project 2 -->
<div class="project-card" id="card-project2" data-tags="causal" data-details-id="project2">
  <img src="{{ site.baseurl }}/images/project2.jpg" alt="Project Image" class="project-image">
  <div class="project-content">
    <div class="project-kicker"><i class="fa-solid fa-scale-balanced"></i> 08 · 因果推断</div>
    <div class="project-title">旧金山犯罪率的社会经济驱动因素分析</div>
    <p class="project-description">
      构建覆盖 90 万+ 警情记录与 ACS 社会经济数据的大规模空间计量经济学分析流水线，将 SF 警方案件数据与普查局分区面板数据进行整合。
      通过固定效应逻辑回归、Poisson / 负二项计数模型以及时间序列预测，定量刻画收入不平等、失业率与流动性模式如何影响犯罪趋势。
      <br><br>
      项目展示了我在 <strong>因果推断、纵向面板建模、数据整合与政策分析</strong> 方面的能力，这些方法亦可迁移至商业预测与复杂系统建模。
    </p>
    <div class="project-stats">
      <span class="stat-chip">91.3 万+ 案件记录</span>
      <span class="stat-chip">社区 × 年度面板</span>
    </div>
    <div class="card-actions">
      <button class="details-btn" onclick="toggleDetails('project2')">查看详情</button>
      <a class="card-lab-link" href="{{ site.baseurl }}/zh/lab/#crime"><i class="fa-solid fa-sliders"></i> 在线试试</a>
    </div>
  </div>
</div>

<!-- Hidden Details for Project 2 -->
<div id="project2" class="project-details">

  <!-- 🎯 Problem Section -->
  <div class="project-problem">
    <strong>研究问题：</strong> 城市治理与规划部门常将犯罪视为“经济问题”，但在控制居住地点与流动模式之后，
    收入不平等、失业等指标是否仍然具有解释力，其实并不清晰。本项目通过构建<strong>社区 × 年度</strong>的面板数据，
    从数据层面检验这一叙事是否成立。
  </div>

  <!-- 🔥 Summary Section -->
  <div class="project-summary" style="background:#faf7ff; padding:1.5rem; border-radius:8px; margin-bottom:1.5rem; border-left:4px solid #6d4195;">
    <h2 style="color:#6d4195;">📌 项目总结</h2>

    <p><strong>目标：</strong> 定量评估犯罪模式是否由经济因素驱动，例如收入不平等、失业率、通勤方式与人口结构变化等。</p>

    <p><strong>数据与流水线：</strong></p>
    <ul>
      <li>将 913,732 条案件级犯罪记录与 2017–2022 年 ACS 社区级社会经济数据进行空间匹配与面板构建</li>
      <li>面板结构：<strong>census tract × 年度</strong></li>
      <li>模型：固定效应逻辑回归（个体级）、Poisson / 负二项（区级计数）</li>
      <li>时间序列预测：ARIMAX / SARIMAX，捕捉经济与季节性因素</li>
      <li>构造经济指标增量与流动性特征（公共交通使用率、通勤方式等）</li>
    </ul>

    <p><strong>主要结论：</strong></p>
    <ul>
      <li>公共交通与骑行比例越高的区域，多个犯罪类别的发生率<strong>持续上升</strong></li>
      <li>在控制空间与人口密度后，收入不平等与失业率对犯罪的影响呈现<strong>反直觉的负相关</strong>，提示存在较强城市结构混淆</li>
      <li>本科及以上教育占比提升会<strong>降低暴力与治安类犯罪</strong>，但与财产犯罪存在正向关联</li>
      <li>疫情期间：公共秩序类犯罪下降，财产类犯罪上升，反映线下活动与居家模式的改变</li>
    </ul>

    <p><strong>方法论启示（可迁移性）：</strong></p>
    <ul>
      <li>面板模型相对个体模型在结构解释上更稳健，这一点对商业与运营场景同样重要</li>
      <li>在存在过度离散时，负二项模型显著优于 Poisson，这一逻辑可直接用于运营指标与需求预测</li>
      <li>流动性与密度往往比单纯的收入/失业等经济指标更具预测力</li>
    </ul>

    <p style="font-style:italic; color:#444;">完整模型设定与回归表见下方报告。</p>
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
      <i class="fa-solid fa-file-pdf"></i> 查看报告
    </a>
  </div>

</div>

<!-- Project 3: Ikebana Portfolio Site -->
<div class="project-card" data-tags="other" data-details-id="project3">
  <img src="{{ site.baseurl }}/images/project3.jpg" alt="Ikebana Site Image" class="project-image">
  <div class="project-content">
    <div class="project-kicker"><i class="fa-solid fa-palette"></i> 09 · 前端 / 设计</div>
    <div class="project-title">Ikebana Portfolio — 沉浸式前端作品集微站</div>
    <p class="project-description">
      一个完全手写的单页微型网站，将日式插花课程作品集转化为一个沉浸式数字体验。
      整站不依赖框架，从布局、动画到交互与背景音乐均由我独立设计与实现。
      <br><br>
      项目展示了我在 <strong>前端工程、交互设计、信息层级与体验「最后一公里」</strong> 等方面的关注，而不仅是静态页面堆叠。
    </p>
    <div class="project-stats">
      <span class="stat-chip">不依赖框架</span>
      <span class="stat-chip">原生 JS/CSS</span>
    </div>
    <button class="details-btn" onclick="toggleDetails('project3')">查看详情</button>
  </div>
</div>

<!-- Hidden Details for Project 3 -->
<div id="project3" class="project-details">

  <!-- 🎯 Problem Section -->
  <div class="project-problem">
    <strong>思考起点：</strong> 大部分创作类作品集要么是模板堆图，要么是常规网格。
    我希望尝试把一次 Ikebana 课程作业，做成一个<strong>更接近完整产品体验</strong>的小型网站：
    有节奏、有动效、有声音，而不是简单“上传几张照片”。
  </div>

  <!-- 🔥 Summary Section -->
  <div class="project-summary" style="background:#faf7ff; padding:1.5rem; border-radius:8px; margin-bottom:1.5rem; border-left:4px solid #6d4195;">
    <h2 style="color:#6d4195;">📌 项目总结</h2>

    <p><strong>目标：</strong> 设计并实现一个小而完整的 Web 体验，用流畅的过渡、响应式布局与环境音效，让插花作品像一个“被精心陈列的产品”，而非普通代码作业。</p>

    <p><strong>实现内容：</strong></p>
    <ul>
      <li>从零搭建的响应式单页网站，适配多终端与深浅色环境</li>
      <li>完全基于 CSS 的动画系统（进入动效、悬停反馈、文本渐显），不依赖外部动画库</li>
      <li>JavaScript 控制导航、滚动效果与 HTML5 音频播放，实现视听联动</li>
      <li>布局上平衡摄影、文字与留白，使整体更像策展叙事而非单纯技术展示</li>
    </ul>

    <p><strong>与我其他工作的关联：</strong></p>
    <ul>
      <li>证明我可以从 <strong>概念 → 体验结构 → 视觉 → 代码实现</strong> 全流程独立推进</li>
      <li>很多设计思路可直接复用到<strong>分析看板、内部工具、业务可视化界面</strong>上</li>
      <li>体现我对“数据/模型如何被人真正感知和使用”的重视，而不是停在模型本身</li>
    </ul>

    <p style="font-style:italic; color:#444;">下方为网站部分截图，实际体验可访问 Demo 链接。</p>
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
      <i class="fa-solid fa-globe"></i> 访问网站
    </a>
    <a href="https://github.com/ChengWu-Data/followerJP" class="github-btn" target="_blank">
      <i class="fa-brands fa-github"></i> GitHub
    </a>
  </div>
</div>

<div class="cw-empty-state">
  <i class="fa-solid fa-magnifying-glass" style="font-size:1.3rem; display:block; margin-bottom:.6rem;"></i>
  没有匹配的项目——换个关键词或筛选条件试试。
</div>

</div>

<script>
function toggleDetails(id) {
  var details = document.getElementById(id);
  if (details.style.display === "none" || details.style.display === "") {
    details.style.display = "block";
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

