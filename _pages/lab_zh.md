---
layout: default
permalink: /zh/lab/
title: "决策实验室"
excerpt: "从我的项目里挑出六个关键决策做成可以动手调的小工具：订阅续约审核的经济账、开户验证流程的报警回测、真实 USD/CAD 数据上的回测、旧金山犯罪论文的系数、审核队列的截断点，以及 A/B 测试样本量。"
author_profile: true
lang: "zh"
---

{% include lab-style.html %}

<div class="lab tex2jax_ignore" id="lab" data-base="{{ site.baseurl }}" data-lang="zh" markdown="0">

<div class="cw-hero">
  <span class="cw-eyebrow">决策实验室</span>
  <h1>换一组假设，看我的结论还成不成立</h1>
  <p class="cw-sub">下面每个项目最后都落在一个决定上：哪些账户值得人去看，哪种报警能及时发现问题，信哪组参数，信哪个模型的误差区间，审核队列从哪里截断，测试要跑多久。这六个小工具让你自己来做这个决定。每个工具都标明了数字的来源：项目自己生成的合成数据、真实市场数据、论文公开的结果表、模拟数据或公式。原始数据属于我实习过的公司的，我都换成了生成的数据。</p>
</div>

<ol class="lab-index">
  <li><a href="#renewal"><span class="src">项目数据 · 合成</span><b>哪些续约值得人工审核</b><span class="q">该审多少个账户，按什么顺序审？</span></a></li>
  <li><a href="#onboard"><span class="src">项目数据 · 合成</span><b>调一调监控报警线</b><span class="q">哪种报警能及时抓到五个事件？</span></a></li>
  <li><a href="#fx"><span class="src">真实数据</span><b>USD/CAD 均线交叉回测</b><span class="q">哪组参数站得住？扣掉交易成本还站得住吗？</span></a></li>
  <li><a href="#crime"><span class="src">论文结果表</span><b>旧金山犯罪：哪些效应经得起检验</b><span class="q">换成合适的计数模型，结论还剩多少？</span></a></li>
  <li><a href="#queue"><span class="src sim">模拟数据</span><b>审核队列从哪里截断</b><span class="q">少审多少，才不会漏掉重大异常？</span></a></li>
  <li><a href="#ab"><span class="src sim">公式</span><b>A/B 测试样本量</b><span class="q">你的流量测得出你想要的提升吗？</span></a></li>
</ol>

