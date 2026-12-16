const CORE_KEYWORDS = ["酸奶", "干噎酸奶", "乐纯干噎酸奶", "宝宝酸奶", "酸奶-母婴自营"];
// Equivalent spellings are combined only within their corresponding core-term card.
const KEYWORD_ALIASES = {
  "干噎酸奶": ["干噎酸奶", "酸奶干噎"],
  "宝宝酸奶": ["宝宝酸奶", "酸奶宝宝"],
  "酸奶-母婴自营": ["酸奶"]
};
// "酸奶" is monitored only in the low-temperature stores; maternal-and-baby
// activity is intentionally outside this card's reporting scope.
const KEYWORD_STORE_SCOPE = {
  "酸奶": ["低温自营", "低温商仓"],
  "干噎酸奶": ["低温商仓"],
  "乐纯干噎酸奶": ["低温商仓"],
  "宝宝酸奶": ["母婴自营"],
  "酸奶-母婴自营": ["母婴自营"]
};
const KEYWORD_LABEL_STORES = {
  "酸奶": ["低温自营", "低温商仓"],
  "干噎酸奶": ["低温商仓"],
  "乐纯干噎酸奶": ["低温商仓"],
  "宝宝酸奶": ["母婴自营"]
};
const HISTORICAL_ANALYSES = [{
  analysisDate: "2026-11-02",
  dataEnd: "2026-11-01",
  title: "本次暂不更新：数据源字段调整导致口径偏差",
  body: `<div class="history-analysis-body history-analysis-body--structured">
  <p class="history-method">说明：本次分析日期 2026-11-02，数据截至 2026-11-01，不更新分析结论。</p>
  <section class="word-analysis-block"><h5>未更新原因</h5><ul><li>由于报表数据源字段调整，本次数据对比口径存在偏差，无法作为结论参考，暂不更新。</li></ul></section>
</div>`
}, {
  analysisDate: "2026-10-09",
  dataEnd: "2026-10-08",
  title: "三词行业与投放近30天对比",
  body: `<div class="history-analysis-body history-analysis-body--structured">
  <p class="history-method">分析口径：投放周期为 2026-09-09 至 2026-10-08，对比周期为 2026-08-10 至 2026-09-08；行业数据来自同周期搜索查询截图的近30天环比。投放端按“搜索词”字段汇总；酸奶词仅统计低温自营、低温商仓，干噎酸奶合并“干噎酸奶”和“酸奶干噎”，与乐纯干噎酸奶均为低温商仓。</p>
  <details class="history-keyword" open>
    <summary>酸奶（低温自营、低温商仓）</summary>
    <div class="history-keyword-body">
      <section class="word-analysis-block"><h5>数据对比</h5><div class="compare-matrix compare-matrix--two-rows"><div>指标维度</div><div>行业数据</div><div>投放数据</div><div>流量变化</div><div>搜索人数75万~100万（+4%~+6%）；搜索次数100万~200万（+4%~+6%）；点击次数200万~400万（+2%~+4%）；在线商品数192,755（-4.40%）；点击率5%~7.5%（-2%~0%）</div><div>展现169,667（+69.1%）；点击3,964（-14.2%）；CTR 2.3%（-2.3pct）；CPC 0.54元（-21.9%）</div><div>成交与效率变化</div><div>成交金额1,000万~2,500万（+18%~+20%）；成交单量25万~50万（+0%~+2%）；成交转化率20%~25%（-2%~0%）</div><div>花费2,150.43（-33.0%）；订单313（-35.5%）；GMV 12,692.85（-33.6%）；CVR 7.9%（-2.6pct）；ASP 40.55（+2.9%）；ROI 5.90（-1.0%）</div></div></section>
      <section class="word-analysis-block"><h5>判断</h5><ul><li>行业需求回升、成交金额明显走强；投放却是展现大涨、点击和成交同步下滑，和行业完全反向。</li><li>核心问题是流量质量：CTR从约4.6%掉到2.3%，CVR再掉2.6pct。花费下降不是投放变高效，而是无效曝光变多、转化变差。</li></ul></section>
      <section class="word-analysis-block word-action"><h5>下一步动作</h5><ul><li>立刻压缩高展现、低点击、低CTR计划，预算只留给高CTR、高CVR组合；现在不能扩预算。</li><li>先修创意相关性和商品承接，把CTR、CVR拉回来，再谈回补规模。</li></ul></section>
    </div>
  </details>
  <details class="history-keyword">
    <summary>干噎酸奶（低温商仓，含“酸奶干噎”）</summary>
    <div class="history-keyword-body">
      <section class="word-analysis-block"><h5>数据对比</h5><div class="compare-matrix compare-matrix--two-rows"><div>指标维度</div><div>行业数据</div><div>投放数据</div><div>流量变化</div><div>搜索人数4万~6万（-18%~-16%）；搜索次数6万~8万（-20%~-18%）；点击次数8万~10万（-20%~-18%）；在线商品数35,068（-13.31%）；点击率7.5%~10%（-6%~-4%）</div><div>展现67,723（-22.9%）；点击5,177（-23.4%）；CTR 7.6%（-0.05pct，基本持平）；CPC 0.54元（-28.2%）</div><div>成交与效率变化</div><div>成交金额10万~25万（-12%~-10%）；成交单量4,000~6,000（-20%~-18%）；成交转化率10%~15%（+0%~+2%）</div><div>花费2,820.69（-45.0%）；订单288（-36.7%）；GMV 13,420.08（-36.3%）；CVR 5.6%（-1.2pct）；ASP 46.60（+0.6%）；ROI 4.76（+15.7%）</div></div></section>
      <section class="word-analysis-block"><h5>判断</h5><ul><li>行业需求在收缩，投放量级也在收缩，方向一致；但投放点击、订单、GMV降幅都深于行业成交。</li><li>CTR稳住、CPC和花费下降带动ROI回升，这是控费结果，不是转化变好。行业转化还略升，投放CVR反而掉了1.2pct。</li></ul></section>
      <section class="word-analysis-block word-action"><h5>下一步动作</h5><ul><li>维持控费，不因为ROI上升就回补预算或扩量。</li><li>继续砍低转化点击，先把CVR修到不跑输行业；量级跟着需求走，不在缩量市场里硬冲曝光。</li></ul></section>
    </div>
  </details>
  <details class="history-keyword">
    <summary>乐纯干噎酸奶（低温商仓）</summary>
    <div class="history-keyword-body">
      <section class="word-analysis-block"><h5>数据对比</h5><div class="compare-matrix compare-matrix--two-rows"><div>指标维度</div><div>行业数据</div><div>投放数据</div><div>流量变化</div><div>搜索人数1,000~2,000（-22%~-20%）；搜索次数1,000~2,000（-20%~-18%）；点击次数2,000~4,000（-24%~-22%）；在线商品数634（-9.30%）；点击率10%~15%（+4%~+6%）</div><div>展现5,574（-27.3%）；点击931（-24.1%）；CTR 16.7%（+0.7pct）；CPC 0.63元（-15.2%）</div><div>成交与效率变化</div><div>成交金额4,000~6,000（-34%~-32%）；成交单量100~200（-32%~-30%）；成交转化率7.5%~10%（-16%~-14%）</div><div>花费587.75（-35.7%）；订单85（-29.2%）；GMV 4,123.54（-29.5%）；CVR 9.1%（-0.6pct）；ASP 48.51（-0.4%）；ROI 7.02（+9.6%）</div></div></section>
      <section class="word-analysis-block"><h5>判断</h5><ul><li>品牌词需求和行业成交都在明显下行，投放点击降幅与行业基本同向；GMV降幅（-29.5%）略好于行业成交金额（-34%~-32%），没有额外失控。</li><li>CTR提升、CPC下降、ROI回升，流量获取和控费是健康的。行业转化大幅走弱，投放CVR只小降0.6pct，相对扛住了，但CVR和ASP都没有变好，不能据此扩量。</li></ul></section>
      <section class="word-analysis-block word-action"><h5>下一步动作</h5><ul><li>维持谨慎预算，跟着品牌需求收缩，不恢复放量。</li><li>优先守住品牌词转化和到手价，避免行业转化下滑进一步传到CVR；等成交和CVR止跌后再看是否回补。</li></ul></section>
    </div>
  </details>
  <section class="history-overall"><h5>综合结论</h5><div class="summary-matrix"><div>关键词</div><div>当前状态</div><div>核心问题</div><div>投放建议</div><div>酸奶</div><div>行业走强、投放走弱</div><div>展现虚高，CTR、CVR双降</div><div>先砍无效曝光，修转化，不扩预算</div><div>干噎酸奶</div><div>随行业缩量，ROI因控费回升</div><div>成交掉得比行业深，CVR变差</div><div>继续控费，修CVR，不回补放量</div><div>乐纯干噎酸奶</div><div>随品牌需求收缩，效率尚可</div><div>行业转化大降，自身CVR小降</div><div>谨慎维持，先守转化再谈规模</div></div><p class="history-priority">整体优先级：先治理酸奶词的无效展现和转化下滑；其次在干噎酸奶上守住控费、修复CVR；乐纯干噎酸奶维持谨慎投放，不扩量。</p></section>
</div>`
}, {
  analysisDate: "2026-08-31",
  dataEnd: "2026-08-30",
  title: "三词行业与投放近30天对比",
  body: `<div class="history-analysis-body history-analysis-body--structured">
  <p class="history-method">分析口径：投放周期为 2026-08-01 至 2026-08-30，对比周期为 2026-07-02 至 2026-07-31；行业数据来自同周期搜索查询截图的近30天环比。投放端按“搜索词”字段汇总；酸奶词仅统计低温自营、低温商仓，干噎酸奶合并“干噎酸奶”和“酸奶干噎”，均为低温商仓。</p>
  <details class="history-keyword" open>
    <summary>酸奶（低温自营、低温商仓）</summary>
    <div class="history-keyword-body">
      <section class="word-analysis-block"><h5>数据对比</h5><div class="compare-matrix compare-matrix--two-rows"><div>指标维度</div><div>行业数据</div><div>投放数据</div><div>流量变化</div><div>搜索人数75万~100万（-4%~-2%）；点击次数200万~400万（-4%~-2%）；在线商品数192,039（+18.16%）；点击率5%~7.5%（+0%~+2%）</div><div>展现97,092（+31.0%）；点击4,569（+10.0%）；CTR 4.7%（-0.9pct）；CPC 0.67元（+14.8%）</div><div>成交与效率变化</div><div>成交金额1,000万~2,500万（-2%~0%）；成交单量10万~25万（-6%~-4%）；成交转化率20%~25%（+2%~+4%）</div><div>花费3,061.49（+26.2%）；订单458（-2.3%）；GMV18,770.40（+1.9%）；CVR10.0%（-1.3pct）；ROI6.13（-19.2%）</div></div></section>
      <section class="word-analysis-block"><h5>判断</h5><ul><li>行业流量小幅收缩但转化改善；投放展现增长明显快于点击，流量质量有所稀释。</li><li>花费增加而订单减少，CTR、CVR、ROI同步走弱，当前核心问题是投放承接效率。</li></ul></section>
      <section class="word-analysis-block word-action"><h5>下一步动作</h5><ul><li>压缩低效词和低意向定向，增量只给高转化组合。</li><li>优化商品卖点、优惠和详情页承接，先恢复CVR与ROI再扩量。</li></ul></section>
      <details class="history-drilldown"><summary>下探分析：酸奶词分产品效率</summary><p>①希腊大师装500g：花费2,402.14、GMV14,539.05、订单375、ROI6.05、CVR10.3%、ASP38.77；占酸奶词花费约78%，是核心成交承接。较前30天花费+46.7%、GMV+23.9%，但ROI-15.5%、CVR-1.0pct，建议维持主力预算，优先优化高展现低点击/低转化组合，不再粗放加价。</p><p>②干噎酸奶100g：花费657.71、GMV4,231.35、订单83、ROI6.43、CVR9.1%、ASP50.98；花费占比约21%，ROI和ASP高于希腊大师装500g。较前30天GMV+16.0%、订单+7.8%，但CPC+23.5%、ROI-14.6%，建议只对高效词和稳定SKU小步加量并设置CPC上限。</p><p>③新鲜奶酪：花费1.64、点击2、无订单，样本极小且当前ROI为0，建议暂停或仅保留极低预算测试，不纳入放量。</p></details>
    </div>
  </details>
  <details class="history-keyword">
    <summary>干噎酸奶（低温商仓，含“酸奶干噎”）</summary>
    <div class="history-keyword-body">
      <section class="word-analysis-block"><h5>数据对比</h5><div class="compare-matrix compare-matrix--two-rows"><div>指标维度</div><div>行业数据</div><div>投放数据</div><div>流量变化</div><div>搜索次数8万~10万（+4%~+6%）；点击次数10万~25万（+2%~+4%）；在线商品数41,987（+5.42%）；点击率7.5%~10%（+0%~+2%）</div><div>展现92,734（+17.7%）；点击7,236（+14.7%）；CTR7.8%（-0.2pct）；CPC0.75元（+19.1%）</div><div>成交与效率变化</div><div>成交金额10万~25万（-6%~-4%）；成交单量6,000~8,000（+4%~+6%）；成交转化率10%~15%（+2%~+4%）</div><div>花费5,396.51（+36.6%）；订单476（-16.9%）；GMV21,863.08（-10.5%）；CVR6.6%（-2.5pct）；ROI4.05（-34.5%）</div></div></section>
      <section class="word-analysis-block"><h5>判断</h5><ul><li>行业流量和订单增长，但成交金额下降；投放花费增幅远高于流量增幅。</li><li>订单、GMV、CVR、ROI全面恶化，问题在成交承接和价格/商品效率，不是曝光不足。</li></ul></section>
      <section class="word-analysis-block word-action"><h5>下一步动作</h5><ul><li>立即压缩低效计划和高成本词，预算向高转化词集中。</li><li>优化价格、规格组合、优惠及详情页，待CVR和ROI止跌后再测试增量。</li></ul></section>
    </div>
  </details>
  <details class="history-keyword">
    <summary>乐纯干噎酸奶（低温商仓）</summary>
    <div class="history-keyword-body">
      <section class="word-analysis-block"><h5>数据对比</h5><div class="compare-matrix compare-matrix--two-rows"><div>指标维度</div><div>行业数据</div><div>投放数据</div><div>流量变化</div><div>搜索人数1,000~2,000（-20%~-18%）；点击次数2,000~4,000（-20%~-18%）；在线商品数722（+1.26%）；点击率10%~15%（+0%~+2%）</div><div>展现7,670（-29.4%）；点击1,317（-21.6%）；CTR17.2%（+1.7pct）；CPC0.74元（-1.9%）</div><div>成交与效率变化</div><div>成交金额8,000~1万（-14%~-12%）；成交单量100~200（-16%~-14%）；成交转化率10%~15%（+6%~+8%）</div><div>花费973.59（-23.0%）；订单137（-27.9%）；GMV6,474.47（-26.3%）；CVR10.4%（-0.9pct）；ROI6.65（-4.2%）</div></div></section>
      <section class="word-analysis-block"><h5>判断</h5><ul><li>投放流量收缩与行业需求下降基本一致，CTR和CPC表现较好。</li><li>CVR未跟随行业改善，导致订单和GMV降幅高于流量，主要问题在商品承接和转化。</li></ul></section>
      <section class="word-analysis-block word-action"><h5>下一步动作</h5><ul><li>维持谨慎预算，不因CTR提升直接扩量。</li><li>优化主推SKU、价格优惠和落地页，先提升转化再恢复规模。</li></ul></section>
    </div>
  </details>
  <section class="history-overall"><h5>综合结论</h5><div class="summary-matrix"><div>关键词</div><div>当前状态</div><div>核心问题</div><div>投放建议</div><div>酸奶</div><div>流量扩张、效率走弱</div><div>CTR、CVR、ROI下降</div><div>希腊大师装稳规模，干噎酸奶100g小步测试</div><div>干噎酸奶</div><div>高风险下滑</div><div>花费增长但GMV、订单下降</div><div>先降本并修复成交承接</div><div>乐纯干噎酸奶</div><div>需求收缩、转化不足</div><div>CVR弱于行业</div><div>谨慎投放，先提升商品转化</div></div><p class="history-priority">整体优先级：先处理干噎酸奶的CVR和ROI下滑；其次优化酸奶词流量质量并按产品重分预算；乐纯干噎酸奶维持谨慎预算，待转化改善后再恢复规模。</p></section>
</div>`
}, {
  analysisDate: "2026-08-24",
  dataEnd: "2026-08-23",
  title: "三词行业与投放近30天对比",
  body: `<div class="history-analysis-body history-analysis-body--structured">
  <p class="history-method">分析口径：投放周期为 2026-07-25 至 2026-08-23，对比周期为 2026-06-25 至 2026-07-24；行业数据来自同周期搜索查询截图的近30天环比。投放端仅按“搜索词”字段汇总；酸奶词仅统计低温自营、低温商仓，干噎酸奶包含“酸奶干噎”。</p>
  <details class="history-keyword" open>
    <summary>酸奶（低温自营、低温商仓）</summary>
    <div class="history-keyword-body">
      <section class="word-analysis-block"><h5>数据对比</h5><div class="compare-matrix compare-matrix--two-rows"><div>指标维度</div><div>行业数据</div><div>投放数据</div><div>流量变化</div><div>搜索人数 -2%~0%；搜索次数 +0%~+2%；点击人数 +0%~+2%；点击次数 -2%~0%；在线商品数 +13.00%</div><div>展现 78,334（+5.3%）；点击 3,902（-6.7%）；CTR 5.62%→4.98%（-0.64pct）</div><div>成交与效率变化</div><div>成交金额 +0%~+2%；成交单量 -4%~-2%；成交转化率 -2%~0%；点击率 +0%~+2%</div><div>花费 2,364.65（-7.7%）；GMV 18,498.71（+2.2%）；订单 444（-5.1%）；CPC 0.61→0.61（-1.0%）；CVR 11.19%→11.38%（+0.19pct）；ASP 38.68→41.66（+7.7%）；ROI 7.07→7.82（+10.7%）</div></div></section>
      <section class="word-analysis-block"><h5>判断</h5><ul><li>行业流量基本稳定但供给增加，投放展现增长、点击和 CTR 下滑，流量获取质量有所稀释。</li><li>投放订单降幅略弱于行业，但依靠 ASP 和 CVR 改善，GMV仍实现增长，ROI明显提升。</li></ul></section>
      <section class="word-analysis-block word-action"><h5>下一步动作</h5><ul><li>维持整体预算，不做粗放扩量，增量只投向高 CVR、高 ASP、高 ROI 组合。</li><li>优化高展现低点击词的创意和相关性，减少无效展现。</li></ul></section>
    </div>
  </details>
  <details class="history-keyword">
    <summary>干噎酸奶（低温商仓，含“酸奶干噎”）</summary>
    <div class="history-keyword-body">
      <section class="word-analysis-block"><h5>数据对比</h5><div class="compare-matrix compare-matrix--two-rows"><div>指标维度</div><div>行业数据</div><div>投放数据</div><div>流量变化</div><div>搜索人数 +10%~+12%；搜索次数 +12%~+14%；点击人数 +10%~+12%；点击次数 +12%~+14%；在线商品数 +9.31%</div><div>展现 87,526（+21.7%）；点击 6,895（+22.1%）；CTR 7.85%→7.88%（+0.03pct）</div><div>成交与效率变化</div><div>成交金额 +0%~+2%；成交单量 +10%~+12%；成交转化率 -2%~0%；点击率 +0%~+2%</div><div>花费 4,538.97（+22.3%）；GMV 21,437.14（-7.7%）；订单 486（-7.1%）；CPC 0.66→0.66（+0.1%）；CVR 9.26%→7.05%（-2.21pct）；ASP 44.40→44.11（-0.7%）；ROI 6.26→4.72（-24.5%）</div></div></section>
      <section class="word-analysis-block"><h5>判断</h5><ul><li>投放流量增幅明显高于行业，但成交方向完全背离行业：行业订单增长，投放订单和 GMV 下降。</li><li>核心问题不在流量获取，而在 CVR 下滑和成交承接，导致 ROI显著恶化。</li></ul></section>
      <section class="word-analysis-block word-action"><h5>下一步动作</h5><ul><li>暂不增加整体预算，压缩高点击低成交及低 CVR 词。</li><li>按“搜索词—商品”排查到手价、优惠表达、详情页和评价，待 CVR、GMV止跌后再测试增量。</li></ul></section>
    </div>
  </details>
  <details class="history-keyword">
    <summary>乐纯干噎酸奶（低温商仓）</summary>
    <div class="history-keyword-body">
      <section class="word-analysis-block"><h5>数据对比</h5><div class="compare-matrix compare-matrix--two-rows"><div>指标维度</div><div>行业数据</div><div>投放数据</div><div>流量变化</div><div>搜索人数、搜索次数、点击人数 -20%~-18%；点击次数 -18%~-16%；在线商品数 +9.13%</div><div>展现 7,691（-32.1%）；点击 1,360（-23.8%）；CTR 15.77%→17.68%（+1.92pct）</div><div>成交与效率变化</div><div>成交金额 -30%~-28%；成交单量 -28%~-26%；成交转化率 -4%~-2%；点击率 +4%~+6%</div><div>花费 923.25（-32.9%）；GMV 6,811.52（-34.1%）；订单 146（-31.5%）；CPC 0.77→0.68（-11.9%）；CVR 11.93%→10.74%（-1.20pct）；ASP 48.52→46.65（-3.9%）；ROI 7.51→7.38（-1.8%）</div></div></section>
      <section class="word-analysis-block"><h5>判断</h5><ul><li>行业需求收缩，投放同步收缩，但展现和花费降幅深于行业。</li><li>CTR、CPC表现改善，CVR降幅小于行业；但 ASP下降，导致 GMV降幅略差于行业，ROI基本持平。</li></ul></section>
      <section class="word-analysis-block word-action"><h5>下一步动作</h5><ul><li>维持低预算和精准投放，不恢复规模化扩量。</li><li>优先修复 ASP和商品成交承接，核查到手价、优惠、详情页及评价，待 GMV和 ASP止跌后再放量。</li></ul></section>
    </div>
  </details>
  <section class="history-overall"><h5>综合结论</h5><div class="summary-matrix"><div>关键词</div><div>当前状态</div><div>核心问题</div><div>投放建议</div><div>酸奶</div><div>GMV、ROI改善</div><div>CTR下降、订单偏弱</div><div>稳定规模，增量聚焦高效组合</div><div>干噎酸奶</div><div>流量增长但成交恶化</div><div>CVR、GMV、ROI下降</div><div>先修复转化，再测试增量</div><div>乐纯干噎酸奶</div><div>需求与投放同步收缩</div><div>ASP下降、GMV跑输行业</div><div>控预算止损，优先修复商品承接</div></div><p class="history-priority">整体优先级：先处理干噎酸奶的 CVR 和 ROI 下滑；其次修复乐纯干噎酸奶的 ASP 与 GMV承接；酸奶维持稳定投放并优化 CTR。</p></section>
  </div>`
}, {
  analysisDate: "2026-08-16",
  dataEnd: "2026-08-16",
  title: "三词行业与投放近30天对比",
  body: `<div class="history-analysis-body history-analysis-body--structured">
  <p class="history-method">分析口径：投放周期为 2026-07-18 至 2026-08-16，对比周期为 2026-06-18 至 2026-07-17；行业数据来自同周期搜索查询截图的近30天环比。投放端仅按“搜索词”字段汇总；酸奶词仅统计低温自营、低温商仓，干噎酸奶包含“酸奶干噎”。</p>
  <details class="history-keyword" open>
    <summary>酸奶（低温自营、低温商仓）</summary>
    <div class="history-keyword-body">
      <section class="word-analysis-block"><h5>数据对比</h5><div class="compare-matrix compare-matrix--two-rows"><div>指标维度</div><div>行业数据</div><div>投放数据</div><div>流量变化</div><div>搜索人数、搜索次数 +2%~+4%；点击人数 +4%~+6%、点击次数 +2%~+4%；在线商品数 +12.16%</div><div>展现 72,092（+5.8%）；点击 3,707（-6.2%）；CTR 5.80%→5.14%（-0.66pct）</div><div>成交与效率变化</div><div>成交金额 +0%~+2%；成交订单 +2%~+4%；成交转化率 -4%~-2%</div><div>花费 2,155.17（-11.9%）；GMV 17,277.52（-0.5%）；订单 416（-6.5%）；CPC 0.62→0.58；CVR 11.26%→11.22%（-0.04pct）；ASP 39.03→41.53；ROI 7.10→8.02（+12.9%）</div></div></section>
      <section class="word-analysis-block"><h5>判断</h5><ul><li>行业供给和搜索流量增长，投放展现同步提升但点击与 CTR 下滑；以更低花费基本守住 GMV，ROI 提升，成交承接总体稳定。</li><li>产品结构呈“一稳一增”：希腊大师装500g仍是主要成交承接，干噎酸奶100g是主要增量；希腊lite400g当前投产较高但规模偏小，暂以测试观察为主。</li></ul></section>
      <section class="word-analysis-block word-action"><h5>下一步动作</h5><ul><li>不做粗放扩量，按产品规格重分配预算：优先承接高 ROI、高 CVR 规格，压缩低效规格。</li><li>维持希腊大师装500g的核心承接，放大干噎酸奶100g的高效规格；希腊lite400g和新品仅小幅测试，观察转化稳定性后再扩量。</li></ul></section>
    </div>
  </details>
  <details class="history-keyword">
    <summary>干噎酸奶（低温商仓，含“酸奶干噎”）</summary>
    <div class="history-keyword-body">
      <section class="word-analysis-block"><h5>数据对比</h5><div class="compare-matrix compare-matrix--two-rows"><div>指标维度</div><div>行业数据</div><div>投放数据</div><div>流量变化</div><div>搜索人数 +26%~+28%；搜索次数 +24%~+26%；点击人数 +22%~+24%、点击次数 +20%~+22%；在线商品数 +9.20%</div><div>展现 84,237（+22.0%）；点击 6,807（+28.7%）；CTR 7.66%→8.08%（+0.43pct）</div><div>成交与效率变化</div><div>成交金额 +2%~+4%；成交订单 +8%~+10%；成交转化率 -14%~-12%</div><div>花费 4,141.87（+16.3%）；GMV 22,668.39（+1.8%）；订单 528（+8.2%）；CPC 0.67→0.61；CVR 9.23%→7.76%（-1.47pct）；ASP 45.62→42.93；ROI 6.25→5.47（-12.5%）</div></div></section>
      <section class="word-analysis-block"><h5>判断</h5><ul><li>行业需求和投放点击均增长，CTR、CPC 同步改善，流量获取没有问题。</li><li>订单增长与行业一致，但 GMV 增长有限；CVR、ASP、ROI 同步下滑，瓶颈在成交承接与价格/商品效率。</li></ul></section>
      <section class="word-analysis-block word-action"><h5>下一步动作</h5><ul><li>不扩大整体预算，保留高 ROI、高 CVR 的精准词和商品，小步测试增量。</li><li>按“搜索词—商品”筛选高点击低成交组合，优先处理到手价、优惠表达、详情页和评价；以 CVR、ASP 止跌作为扩大预算前提。</li></ul></section>
    </div>
  </details>
  <details class="history-keyword">
    <summary>乐纯干噎酸奶（低温商仓）</summary>
    <div class="history-keyword-body">
      <section class="word-analysis-block"><h5>数据对比</h5><div class="compare-matrix compare-matrix--two-rows"><div>指标维度</div><div>行业数据</div><div>投放数据</div><div>流量变化</div><div>搜索人数、搜索次数、点击人数 -20%~-18%；点击次数 -18%~-16%；点击率 +2%~+4%；在线商品数 -3.68%</div><div>展现 8,213（-26.2%）；点击 1,460（-18.2%）；CTR 16.04%→17.78%（+1.73pct）</div><div>成交与效率变化</div><div>成交金额 -36%~-34%；成交订单 -32%~-30%；成交转化率 -12%~-10%</div><div>花费 984.62（-25.3%）；GMV 7,146.69（-43.7%）；订单 154（-33.9%）；CPC 0.74→0.67；CVR 13.05%→10.55%（-2.51pct）；ASP 54.49→46.41；ROI 9.63→7.26（-24.7%）</div></div></section>
      <section class="word-analysis-block"><h5>判断</h5><ul><li>投放与行业需求均在收缩，CTR 上升、CPC 下降，点击获取效率未恶化。</li><li>GMV 降幅大于行业成交降幅，CVR、ASP、ROI 同步下降，核心问题是成交承接与商品价格力。</li></ul></section>
      <section class="word-analysis-block word-action"><h5>下一步动作</h5><ul><li>不扩大预算，保留品牌精准词及高 CVR、高 ASP、高 ROI 的词、商品和时段，继续控制低效流量。</li><li>优先核查到手价、优惠表达、商品详情页和评价反馈；CVR、ASP 未止跌前不恢复规模。</li></ul></section>
    </div>
  </details>
  <section class="history-overall"><h5>综合结论</h5><div class="summary-matrix"><div>关键词</div><div>当前状态</div><div>核心问题</div><div>投放建议</div><div>酸奶</div><div>降费保GMV，ROI提升</div><div>CTR下滑、产品规格分化</div><div>按产品重分预算，增量仅给高效规格</div><div>干噎酸奶</div><div>流量增长、GMV承接偏弱</div><div>CVR、ASP、ROI下滑</div><div>先修复成交和价格效率，再小步测试增量</div><div>乐纯干噎酸奶</div><div>需求与投放同步收缩</div><div>GMV、CVR、ASP降幅较大</div><div>控预算止损，先恢复成交承接</div></div><p class="history-priority">整体优先级：先修复乐纯干噎酸奶的 CVR 与 ASP；再解决干噎酸奶“流量增长但 GMV 承接偏弱”；酸奶维持稳定投放，并完成产品规格间的预算重分配。</p></section>
</div>`
}, {
  analysisDate: "2026-08-14",
  dataEnd: "2026-08-13",
  title: "三词行业与投放近30天对比",
  body: `<div class="history-analysis-body history-analysis-body--structured">
  <p class="history-method">分析口径：投放周期为 2026-07-15 至 2026-08-13，对比周期为 2026-06-15 至 2026-07-14；行业数据来自搜索查询截图的近30天环比。投放端仅统计搜索词字段，不含人群搜索溢价；酸奶词仅统计低温自营、低温商仓，干噎酸奶包含“酸奶干噎”。</p>
  <details class="history-keyword" open>
    <summary>酸奶（低温自营、低温商仓）</summary>
    <div class="history-keyword-body">
      <section class="word-analysis-block"><h5>数据对比</h5><div class="compare-matrix compare-matrix--two-rows"><div>指标维度</div><div>行业数据</div><div>投放数据</div><div>流量变化</div><div>搜索/点击人数 +0%~2%；搜索/点击次数 -2%~0%；在线商品数 +9.05%</div><div>展现 72,607（+11.8%）；点击 3,789（+0.8%）；CTR 5.8%→5.2%（-0.6pct）</div><div>成交与效率变化</div><div>成交金额 -6%~-4%；成交订单 -2%~0%；成交转化率 -4%~-2%</div><div>花费 2,191.84（-6.3%）；GMV 17,292.50（+6.3%）；订单 428（+3.6%）；CPC 0.62→0.58；CVR 11.0%→11.3%（+0.3pct）；ASP 39.38→40.40；ROI 6.96→7.89（+13.4%）</div></div></section>
      <section class="word-analysis-block"><h5>判断</h5><ul><li>行业成交走弱、供给增加，但投放以更低花费实现 GMV、订单和转化率同步增长，承接效率优于行业。</li><li>CTR 下滑说明新增展现的点击效率有所稀释；但 CPC 降低、CVR 和 ASP 上升，当前核心不是转化问题。</li></ul></section>
      <section class="word-analysis-block word-action"><h5>下一步动作</h5><ul><li>维持整体预算，增量只投向高 ROI、高 CVR 的词、商品和时段。</li><li>对高展现低 CTR 的搜索词优化相关性与创意表达，避免用泛流量继续拉高展现。</li></ul></section>
    </div>
  </details>
  <details class="history-keyword">
    <summary>干噎酸奶（低温商仓，含“酸奶干噎”）</summary>
    <div class="history-keyword-body">
      <section class="word-analysis-block"><h5>数据对比</h5><div class="compare-matrix compare-matrix--two-rows"><div>指标维度</div><div>行业数据</div><div>投放数据</div><div>流量变化</div><div>搜索人数 +28%~30%；搜索次数 +26%~28%；点击人数 +26%~28%；点击次数 +22%~24%；在线商品数 +11.17%</div><div>展现 83,743（+22.4%）；点击 6,782（+29.6%）；CTR 7.6%→8.1%（+0.4pct）</div><div>成交与效率变化</div><div>成交金额 +0%~2%；成交订单 +10%~12%；成交转化率 -14%~-12%</div><div>花费 4,084.26（+14.8%）；GMV 22,840.13（+0.2%）；订单 543（+11.3%）；CPC 0.68→0.60；CVR 9.3%→8.0%（-1.3pct）；ASP 46.70→42.06；ROI 6.40→5.59（-12.7%）</div></div></section>
      <section class="word-analysis-block"><h5>判断</h5><ul><li>行业需求增长，投放点击增长、CTR 和 CPC 均改善，流量获取本身没有问题。</li><li>订单增长与行业方向一致，但 GMV 基本持平，主要由 CVR 和 ASP 同步下滑造成；当前瓶颈是成交承接与价格/商品效率。</li></ul></section>
      <section class="word-analysis-block word-action"><h5>下一步动作</h5><ul><li>不做整体粗放扩量；保留高 ROI、高 CVR 的精准词，小步测试可转化词的增量。</li><li>按“搜索词—商品”筛选高点击低成交组合，优先处理主推 SKU 到手价、优惠机制、详情页和评价；以 CVR、ASP 止跌作为扩大预算前提。</li></ul></section>
    </div>
  </details>
  <details class="history-keyword">
    <summary>乐纯干噎酸奶（低温商仓）</summary>
    <div class="history-keyword-body">
      <section class="word-analysis-block"><h5>数据对比</h5><div class="compare-matrix compare-matrix--two-rows"><div>指标维度</div><div>行业数据</div><div>投放数据</div><div>流量变化</div><div>搜索/点击人数 -18%~-16%；搜索/点击次数 -16%~-14%；点击率 +0%~2%；在线商品数基本持平</div><div>展现 8,894（-16.8%）；点击 1,528（-13.7%）；CTR 16.6%→17.2%（+0.6pct）</div><div>成交与效率变化</div><div>成交金额、成交订单 -30%~-28%；成交转化率 -12%~-10%</div><div>花费 1,026.52（-22.0%）；GMV 7,324.41（-43.8%）；订单 157（-35.1%）；CPC 0.74→0.67；CVR 13.7%→10.3%（-3.4pct）；ASP 53.83→46.65；ROI 9.90→7.14（-27.9%）</div></div></section>
      <section class="word-analysis-block"><h5>判断</h5><ul><li>投放与行业需求均处于收缩阶段，CTR 上升、CPC 下降，点击获取效率未恶化。</li><li>投放 GMV 降幅大于行业成交降幅，且 CVR、ASP、ROI 同步下降，问题集中在成交承接和商品价格力。</li></ul></section>
      <section class="word-analysis-block word-action"><h5>下一步动作</h5><ul><li>不扩大预算，保留品牌精准词及高 CVR、高 ASP、高 ROI 的词、商品与时段，继续收缩低效流量。</li><li>优先核查到手价、优惠表达、商品详情页和评价反馈；CVR、ASP 未止跌前不恢复规模。</li></ul></section>
    </div>
  </details>
  <section class="history-overall"><h5>综合结论</h5><div class="summary-matrix"><div>关键词</div><div>当前状态</div><div>核心问题</div><div>投放建议</div><div>酸奶</div><div>投放承接优于行业</div><div>CTR 下滑</div><div>稳定规模，定向增加高效流量</div><div>干噎酸奶</div><div>流量获取改善、GMV承接不足</div><div>CVR、ASP 下滑</div><div>先修复成交和价格效率，再小步测试增量</div><div>乐纯干噎酸奶</div><div>行业与投放同步收缩</div><div>GMV、CVR、ASP 降幅较大</div><div>控预算止损，先恢复成交承接</div></div><p class="history-priority">整体优先级：先修复乐纯干噎酸奶的 CVR 与 ASP；再解决干噎酸奶“点击增长但 GMV 未增长”；酸奶维持投放，并把增量限定在高效组合。</p></section>
</div>`
}];
/* 已删除：2026-08-14 归档分析，待用户确认新版结论后再新增。
const REMOVED_HISTORICAL_ANALYSES = [{
  analysisDate: "2026-08-14",
  dataEnd: "2026-08-13",
  title: "三词行业与投放近30天对比，以及酸奶词分产品下探",
  body: `<div class="history-analysis-body">
    <p class="history-method">分析口径：投放周期为 2026-07-15 至 2026-08-13，对比周期为 2026-06-15 至 2026-07-14；行业数据来自搜索查询截图中的近30天环比；投放端仅统计纯关键词数据，不含人群搜索溢价。</p>
    <details class="history-keyword" open><summary>酸奶</summary><div class="history-keyword-body"><p class="history-compare-label">数据对比</p><table class="history-compare-table"><thead><tr><th>数据来源</th><th>流量</th><th>成交</th><th>效率</th></tr></thead><tbody><tr><th>行业数据</th><td>搜索人数、点击人数基本持平</td><td>成交金额 -4%~-6%，成交转化率 -2%~-4%，在线商品数 +9.05%</td><td>—</td></tr><tr><th>投放数据</th><td>展现 +26.6%，点击 +25.0%</td><td>GMV +6.5%，CVR 9.9% → 8.5%</td><td>花费 +7.9%，CPC 0.55 → 0.48，ROI 7.21 → 7.11</td></tr></tbody></table><p class="history-judgment"><strong>判断：</strong>投放扩大了有效覆盖且点击成本下降，承接住了行业需求；但供给竞争加剧、转化率下滑，限制了流量向GMV的转化。</p><p class="history-action"><strong>行动：</strong>维持酸奶词整体规模，优先保留低CPC、高ROI产品和计划；对高展现低CVR的时段、地域、计划做降价或收缩，避免只扩流量不扩产出。</p><details class="history-drilldown"><summary>下探分析：酸奶词分产品</summary><p>放量优先级：①希腊大师装500g优先放量，本期花费2,403、GMV约1.8万、ROI 7.62，近15天花费上涨14.6%、GMV上涨20.1%、订单上涨23.7%，最适合承接酸奶词增量；②宝宝酸奶50g*14先优化后定向加量，本期GMV上涨16.8%、ROI由4.61升至5.26，但近15天花费上涨18.9%而GMV基本持平，需先修复CVR；③果味礼盒、宝宝酸奶50g*3、干噎酸奶100g及蔬果系列暂不放量，先处理CVR、ROI或GMV下滑问题。</p></details></div></details>
    <details class="history-keyword"><summary>干噎酸奶</summary><div class="history-keyword-body"><p class="history-compare-label">数据对比</p><table class="history-compare-table"><thead><tr><th>数据来源</th><th>流量</th><th>成交</th><th>效率</th></tr></thead><tbody><tr><th>行业数据</th><td>搜索人数、点击人数 +26%~30%</td><td>成交金额 +0%~2%，成交量 +10%~12%，成交转化率 -12%~-14%，在线商品数 +11.17%</td><td>—</td></tr><tr><th>投放数据</th><td>展现 +17.0%，点击 +17.6%</td><td>GMV -5.6%，订单 +0.9%，CVR 7.2% → 6.2%，ASP 50.69 → 47.47</td><td>花费 +21.1%，CPC 0.77 → 0.79，ROI 4.73 → 3.69</td></tr></tbody></table><p class="history-judgment"><strong>判断：</strong>投放增幅低于行业流量增幅，且花费增幅高于点击增幅，CPC由0.77升至0.79；CVR和ASP同步下降，新增流量没有形成有效成交。</p><p class="history-action"><strong>行动：</strong>先修复转化和价格力，再争取行业增量；优先检查高流量词排名、预算断档、优惠到手价、落地页和评价，精准词小步提量，低CVR词控制出价。</p></div></details>
    <details class="history-keyword"><summary>乐纯干噎酸奶</summary><div class="history-keyword-body"><p class="history-compare-label">数据对比</p><table class="history-compare-table"><thead><tr><th>数据来源</th><th>流量</th><th>成交</th><th>效率</th></tr></thead><tbody><tr><th>行业数据</th><td>搜索人数、点击人数 -16%~-18%，点击率基本持平</td><td>成交金额、成交量 -28%~-30%，成交转化率 -10%~-12%，在线商品数基本不变</td><td>—</td></tr><tr><th>投放数据</th><td>展现 -26.6%，点击 -17.5%，CTR 16.1% → 18.2%</td><td>GMV -44.7%，CVR 10.5% → 9.4%，ASP 61.91 → 46.40</td><td>花费 -21.1%，CPC 0.82 → 0.78，ROI 7.93 → 5.56</td></tr></tbody></table><p class="history-judgment"><strong>判断：</strong>投放流量收缩与行业趋势一致，但GMV跌幅明显跑输行业，主要由CVR和ASP双降造成；点击质量未明显恶化，问题更偏向成交承接、价格和商品竞争力。</p><p class="history-action"><strong>行动：</strong>不盲目扩量，保留高意向精准词；重点核查到手价、优惠、库存、评价和落地页，待CVR与ASP止跌后再恢复预算。</p></div></details>
    <section class="history-overall"><h5>综合结论</h5><p>三个词的核心差异在于：酸奶具备扩量基础，当前应以控低效、稳CVR为主；干噎酸奶处于行业有流量但投放承接不足的阶段，应先修复CVR、ASP和价格竞争力，再逐步放量；乐纯干噎酸奶与行业需求同步收缩，但投放GMV跌幅更大，应先收敛预算、修复商品成交承接，不宜直接扩量。整体策略为“酸奶稳中放、干噎先优化、乐纯先止损”，后续以CVR和ASP是否止跌作为恢复投放规模的主要判断条件。</p></section>
  </div>`
}];
*/