<!-- ============ 0. RenewalLens ============ -->
<section class="lab-card" id="renewal" aria-labelledby="rl-h">
  <header>
    <span class="src">项目数据 · 231 个合成账户</span>
    <h2 id="rl-h">哪些续约值得花人去审？</h2>
    <p class="from">来自项目 <a href="{{ site.baseurl }}/zh/projects/#card-project_renewal">RenewalLens</a>。我的流程找出了 231 个需要做定价审核的订阅账户。按 4% 的情景算，这个缺口一年值 $65,319；但每审一个都要花分析师的时间，有些合同不允许调价，有些客户会因此流失。这里是项目里的审核经济模型，逐行搬过来的：用项目的假设，结果和报告里的数字完全一致。</p>
  </header>

  <div class="bar">
    <button type="button" class="preset" id="rl-reset">项目假设</button>
  </div>

  <div class="ctl">
    <div><label for="rl-u">涨价幅度 <output id="rl-u-v">4.0%</output></label><input id="rl-u" type="range" min="2.5" max="6" step="0.5" value="4"></div>
    <div><label for="rl-d">涨价带来的额外流失 <output id="rl-d-v">1.50%</output></label><input id="rl-d" type="range" min="0" max="6" step="0.25" value="1.5"><span class="hint">客户因为涨价而离开的额外概率。</span></div>
    <div><label for="rl-m">毛利率 <output id="rl-m-v">80%</output></label><input id="rl-m" type="range" min="60" max="100" step="5" value="80"></div>
    <div><label for="rl-h">计算年限 <output id="rl-h-v">3 年</output></label><input id="rl-h" type="range" min="1" max="5" step="1" value="3"></div>
    <div><label for="rl-pc">合同允许调价：历史干净 <output id="rl-pc-v">70%</output></label><input id="rl-pc" type="range" min="40" max="95" step="5" value="70"></div>
    <div><label for="rl-pe">合同允许调价：有例外迹象 <output id="rl-pe-v">15%</output></label><input id="rl-pe" type="range" min="0" max="40" step="5" value="15"><span class="hint">最近调过价、手动定价、折扣到期等。</span></div>
    <div><label for="rl-hrs">每个账户的审核时间 <output id="rl-hrs-v">4.0 小时</output></label><input id="rl-hrs" type="range" min="1" max="8" step="0.5" value="4"><span class="hint">按每小时 $100 算，含查合同的时间。</span></div>
    <div><label for="rl-cap">团队能审的账户数 <output id="rl-cap-v">50</output></label><input id="rl-cap" type="range" min="1" max="231" step="1" value="50"></div>
  </div>

  <div class="kpis" aria-live="polite">
    <div><b id="rl-be">–</b><span>额外流失超过这个值，涨价就不划算</span></div>
    <div><b id="rl-exp">–</b><span id="rl-exp-l">扣审核成本前，第一年预期能拿到的</span></div>
    <div><b id="rl-best">–</b><span id="rl-best-l">最好的审核顺序</span></div>
    <div><b id="rl-all">–</b><span>231 个全部人工审一遍</span></div>
  </div>
  <p class="read" id="rl-read"></p>

  <h3>审完前 N 个账户后的预期净值</h3>
  <div class="legend" id="rl-legend"></div>
  <svg class="chart" id="rl-plot" role="img" aria-label="不同审核顺序下的累计预期净值"></svg>
  <p class="note" style="margin-top:.4rem">圆点是每种顺序该停下来的位置。虚线是上限：它事先知道哪些账户是例外，而审之前没有分析师能知道。</p>

  <div class="takeaway"><p><b>让我改主意的地方：</b>我做的优先级分数很擅长找出“需要看一眼”的账户，因为它刻意不看账户大小。可一旦审核时间要花钱，大小就很重要了。所以最后分数用来筛选，排队则按价值加权的顺序。试试把审核时间调到 6 小时，或者把年限调到 1 年。</p></div>
  <p class="note">每个账户的价值 = 合同允许调价的概率 × 未调价部分的 ARR × (涨幅 − 额外流失 × (涨幅 + 毛利率)) × 年限 − 审核成本。231 个账户和它们的信号都来自项目生成的合成账单数据，不是任何真实公司的数据；所有经济参数都是假设。</p>
</section>

<!-- ============ 0b. Fintech onboarding ============ -->
<section class="lab-card" id="onboard" aria-labelledby="mo-h">
  <header>
    <span class="src">项目数据 · 91 天，141,300 次合成验证</span>
    <h2 id="mo-h">调一调报警线：你能及时发现吗？</h2>
    <p class="from">来自项目 <a href="{{ site.baseurl }}/zh/projects/#card-project_onboarding">Fintech Onboarding</a>。一个电子钱包的身份验证通过率从 84.6% 掉到 78.2%，背后是五个不同的问题。盯整体通过率的那一个报警，最近 42 天里有 38 天亮红灯，却从没说清哪里坏了。下面是同样 91 天的数据，用项目里算好的每日分数从三个角度打分。拖动报警线，看每种报警能抓到哪些事件、多快抓到，以及在正常日子里误报多少次。</p>
  </header>

  <div class="bar">
    <div class="tg" id="mo-view" role="group" aria-label="显示哪些行"><button type="button" data-v="Blended">整体</button><button type="button" data-v="Segment">市场 × 平台</button><button type="button" data-v="Signal" class="is-on">失败原因</button></div>
    <button type="button" class="preset" id="mo-reset">项目阈值</button>
  </div>

  <div class="ctl">
    <div><label for="mo-tp">通过率报警线 <output id="mo-tp-v">3.0</output></label><input id="mo-tp" type="range" min="1.5" max="6" step="0.5" value="3"><span class="hint">通过率比正常水平低这么多个标准差时报警（整体和各市场 × 平台）。</span></div>
    <div><label for="mo-ts">失败原因报警线 <output id="mo-ts-v">4.0</output></label><input id="mo-ts" type="range" min="2" max="8" step="0.5" value="4"><span class="hint">某个失败原因的占比比正常高出这么多时报警。</span></div>
  </div>

  <p class="read" id="mo-read" aria-live="polite"></p>

  <h3>每种报警第一次响起要等几天</h3>
  <div class="mo-tablewrap"><table class="mo-table" id="mo-table"></table></div>

  <h3>每一行的每日分数</h3>
  <div class="legend"><svg width="14" height="10" aria-hidden="true" style="vertical-align:middle;margin-right:.4rem"><rect class="hm-p1" width="14" height="10" rx="2"/></svg><span>低于报警线（越深越接近）</span><svg width="14" height="10" aria-hidden="true" style="vertical-align:middle;margin-right:.4rem"><rect class="hm-n4" width="14" height="10" rx="2"/></svg><span>报警</span><span class="m">带数字的标记是每个事件开始的日子</span></div>
  <div class="mo-wrap"><svg class="chart" id="mo-plot" role="img" aria-label="每日通过率和每日报警分数，以及事件开始日期"></svg></div>

  <div class="takeaway"><p><b>回测说明了什么：</b>最大的问题是 B 市场的新版身份证，它过了 20 天才把整体数字拉下来。盯“证件不支持”这一失败原因占比的报警第 9 天就抓到了，而且直接指向原因。试试把失败原因报警线降到 3，看误报怎么往上涨。</p></div>
  <p class="note">每个分数是当天相对前六周的二项 z 分数，再除以它在正常日子里的波动幅度，所以报警线设 3，误报频率大约就和 z = 3 应有的一样低。阈值只是示意。所有数据都为这个案例生成，公司、市场和供应商都是虚构的。</p>
</section>

<!-- ============ 1. FX ============ -->
<section class="lab-card" id="fx" aria-labelledby="fx-h">
  <header>
    <span class="src">真实数据 · 5,767 个交易日</span>
    <h2 id="fx-h">USD/CAD 均线交叉回测，2003–2025</h2>
    <p class="from">来自项目<a href="{{ site.baseurl }}/zh/projects/#card-project_fx">基于指数平滑的外汇趋势交易策略</a>。这里的规则是把 notebook 逐行搬过来的，报告里两组参数的 Sharpe 比率（0.26 和 0.45）在这里能原样复现。</p>
  </header>

  <div class="bar">
    <span class="lbl">从这里开始</span>
    <button type="button" class="preset" data-preset="2,3">报告基准 · α 0.10，β 0.25</button>
    <button type="button" class="preset" data-preset="4,6">报告最优 · α 0.20，β 0.60</button>
  </div>

  <div class="ctl">
    <div><label for="fx-a">平滑系数 α <output id="fx-a-v">0.20</output></label><input id="fx-a" type="range" min="1" max="10" step="1" value="4"></div>
    <div><label for="fx-b">平滑系数 β <output id="fx-b-v">0.60</output></label><input id="fx-b" type="range" min="1" max="8" step="1" value="6"><span class="hint">和报告的参数网格一样，α 始终小于 β。</span></div>
    <div><span class="lbl" id="fx-buf-l">入场缓冲（pips）</span>
      <div class="tg" id="fx-buf" role="group" aria-labelledby="fx-buf-l"><button type="button" data-v="0" class="is-on">无</button><button type="button" data-v="0.0002">2</button><button type="button" data-v="0.0005">5</button><button type="button" data-v="0.001">10</button></div>
      <label class="check"><input type="checkbox" id="fx-decel"> ES(β) 拐头时平仓</label></div>
    <div><label for="fx-cost">每单位交易成本 <output id="fx-cost-v">无</output></label><input id="fx-cost" type="range" min="0" max="6" step="1" value="0"><span class="hint">单位是基点。反手算交易两个单位。报告里假设成本为零。</span></div>
  </div>

  <div class="kpis" aria-live="polite">
    <div><b id="fx-sharpe">–</b><span>Sharpe 比率</span></div>
    <div><b id="fx-total">–</b><span>总收益</span></div>
    <div><b id="fx-trades">–</b><span>完成的交易笔数</span></div>
    <div><b id="fx-hit">–</b><span>赚钱的交易占比</span></div>
  </div>
  <p class="read" id="fx-note"></p>

  <h3>1 美元的增长</h3>
  <div class="legend"><span><i class="sw s1"></i>策略</span><span><i class="sw ref"></i>持有 USD/CAD</span></div>
  <svg class="chart" id="fx-curve" role="img" aria-label="2003 到 2025 年，策略和持有 USD/CAD 的 1 美元增长曲线"></svg>

  <h3>报告参数网格上的 Sharpe 比率</h3>
  <p class="note" style="margin-top:0">点任意一格就会载入那组参数。网格会按你设的缓冲、平仓规则和成本重新计算。<span id="fx-best"></span></p>
  <div class="hm-wrap"><svg class="chart" id="fx-grid" role="img" aria-label="每组 α、β 对应的 Sharpe 比率"></svg></div>

  <div class="takeaway"><p><b>试试看：</b>报告最优那组参数的交易次数是基准的两倍多。把成本调到 1 bp，看看它还是不是最优。</p></div>
  <p class="note">规则与 notebook 一致：ES(α) 和 ES(β) 是对每日收盘价做的指数平滑。ES(α) 上穿 ES(β) 且超过缓冲时做多，反向穿越时做空。仓位吃的是下一天的收益，Sharpe 按 252 个交易日年化，仓位反手或归零时算一笔交易结束。交易成本是我后加的，其余都没改。</p>