const colors = { spend: "#5f897b", gmv: "#8fb9ad", impressions: "#7187aa", cvr: "#9b5f8f", ctr: "#456b9f" };
/* 已删除：旧版 2026-08-14 归档的覆盖内容。
// Keep the archive entry editorial and stable: it records the reviewed 30-day
// comparison rather than recalculating the conclusions from changing source ranges.
HISTORICAL_ANALYSES[0].body = `<div class="history-analysis-body history-analysis-body--structured">
  <p class="history-method">分析口径：投放周期为 2026-07-15 至 2026-08-13，对比周期为 2026-06-15 至 2026-07-14；行业数据来自搜索查询截图的近30天环比。投放端仅统计纯关键词数据，不含人群搜索溢价；酸奶词仅统计低温自营、低温商仓。</p>
  <details class="history-keyword" open>
    <summary>酸奶（低温自营、低温商仓）</summary>
    <div class="history-keyword-body">
      <section class="word-analysis-block"><h5>数据对比</h5><div class="compare-matrix compare-matrix--two-rows"><div>指标维度</div><div>行业数据</div><div>投放数据</div><div>流量变化</div><div>搜索人数、点击人数 +0%~2%；搜索次数、点击次数 -2%~0%；在线商品数 +9.05%</div><div>展现 +26.6%，点击 +25.0%，CTR 5.9%→5.8%（-0.1pct）</div><div>成交与效率变化</div><div>成交金额 -6%~-4%，成交订单 -2%~0%，成交转化率 -4%~-2%</div><div>花费 +7.9%，GMV +6.5%，订单 +7.4%；CPC 0.55→0.48，CVR 9.9%→8.5%（-1.4pct），ASP 40.19→39.86，ROI 7.21→7.11</div></div></section>
      <section class="word-analysis-block"><h5>判断</h5><ul><li>行业需求基本持平、成交走弱且供给增加；投放端以较低 CPC 获取了显著流量增量，GMV 与订单仍实现增长，整体承接优于行业。</li><li>CVR 下滑是主要效率压力，新增流量的成交质量下降；ROI 暂仅小幅回落，尚可维持投放规模。</li></ul></section>
      <section class="word-analysis-block word-action"><h5>下一步动作</h5><ul><li>维持预算规模，优先保留低 CPC、高 ROI 的词和计划；不以单纯扩量为目标。</li><li>按词、商品、时段定位高展现低 CVR 组合，收缩低效出价；优先优化到手价、优惠表达和落地页成交承接。</li></ul></section>
    </div>
  </details>
  <details class="history-keyword">
    <summary>干噎酸奶（低温商仓）</summary>
    <div class="history-keyword-body">
      <section class="word-analysis-block"><h5>数据对比</h5><div class="compare-matrix compare-matrix--two-rows"><div>指标维度</div><div>行业数据</div><div>投放数据</div><div>流量变化</div><div>搜索人数 +28%~30%，搜索次数 +26%~28%，点击人数 +26%~28%，点击次数 +22%~24%，在线商品数 +11.17%</div><div>展现 +17.0%，点击 +17.6%；增幅低于行业流量增幅</div><div>成交与效率变化</div><div>成交金额 +0%~2%，成交订单 +10%~12%，成交转化率 -14%~-12%</div><div>花费 +21.1%，GMV -5.6%，订单 +0.9%；CPC 0.77→0.79，CVR 7.2%→6.2%，ASP 50.69→47.47，ROI 4.73→3.69</div></div></section>
      <section class="word-analysis-block"><h5>判断</h5><ul><li>行业流量增幅明显高于投放侧，当前未充分承接需求增量；花费增长快于点击，CPC 也小幅上升。</li><li>CVR、ASP 同步下降，导致订单基本持平但 GMV 转负；问题在成交承接与价格/商品效率，不是单纯曝光不足。</li></ul></section>
      <section class="word-analysis-block word-action"><h5>下一步动作</h5><ul><li>暂不扩大整体预算。保留高 ROI、高 CVR 精准词，小步测试增量；对低 CVR、高花费词降价、限额或暂停。</li><li>按词—商品维度筛选高点击低成交组合，优先优化主推 SKU 的到手价、优惠机制、评价与落地页；待 CVR、ASP 止跌后再争取行业增量。</li></ul></section>
    </div>
  </details>
  <details class="history-keyword">
    <summary>乐纯干噎酸奶（低温商仓）</summary>
    <div class="history-keyword-body">
      <section class="word-analysis-block"><h5>数据对比</h5><div class="compare-matrix compare-matrix--two-rows"><div>指标维度</div><div>行业数据</div><div>投放数据</div><div>流量变化</div><div>搜索人数、点击人数 -18%~-16%；搜索次数、点击次数 -16%~-14%；点击率 +0%~2%；在线商品数持平</div><div>展现 -26.6%，点击 -17.5%，CTR 16.1%→18.2%（+2.0pct）</div><div>成交与效率变化</div><div>成交金额、成交订单 -30%~-28%，成交转化率 -12%~-10%</div><div>花费 -21.1%，GMV -44.7%，订单 -26.2%；CPC 0.82→0.78，CVR 10.5%→9.4%（-1.1pct），ASP 61.91→46.40，ROI 7.93→5.56</div></div></section>
      <section class="word-analysis-block"><h5>判断</h5><ul><li>投放流量收缩与行业需求下行方向一致；CTR 上升、CPC 下降，点击获取效率未恶化。</li><li>GMV 跌幅显著大于行业成交跌幅，主要由 CVR 与 ASP 双降造成，成交承接弱于行业。</li></ul></section>
      <section class="word-analysis-block word-action"><h5>下一步动作</h5><ul><li>不扩大预算，保留品牌精准词及高 CVR、高 ASP、高 ROI 的词、商品和时段，继续控制低效流量。</li><li>优先修复价格与成交承接：核查到手价、优惠表达、商品详情页和评价反馈；以 CVR、ASP 止跌作为恢复预算的前提。</li></ul></section>
    </div>
  </details>
  <section class="history-overall"><h5>综合结论</h5><div class="summary-matrix"><div>关键词</div><div>当前状态</div><div>核心问题</div><div>投放建议</div><div>酸奶</div><div>投放承接优于行业</div><div>CVR 下滑</div><div>稳定规模，收缩低 CVR 流量并优化成交</div><div>干噎酸奶</div><div>未承接行业流量增量</div><div>CVR、ASP 下滑，GMV 转负</div><div>先修复成交与价格效率，再小步测试增量</div><div>乐纯干噎酸奶</div><div>GMV 跑输行业</div><div>CVR、ASP 双降</div><div>控预算、保留高效精准流量，先恢复成交承接</div></div><p class="history-priority">整体优先级：先止损乐纯干噎酸奶的 ASP、CVR 下滑；再解决干噎酸奶的流量增量承接；酸奶维持稳定投放并聚焦 CVR 优化。</p></section>
</div>`;
*/
const state = { data: null, month: ["全部月份"], startDate: "", endDate: "" };
const bindings = {};