</section>

<!-- ============ 2. SF crime ============ -->
<section class="lab-card" id="crime" aria-labelledby="cr-h">
  <header>
    <span class="src">论文结果表 · 913,732 起案件</span>
    <h2 id="cr-h">旧金山犯罪：换对模型之后，哪些效应还在？</h2>
    <p class="from">来自项目<a href="{{ site.baseurl }}/zh/projects/#card-project2">旧金山犯罪率的社会经济驱动因素分析</a>。所有系数和标准误都取自论文表 2 到表 5，区间是系数 ± 1.96 倍标准误。</p>
  </header>

  <div class="bar">
    <div class="tg" id="cr-type" role="group" aria-label="犯罪类型"><button type="button" data-v="0" class="is-on">公共秩序类</button><button type="button" data-v="1">暴力类</button><button type="button" data-v="2">财产类</button></div>
    <div class="tg" id="cr-view" role="group" aria-label="分析层级"><button type="button" data-v="tract" class="is-on">社区计数</button><button type="button" data-v="logit">单个案件</button></div>
  </div>

  <div>
    <div>
      <p class="read" id="cr-sum" aria-live="polite"></p>
      <div class="legend" id="cr-legend"></div>
      <svg class="chart" id="cr-plot" role="img" aria-label="系数估计值及 95% 区间"></svg>
      <details><summary>查看数值</summary><table id="cr-table"></table></details>
    </div>
    <aside class="side">
      <div class="stat"><b id="cr-auc">–</b><span>预测单个案件的 AUC（固定效应 logit），0.5 相当于抛硬币。</span></div>
      <div class="stat"><b id="cr-r2">–</b><span>社区-年度案件数的样本外 R²，Poisson / 负二项。</span></div>
      <div class="stat"><b>&lt; 0.1</b><span>每类犯罪的组内相关系数（ICC）都低于 0.1，变化主要发生在社区内部，所以 logit 用的是社区固定效应。</span></div>
      <div class="takeaway"><p><b>如果要给决策者一句话：</b>社区条件很难预测某一起案件，但能预测一个社区会有多少起案件。按社区做规划，引用负二项的误差区间，而不是 Poisson 的。</p></div>
    </aside>
  </div>
  <p class="note">人口和年份两项量级和其他变量差太多，没放进图里，数值见论文。</p>
</section>