function hidePageLoading() {
  document.getElementById("pageLoading")?.classList.add("is-hidden");
}
function showPageLoadingError(message) {
  const el = document.getElementById("pageLoading");
  if (!el) {
    document.body.innerHTML = `<main class="core-shell"><section class="core-section"><h1>数据加载失败</h1><p>${esc(message)}</p></section></main>`;
    return;
  }
  el.classList.remove("is-hidden");
  el.innerHTML = `<div class="page-loading-card"><strong>数据加载失败</strong><span>${esc(message)}</span></div>`;
}
fetchCoreKeywordSource().then((data) => { state.data = data; init(); render(); hidePageLoading(); }).catch((error) => { showPageLoadingError(error.message); });

function init() {
  const rows = coreKeywordRows();
  const month = monthOptions(rows).at(-1) || "";
  setRange(month, rows);
  fillSelect("monthFilter", ["全部月份", ...monthOptions(rows)]);
  setMultiSelect("monthFilter", "全部月份", (values) => { state.month = values; const months = selectedValues(values, "全部月份"); if (!months.length) setRange("", rows); else { const ranges = months.map((m) => monthRange(rows, m)); state.startDate = ranges.map((r) => r.start).filter(Boolean).sort()[0]; state.endDate = ranges.map((r) => r.end).filter(Boolean).sort().at(-1); } syncDates(); render(); });
  document.getElementById("startDateFilter").addEventListener("change", (event) => { state.startDate = event.target.value || state.startDate; if (state.startDate > state.endDate) state.endDate = state.startDate; syncDates(); render(); });
  document.getElementById("endDateFilter").addEventListener("change", (event) => { state.endDate = event.target.value || state.endDate; if (state.endDate < state.startDate) state.startDate = state.endDate; syncDates(); render(); });
  document.getElementById("resetFilters").addEventListener("click", () => { state.month = [month || "全部月份"]; syncSelect("monthFilter", state.month); setRange(month, rows); render(); });
  document.getElementById("exportImage").addEventListener("click", exportImage);
}