<!-- ============ 3. Review queue ============ -->
<section class="lab-card" id="queue" aria-labelledby="q-h">
  <header>
    <span class="src sim">模拟案件 · 方法来自真实工作</span>
    <h2 id="q-h">排好序的审核队列，从哪里截断</h2>
    <p class="from">来自我的<a href="{{ site.baseurl }}/zh/about/#exp-tarte">风险分析实习</a>：我用一个按风险排序、并用审核员历史判断校准过的队列，取代了逐案人工审核。真实案件是保密的，这里的 4,000 条是生成的，所以取舍的形状是真的，数字不是公司的。</p>
  </header>

  <div class="ctl">
    <div><label for="q-k">只审排名前 <output id="q-k-v">30%</output></label><input id="q-k" type="range" min="1" max="100" step="1" value="30"></div>
    <div><label for="q-auc">排序质量（AUC） <output id="q-auc-v">0.80</output></label><input id="q-auc" type="range" min="60" max="95" step="1" value="80"><span class="hint">打分把异常和正常案件分开的能力。</span></div>
    <div><span class="lbl">&nbsp;</span><button type="button" class="lab-btn" id="q-set">截在安全点</button> <button type="button" class="lab-btn" id="q-new">换一批样本</button></div>
  </div>

  <div class="kpis" aria-live="polite">
    <div><b id="q-prec">–</b><span>Precision@K：审到的案件里异常的占比</span></div>
    <div><b id="q-rec">–</b><span>Recall：抓到的异常占比</span></div>
    <div><b id="q-mat">–</b><span>抓到的重大异常</span></div>
    <div><b id="q-lift">–</b><span>相比随机顺序的提升</span></div>
  </div>
  <p class="read" id="q-need"></p>

  <h3>审核队列的比例 vs. 抓到的异常比例</h3>
  <div class="legend"><span><i class="sw s1"></i>全部异常</span><span><i class="sw s2"></i>重大异常</span><span><i class="sw ref"></i>随机顺序</span></div>
  <svg class="chart" id="q-plot" role="img" aria-label="全部异常和重大异常的捕获曲线"></svg>
  <ul class="assume">
    <li>约 8% 的案件是异常，其中五分之一是重大异常。</li>
    <li>打分服从正态分布。重大异常的得分比一般异常略高，因为它们往往留下更明显的痕迹。</li>
    <li>真实决策用的是审核员的历史判断作为标签，这里的标签来自模拟。</li>
  </ul>
</section>

<!-- ============ 4. A/B ============ -->
<section class="lab-card" id="ab" aria-labelledby="ab-h">
  <header>
    <span class="src sim">公式 · 用你的输入</span>
    <h2 id="ab-h">跑 A/B 测试之前，先算样本量</h2>
    <p class="from">来自我的<a href="{{ site.baseurl }}/zh/about/#exp-donglai">数据科学实习</a>：三组价格和促销测试上线前，我就是这样定样本量的。默认值只是示例，不是那家公司的数字。</p>
  </header>

  <div class="ctl">
    <div><label for="ab-p">基线转化率（%）</label><input id="ab-p" type="number" min="0.1" max="90" step="0.1" value="3"></div>
    <div><label for="ab-mde">想测出的提升（相对 %）</label><input id="ab-mde" type="number" min="0.5" max="200" step="0.5" value="10"></div>
    <div><label for="ab-daily">每天进入测试的访客数</label><input id="ab-daily" type="number" min="10" step="100" value="2000"></div>
    <div><label for="ab-days">最多能跑几天</label><input id="ab-days" type="number" min="1" max="365" step="1" value="14"></div>
    <div><span class="lbl" id="ab-a-l">显著性水平（双侧）</span><div class="tg" id="ab-alpha" role="group" aria-labelledby="ab-a-l"><button type="button" data-v="0.1">0.10</button><button type="button" data-v="0.05" class="is-on">0.05</button><button type="button" data-v="0.01">0.01</button></div></div>
    <div><span class="lbl" id="ab-p-l">Power</span><div class="tg" id="ab-power" role="group" aria-labelledby="ab-p-l"><button type="button" data-v="0.8" class="is-on">80%</button><button type="button" data-v="0.9">90%</button></div></div>
  </div>

  <div class="kpis" aria-live="polite">
    <div><b id="ab-n">–</b><span>每组需要的访客数</span></div>
    <div><b id="ab-total">–</b><span>总访客数（50/50 分组）</span></div>
    <div><b id="ab-dur">–</b><span>按你的流量需要的天数</span></div>
    <div><b id="ab-cap">–</b><span>你的时间内能测出的最小提升</span></div>
  </div>
  <p class="read" id="ab-read"></p>

  <h3>不同真实提升下测出来的概率</h3>
  <div class="legend"><span><i class="sw s1"></i>按你想测的提升算出的样本</span><span><i class="sw s2"></i>你的时间窗口能拿到的样本</span></div>
  <svg class="chart" id="ab-plot" role="img" aria-label="不同真实提升下的 power 曲线"></svg>
  <p class="note">双侧两比例 z 检验，均分两组。真实测试中除了转化率，还同时盯了护栏指标。</p>
</section>

</div>

<script src="{{ site.baseurl }}/assets/js/lab.js" defer></script>