function setRange(month, rows) { const range = month ? monthRange(rows, month) : { start: state.data.meta.period["开始日期"], end: state.data.meta.period["结束日期"] }; state.startDate = range.start; state.endDate = range.end; syncDates(); }
function syncDates() { document.getElementById("startDateFilter").value = state.startDate; document.getElementById("endDateFilter").value = state.endDate; }

function render() {
  const currentRange = trailingRange(state.endDate, 30);
  const priorRange = priorRangeOf(currentRange);
  const mtdRange = { start: state.startDate, end: state.endDate };
  const priorMtdRange = priorRangeOf(mtdRange);
  document.getElementById("periodText").textContent = `MTD统计：${mtdRange.start} 至 ${mtdRange.end}；近30天趋势：${currentRange.start} 至 ${currentRange.end}`;
  const allKeywordAds = rangeRows(coreKeywordRows());
  const ads = allKeywordAds.filter((row) => CORE_KEYWORDS.some((keyword) => isKeywordRow(keyword, row)));
  const allPriorKeywordAds = rangeRows(coreKeywordRows(), priorMtdRange);
  const priorAds = allPriorKeywordAds.filter((row) => CORE_KEYWORDS.some((keyword) => isKeywordRow(keyword, row)));
  document.getElementById("summary").innerHTML = `<h3>一、关键词数据明细</h3><p class="analysis-intro">MTD取数：${mtdRange.start} 至 ${mtdRange.end}；环比对比紧邻此前同等天数：${priorMtdRange.start} 至 ${priorMtdRange.end}。近30天趋势取数：${currentRange.start} 至 ${currentRange.end}，对比：${priorRange.start} 至 ${priorRange.end}。</p><div class="keyword-analysis-grid">${CORE_KEYWORDS.map((keyword, index) => analysisCard(keyword, index, ads, priorAds, allKeywordAds, allPriorKeywordAds, mtdRange, priorMtdRange)).join("")}</div>`;
  CORE_KEYWORDS.forEach((keyword, index) => {
    const dailyRows = aggregate(rangeRows(coreKeywordRows(), currentRange).filter((row) => isKeywordRow(keyword, row)));
    const priorDailyRows = aggregate(rangeRows(coreKeywordRows(), priorRange).filter((row) => isKeywordRow(keyword, row)));
    renderChart(`keywordTrend${index}`, keyword, dailyRows, priorDailyRows);
  });
  renderHistoricalAnalyses();
}

function renderHistoricalAnalyses() {
  const el = document.getElementById("analysisHistory");
  if (!el) return;
  el.innerHTML = `<div class="section-heading history-heading"><div><p class="eyebrow">ARCHIVE</p><h2>二、历史分析总览</h2></div><span class="history-hint">按分析日期归档，点击展开查看完整内容</span></div><div class="history-list">${HISTORICAL_ANALYSES.map((item) => `<details class="history-item"><summary><span class="history-toggle" aria-hidden="true"></span><span class="history-date">${item.analysisDate}</span><span class="history-title">${item.title}</span><span class="history-end">数据截至 ${item.dataEnd}</span></summary>${item.body}</details>`).join("")}</div>`;
}

function analysisCard(keyword, index, ads, priorAds, allKeywordAds, allPriorKeywordAds, mtdRange, priorMtdRange) {
  const currentAd = rates(sum(ads.filter((row) => isKeywordRow(keyword, row))));
  const priorAd = rates(sum(priorAds.filter((row) => isKeywordRow(keyword, row))));
  // Share uses every search-term row in the selected stores, rather than only
  // the monitored terms, so it reflects the term's true spend weight.
  currentAd.消耗占比 = spendShare(currentAd.花费, keyword, mtdRange);
  priorAd.消耗占比 = spendShare(priorAd.花费, keyword, priorMtdRange);
  const source = [["展现", "展现", "count"], ["点击", "点击", "count"], ["消耗", "花费", "money"], ["成交量", "订单", "count"], ["成交金额", "GMV", "money"]];
  const calculated = [["点击率", "CTR", "rate"], ["转化率", "CVR", "rate"], ["CPC", "CPC", "number"], ["ROI", "ROI", "number"], ["消耗占比<span class=\"metric-scope\">所属店铺所有搜索词</span>", "消耗占比", "rate"]];
  const adHtml = metricCards([...source, ...calculated], currentAd, priorAd);
  return `<article class="keyword-analysis-card"><h4>${esc(keywordLabel(keyword))}</h4><div class="metric-groups metric-groups-ads-only"><section><h5>本月累计投放数据（MTD）</h5>${adHtml}</section></div><div id="keywordTrend${index}" class="keyword-trend-card" aria-label="${esc(keywordLabel(keyword))}投放趋势"></div></article>`;
}

function toneClass(text, key = "") { const value = String(text || ""); if (key === "CPC") return value.includes("+") ? "delta-cpc-up" : value.includes("-") ? "delta-cpc-down" : "delta-neutral"; return value.includes("-") ? "delta-bad" : value.includes("+") ? "delta-good" : "delta-neutral"; }
function metrics(definitions, current, prior, showZero) { return `<dl class="metric-list">${definitions.map(([label, key, type]) => { const value = Number(current[key] || 0); const present = showZero || current.days; const change = present ? delta(value, Number(prior[key] || 0), type) : ""; return `<div><dt>${label}</dt><dd>${present ? valueLabel(value, type) : "-"}<small class="${toneClass(change, key)}">${change}</small></dd></div>`; }).join("")}</dl>`; }
function metricCards(definitions, current, prior) { const cards = definitions.map(([label, key, type]) => { const value = Number(current[key] || 0); const scopeMatch = label.match(/<span class="metric-scope">(.*?)<\/span>/); const title = label.replace(/<span class="metric-scope">.*?<\/span>/, ""); const scope = scopeMatch ? `<span class="metric-scope">${scopeMatch[1]}</span>` : ""; const change = delta(value, Number(prior[key] || 0), type); return `<div class="ad-metric-card"><dt>${title}</dt><dd>${valueLabel(value, type)}<small class="${toneClass(change, key)}">${change}</small>${scope}</dd></div>`; }).join(""); return `<dl class="ad-card-grid ad-card-grid-all">${cards}</dl>`; }
function aggregateIndustry(rows) { if (!rows.length) return null; const definitions = [["搜索人数", "count"], ["搜索次数", "count"], ["点击人数", "count"], ["点击次数", "count"], ["成交金额", "money"], ["在线商品数量", "count"], ["点击率", "rate"], ["成交转化率", "rate"]]; const output = {}; definitions.forEach(([key, type]) => { const ranges = rows.map((row) => bucketRange(row[key], type)).filter(Boolean); if (!ranges.length) return; const low = ranges.reduce((total, range) => total + range.low, 0); const high = ranges.reduce((total, range) => total + range.high, 0); output[key] = type === "rate" ? rangeText(Math.min(...ranges.map((range) => range.low)), Math.max(...ranges.map((range) => range.high)), type) : rangeText(low, high, type); }); return Object.keys(output).length ? output : null; }
function industryCards(definitions, row, prior) { return `<dl class="industry-card-grid">${definitions.map(([label, key, type]) => { const change = industryDelta(row[key], prior?.[key], type); return `<div class="industry-metric-card"><dt>${label}</dt><dd>${esc(row[key] || "-")}<small class="${toneClass(change)}">${change}</small></dd></div>`; }).join("")}</dl>`; }
function industryDelta(current, prior, type) { const now = bucketRange(current, type), before = bucketRange(prior, type); if (!now || !before) return "环比 -"; if (type === "rate") { const low = (now.low - before.high) * 100, high = (now.high - before.low) * 100; return `环比 ${rangeLabel(low, high, "pct")}`; } const low = now.low / before.high - 1, high = now.high / before.low - 1; return `环比 ${rangeLabel(low * 100, high * 100, "%")}`; }
function bucketRange(value, type) { const text = clean(value).replaceAll(",", "").replaceAll("，", ""); if (!text) return null; const values = [...text.matchAll(/\d+(?:\.\d+)?/g)].map((match) => Number(match[0])); if (!values.length) return null; const multiplier = text.includes("万") ? 10000 : 1; const factor = type === "rate" || text.includes("%") ? 0.01 : multiplier; const low = values[0] * factor, high = (values[1] ?? values[0]) * factor; return low > 0 && high > 0 ? { low, high } : null; }
function rangeLabel(low, high, suffix) { const sign = (value) => `${value > 0 ? "+" : ""}${value.toFixed(1)}`; return Math.abs(low - high) < 0.05 ? `${sign((low + high) / 2)}${suffix}` : `${sign(low)}~${sign(high)}${suffix}`; }
function rangeText(low, high, type) { if (type === "rate") return `${(low * 100).toFixed(1).replace(/\.0$/, "")}%~${(high * 100).toFixed(1).replace(/\.0$/, "")}%`; const format = (value) => value >= 10000 ? `${(value / 10000).toFixed(1).replace(/\.0$/, "")}万` : value >= 1000 ? `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K` : `${Math.round(value)}`; return Math.abs(low - high) < .5 ? format(low) : `${format(low)}~${format(high)}`; }
function sum(rows) { return rows.reduce((out, row) => { ["展现", "点击", "花费", "订单", "GMV"].forEach((key) => out[key] += Number(row[key] || 0)); out.days += 1; return out; }, { 展现: 0, 点击: 0, 花费: 0, 订单: 0, GMV: 0, days: 0 }); }
function rates(row) { row.CTR = row.展现 ? row.点击 / row.展现 : 0; row.CPC = row.点击 ? row.花费 / row.点击 : 0; row.CVR = row.点击 ? row.订单 / row.点击 : 0; row.ROI = row.花费 ? row.GMV / row.花费 : 0; return row; }
function coreKeywordTotals() { return state.data.core_keyword_totals || []; }
function spendShare(keywordSpend, keyword, range) { const stores = KEYWORD_STORE_SCOPE[keyword] || []; const total = rangeRows(coreKeywordTotals(), range).filter((row) => !stores.length || stores.includes(clean(row["店铺"]))).reduce((sum, row) => sum + Number(row["花费"] || 0), 0); return total ? keywordSpend / total : 0; }
function aggregate(rows) { const groups = new Map(); rows.forEach((row) => { const date = row["日期"]; if (!groups.has(date)) groups.set(date, { 日期: date, 展现: 0, 点击: 0, 花费: 0, 订单: 0, GMV: 0 }); const out = groups.get(date); ["展现", "点击", "花费", "订单", "GMV"].forEach((key) => out[key] += Number(row[key] || 0)); }); return [...groups.values()].sort((a, b) => String(a["日期"]).localeCompare(String(b["日期"]))).map(rates); }
function rangeRows(rows, range = { start: state.startDate, end: state.endDate }) { return (rows || []).filter((row) => row["日期"] >= range.start && row["日期"] <= range.end); }
function priorRangeOf(range) { const start = new Date(`${range.start}T00:00:00`); const end = new Date(`${range.end}T00:00:00`); const days = Math.max(1, Math.round((end - start) / 86400000) + 1); const priorEnd = new Date(start); priorEnd.setDate(priorEnd.getDate() - 1); const priorStart = new Date(priorEnd); priorStart.setDate(priorStart.getDate() - days + 1); return { start: iso(priorStart), end: iso(priorEnd) }; }
function trailingRange(endDate, days) { const end = new Date(`${endDate}T00:00:00`); const start = new Date(end); start.setDate(start.getDate() - Math.max(1, days) + 1); return { start: iso(start), end: endDate }; }
function valueLabel(value, type) { if (type === "rate") return pct(value); if (type === "number") return value.toFixed(2); return fmt(value); }
function delta(value, prior, type) { if (!prior) return "环比 -"; if (type === "rate") { const change = (value - prior) * 100; return `环比 ${change >= 0 ? "+" : ""}${change.toFixed(1)}pct`; } const change = (value - prior) / Math.abs(prior) * 100; return `环比 ${change >= 0 ? "+" : ""}${change.toFixed(1)}%`; }

function trendSummary(rows, priorRows) {
  const keys = { impressions: "\u5c55\u73b0", clicks: "\u70b9\u51fb", spend: "\u82b1\u8d39", orders: "\u8ba2\u5355", gmv: "GMV" };
  const current = rates(sum(rows));
  const prior = rates(sum(priorRows));
  const compare = (key, type) => {
    const now = Number(current[key] || 0), before = Number(prior[key] || 0);
    if (!before) return "-";
    if (type === "rate") return `${now - before >= 0 ? "+" : ""}${((now - before) * 100).toFixed(1)}pct`;
    const change = (now - before) / Math.abs(before) * 100;
    return `${change >= 0 ? "+" : ""}${change.toFixed(1)}%`;
  };
  const item = (label, value, change) => `<div class="trend-summary-item"><span>${label}</span><b>${value}</b><em class="${toneClass(change, label)}">（${change}）</em></div>`;
  const flow = `<strong>投放流量变化</strong><div class="trend-summary-list">${item("展现", fmt(current[keys.impressions]), compare(keys.impressions))}${item("点击", fmt(current[keys.clicks]), compare(keys.clicks))}${item("CTR", pct(current.CTR), compare("CTR", "rate"))}${item("CPC", Number(current.CPC || 0).toFixed(2), compare("CPC"))}</div>`;
  const effect = `<strong>投放效果变化</strong><div class="trend-summary-list">${item("消耗", fmt(current[keys.spend]), compare(keys.spend))}${item("成交", fmt(current[keys.orders]), compare(keys.orders))}${item("GMV", fmt(current[keys.gmv]), compare(keys.gmv))}${item("CVR", pct(current.CVR), compare("CVR", "rate"))}${item("ROI", Number(current.ROI || 0).toFixed(2), compare("ROI"))}</div>`;
  return `<h5>近30天趋势分析</h5><section>${flow}</section><section>${effect}</section>`;
}

function renderChart(id, keyword, rows, priorRows = []) {
  const el = document.getElementById(id);
  if (!rows.length) { el.innerHTML = `<p class="filter-note">近30日暂无${esc(keyword)}的投放趋势数据。</p>`; return; }
  const w = 1800, h = 650, p = { top: 32, right: 22, bottom: 54, left: 68 }, pw = w - p.left - p.right;
  const lineY = 34, lineH = 76, barH = 86, barRows = [{ key: "花费", label: "消耗", y: 212, max: Math.max(1, ...rows.map((r) => r["花费"])), color: colors.spend }, { key: "展现", label: "展现", y: 364, max: Math.max(1, ...rows.map((r) => r["展现"])), color: colors.impressions }, { key: "点击", label: "点击", y: 516, max: Math.max(1, ...rows.map((r) => r["点击"])), color: "#b38b69" }];
  const step = pw / rows.length, bw = Math.max(11, Math.min(22, step * .42)), maxCtr = Math.max(.01, ...rows.map((r) => r.CTR)), maxCvr = Math.max(.01, ...rows.map((r) => r.CVR));
  const x = (i) => p.left + i * step + step / 2;
  const bars = barRows.map(({ key, y, max, color }) => rows.map((r, i) => { const height = Number(r[key] || 0) / max * barH; const labelY = y + barH - height - 6; return `<rect x="${x(i) - bw / 2}" y="${y + barH - height}" width="${bw}" height="${height}" rx="5" fill="${color}"/><text class="trend-value" x="${x(i)}" y="${labelY}" text-anchor="middle">${chartValue(r[key])}</text>`; }).join("")).join("");
  const rowLabels = barRows.map(({ label, y }) => `<text class="axis-label" x="${p.left}" y="${y - 20}">${label}</text><line x1="${p.left}" x2="${w - p.right}" y1="${y + barH}" y2="${y + barH}" stroke="#eef3f0"/>`).join("");
  const line = (key, max) => rows.map((r, i) => `${i ? "L" : "M"} ${x(i)} ${lineY + lineH - Number(r[key] || 0) / max * lineH}`).join(" ");
  const rateRow = (key, label, y, color) => `<text class="rate-row-label" x="12" y="${y}" fill="${color}">${label}</text>${rows.map((r, i) => `<text class="rate-row-value" x="${x(i)}" y="${y}" text-anchor="middle" fill="${color}">${pct(r[key])}</text>`).join("")}`;
  const labels = rows.map((r, i) => (i % Math.max(1, Math.ceil(rows.length / 15)) === 0 || i === rows.length - 1) ? `<text class="tick" x="${x(i)}" y="${h - 9}" text-anchor="middle">${String(r["日期"]).slice(5)}</text>` : "").join("");
  el.innerHTML = `<div class="trend-heading"><span>近30日投放趋势</span><div class="legend"><span><i style="background:${colors.spend}"></i>消耗</span><span><i style="background:${colors.impressions}"></i>展现</span><span><i style="background:#b38b69"></i>点击</span><span><i style="background:${colors.cvr}"></i>转化率</span><span><i style="background:${colors.ctr}"></i>点击率</span></div></div><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(keyword)}展现、点击、消耗、点击率和转化率趋势"><text class="axis-label" x="${p.left}" y="16">点击率 / 转化率</text>${rowLabels}<path d="${line("CTR", maxCtr)}" fill="none" stroke="${colors.ctr}" stroke-width="2.2" stroke-linecap="round"/><path d="${line("CVR", maxCvr)}" fill="none" stroke="${colors.cvr}" stroke-width="2.2" stroke-linecap="round"/>${rateRow("CTR", "CTR", 122, colors.ctr)}${rateRow("CVR", "CVR", 154, colors.cvr)}${bars}${labels}<rect class="hit" x="${p.left}" y="${p.top}" width="${pw}" height="${h - p.top - p.bottom}" fill="transparent"/></svg><div class="trend-tooltip"></div>`;
  const heading = el.querySelector(".trend-heading");
  const svg = el.querySelector("svg");
  const chartMain = document.createElement("div");
  chartMain.className = "trend-chart-main";
  heading.before(chartMain);
  chartMain.append(heading, svg);
  const summary = document.createElement("aside");
  summary.className = "trend-summary";
  summary.innerHTML = trendSummary(rows, priorRows);
  el.append(summary);
  attachTooltip(el, rows, { w, p, step });
}
function attachTooltip(el, rows, layout) { const svg = el.querySelector("svg"), hit = el.querySelector(".hit"), tip = el.querySelector(".trend-tooltip"); hit.addEventListener("pointermove", (event) => { const rect = svg.getBoundingClientRect(), host = el.getBoundingClientRect(), x = (event.clientX - rect.left) / rect.width * layout.w, index = Math.max(0, Math.min(rows.length - 1, Math.round((x - layout.p.left - layout.step / 2) / layout.step))), row = rows[index]; tip.innerHTML = `<strong>${String(row["日期"]).slice(5)}</strong><dl><dt>展现</dt><dd>${fmt(row["展现"])}</dd><dt>点击</dt><dd>${fmt(row["点击"])}</dd><dt>消耗</dt><dd>${fmt(row["花费"])}</dd><dt>点击率</dt><dd>${pct(row.CTR)}</dd><dt>转化率</dt><dd>${pct(row.CVR)}</dd></dl>`; tip.classList.add("visible"); const pointX = rect.left - host.left + (layout.p.left + index * layout.step + layout.step / 2) / layout.w * rect.width; tip.style.left = `${Math.max(8, Math.min(host.width - 218, pointX - 105))}px`; tip.style.top = `${Math.max(34, rect.top - host.top + 24)}px`; }); hit.addEventListener("pointerleave", () => tip.classList.remove("visible")); }

function fillSelect(id, values) { document.getElementById(id).innerHTML = values.map((value) => `<option value="${esc(value)}">${esc(value)}</option>`).join(""); }
function setMultiSelect(id, all, onChange) { const select = document.getElementById(id); select.multiple = true; select.classList.add("native-multi-select"); bindings[id] = { all }; const box = document.createElement("div"); box.className = "multi-select"; box.innerHTML = '<button class="multi-select-button" type="button"></button><div class="multi-select-menu"></div>'; select.after(box); box.querySelector("button").onclick = (event) => { event.stopPropagation(); box.classList.toggle("open"); }; box.querySelector(".multi-select-menu").onchange = (event) => { const values = normalize([...box.querySelectorAll("input:checked")].map((input) => input.value), all, event.target.value); syncSelect(id, values); onChange(values); }; syncSelect(id, state.month); }
function syncSelect(id, values) { const select = document.getElementById(id), all = bindings[id].all, box = select.nextElementSibling, normalized = normalize(values, all); [...select.options].forEach((option) => option.selected = normalized.includes(option.value)); box.querySelector(".multi-select-button").textContent = normalized.includes(all) ? all : normalized.join("、"); box.querySelector(".multi-select-menu").innerHTML = [...select.options].map((option) => `<label><input type="checkbox" value="${esc(option.value)}" ${normalized.includes(option.value) ? "checked" : ""}/>${esc(option.value)}</label>`).join(""); }
document.addEventListener("click", () => document.querySelectorAll(".multi-select.open").forEach((box) => box.classList.remove("open")));
function normalize(values, all, changed = "") { const items = [...new Set(values.filter(Boolean))]; return !items.length || changed === all ? [all] : items.filter((item) => item !== all).length ? items.filter((item) => item !== all) : [all]; }
function selectedValues(values, all) { return values.includes(all) ? [] : values; }
function monthOptions(rows) { return [...new Set(rows.map((row) => String(row["日期"] || "").slice(0, 7)).filter(Boolean))].sort(); }
function monthRange(rows, month) { const dates = rows.map((row) => row["日期"]).filter((date) => String(date).startsWith(month)).sort(); return { start: dates[0] || "", end: dates.at(-1) || "" }; }
function fmt(value) { value = Number(value || 0); return Math.abs(value) < 1000 ? Math.round(value).toLocaleString("zh-CN") : Math.abs(value) < 10000 ? `${(value / 1000).toFixed(1)}K` : `${(value / 10000).toFixed(1)}万`; }
function chartValue(value) { value = Number(value || 0); return Math.abs(value) < 1000 ? `${Math.round(value)}` : Math.abs(value) < 10000 ? `${(value / 1000).toFixed(1)}K` : `${(value / 10000).toFixed(1)}W`; }
function pct(value) { return `${(Number(value || 0) * 100).toFixed(1)}%`; }
function clean(value) { return String(value || "").trim(); }
function coreKeywordRows() { return state.data.core_keyword_rows || []; }
function keywordTerms(keyword) { return KEYWORD_ALIASES[keyword] || [keyword]; }
function scopedKeywordRows(keyword, rows) { const stores = KEYWORD_STORE_SCOPE[keyword]; return stores ? (rows || []).filter((row) => stores.includes(clean(row["店铺"]))) : (rows || []); }
function isKeywordRow(keyword, row) { return keywordTerms(keyword).includes(clean(row["搜索词"])) && scopedKeywordRows(keyword, [row]).length > 0; }
function keywordLabel(keyword) { const stores = KEYWORD_LABEL_STORES[keyword]; return stores ? `${keyword}-${stores.join("、")}` : keyword; }
// Date ranges are calendar-day ranges.  Formatting through toISOString()
// converts local midnight to the previous UTC day in China, which turns a
// 30-day range ending on 08-13 into 07-14—08-13 (31 days).
function iso(value) {
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, "0");
  const day = String(value.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
function slug(value) { return encodeURIComponent(value).replace(/%/g, ""); }
function esc(value) { return String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

async function exportImage() { const button = document.getElementById("exportImage"), label = button.textContent; try { button.disabled = true; button.textContent = "导出中..."; const css = [...document.styleSheets].flatMap((sheet) => { try { return [...sheet.cssRules].map((rule) => rule.cssText); } catch { return []; } }).join("\n"); const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>${css}body{zoom:1!important}.export-button{display:none!important}</style></head><body>${document.querySelector(".core-shell").outerHTML}</body></html>`; const response = await fetch("/api/export-image", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ html, width: 1600, height: 3200 }) }); if (!response.ok) throw new Error(await response.text()); const link = document.createElement("a"); link.href = URL.createObjectURL(await response.blob()); link.download = `京准通核心关键词趋势_${new Date().toISOString().slice(0, 10)}.png`; link.click(); URL.revokeObjectURL(link.href); } catch (error) { alert(`导出失败：${error.message}`); } finally { button.disabled = false; button.textContent = label; } }


async function fetchCoreKeywordSource() {
  try {
    const response = await fetch("/api/core-keyword-source", { cache: "no-store" });
    if (response.ok) return await response.json();
  } catch (error) {
    // 公域静态版没有接口，回退到站点内打包的数据
  }
  const gzipResponse = await fetch("./core-keyword-source.json.gz", { cache: "no-store" });
  if (!gzipResponse.ok) throw new Error(`数据读取失败（${gzipResponse.status}）`);
  if (typeof DecompressionStream === "undefined") throw new Error("当前浏览器不支持 gzip 解压，请使用新版 Chrome / Edge 打开");
  const stream = gzipResponse.body.pipeThrough(new DecompressionStream("gzip"));
  return JSON.parse(await new Response(stream).text());
}

(function detectStaticMode() {
  fetch("/api/health", { cache: "no-store" })
    .then((response) => {
      if (!response.ok || !(response.headers.get("content-type") || "").includes("application/json")) document.body.classList.add("static-mode");
    })
    .catch(() => document.body.classList.add("static-mode"));
})();
