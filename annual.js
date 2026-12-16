/* 年度 by 月看板 —— 数据内嵌，无外部依赖 */
(function () {
  const DATA = {"months":["2026-01","2026-02","2026-03","2026-04","2026-05","2026-06","2026-07","2026-08","2026-09","2026-10","2026-11","2026-12"],"stores":["低温自营","常温自营","母婴自营","POP低温店","POP常温店"],"total":[{"m":"2026-01","spend":270486.99,"adGmv":2047013.59,"shopGmv":3071792.84},{"m":"2026-02","spend":142962.91,"adGmv":1338722.46,"shopGmv":2892350.76},{"m":"2026-03","spend":253885.2,"adGmv":2022272.18,"shopGmv":3467537.11},{"m":"2026-04","spend":282931.36,"adGmv":2083529.64,"shopGmv":3323877.81},{"m":"2026-05","spend":286144.25,"adGmv":2262094.24,"shopGmv":3514269.03},{"m":"2026-06","spend":243690.8,"adGmv":1778524.16,"shopGmv":3048671.7},{"m":"2026-07","spend":195472.26,"adGmv":1593995.61,"shopGmv":2897365.15},{"m":"2026-08","spend":181222.53,"adGmv":1175130.9,"shopGmv":2459244.95},{"m":"2026-09","spend":159826.94,"adGmv":1070972.56,"shopGmv":2242247.81},{"m":"2026-10","spend":141380.92,"adGmv":1094878.35,"shopGmv":2550735.27},{"m":"2026-11","spend":148709.74,"adGmv":1136712.2,"shopGmv":2282008.34},{"m":"2026-12","spend":21362.98,"adGmv":237274.24,"shopGmv":616064.23}],"byStore":{"低温自营":[{"m":"2026-01","spend":35056.66,"adGmv":316275.9,"shopGmv":454041.34},{"m":"2026-02","spend":12107.33,"adGmv":108419.05,"shopGmv":258602.38},{"m":"2026-03","spend":21654.42,"adGmv":202191.33,"shopGmv":375588.66},{"m":"2026-04","spend":40764.17,"adGmv":236142.05,"shopGmv":359675.4},{"m":"2026-05","spend":45427.36,"adGmv":307631.26,"shopGmv":435027.53},{"m":"2026-06","spend":34344.99,"adGmv":290024.48,"shopGmv":486739.08},{"m":"2026-07","spend":32129.01,"adGmv":272384.09,"shopGmv":452990.68},{"m":"2026-08","spend":35964.04,"adGmv":242082.02,"shopGmv":422513.94},{"m":"2026-09","spend":26939.9,"adGmv":198534.12,"shopGmv":453855.54},{"m":"2026-10","spend":27946.74,"adGmv":263063.45,"shopGmv":709631.54},{"m":"2026-11","spend":31881.55,"adGmv":278175.28,"shopGmv":620271.88},{"m":"2026-12","spend":5136.45,"adGmv":52175.5,"shopGmv":156031.57}],"常温自营":[{"m":"2026-01","spend":56091.04,"adGmv":670789.57,"shopGmv":982719.13},{"m":"2026-02","spend":35063.36,"adGmv":455553.3,"shopGmv":912900.11},{"m":"2026-03","spend":57706.87,"adGmv":643468.38,"shopGmv":1159578.68},{"m":"2026-04","spend":57256.8,"adGmv":583977.18,"shopGmv":976935.0},{"m":"2026-05","spend":53325.05,"adGmv":595761.4,"shopGmv":952200.28},{"m":"2026-06","spend":50243.94,"adGmv":468432.47,"shopGmv":816890.32},{"m":"2026-07","spend":29538.77,"adGmv":369197.93,"shopGmv":832422.67},{"m":"2026-08","spend":9917.55,"adGmv":91554.57,"shopGmv":540436.58},{"m":"2026-09","spend":8303.54,"adGmv":97406.16,"shopGmv":352488.21},{"m":"2026-10","spend":9243.19,"adGmv":116621.86,"shopGmv":382774.45},{"m":"2026-11","spend":33124.51,"adGmv":263154.35,"shopGmv":454067.73},{"m":"2026-12","spend":5887.53,"adGmv":62343.91,"shopGmv":123785.65}],"母婴自营":[{"m":"2026-01","spend":160085.8,"adGmv":932293.01,"shopGmv":1286624.57},{"m":"2026-02","spend":88079.5,"adGmv":722101.69,"shopGmv":1491210.02},{"m":"2026-03","spend":157304.91,"adGmv":1037774.11,"shopGmv":1535046.1},{"m":"2026-04","spend":166193.36,"adGmv":1109545.98,"shopGmv":1616707.84},{"m":"2026-05","spend":168361.26,"adGmv":1167142.86,"shopGmv":1705411.98},{"m":"2026-06","spend":140867.68,"adGmv":837717.72,"shopGmv":1359830.82},{"m":"2026-07","spend":121584.78,"adGmv":818479.51,"shopGmv":1252547.16},{"m":"2026-08","spend":124735.77,"adGmv":753601.81,"shopGmv":1253969.03},{"m":"2026-09","spend":112345.72,"adGmv":659860.2,"shopGmv":1152632.9},{"m":"2026-10","spend":92253.18,"adGmv":588681.71,"shopGmv":1110956.88},{"m":"2026-11","spend":70946.66,"adGmv":478070.47,"shopGmv":862069.57},{"m":"2026-12","spend":6599.29,"adGmv":89266.33,"shopGmv":242183.95}],"POP低温店":[{"m":"2026-01","spend":5183.76,"adGmv":38221.81,"shopGmv":102136.28},{"m":"2026-02","spend":2279.75,"adGmv":16533.82,"shopGmv":79631.16},{"m":"2026-03","spend":4517.89,"adGmv":41066.06,"shopGmv":122002.12},{"m":"2026-04","spend":5138.79,"adGmv":43405.4,"shopGmv":110113.85},{"m":"2026-05","spend":5474.55,"adGmv":45152.74,"shopGmv":115573.84},{"m":"2026-06","spend":4912.37,"adGmv":41669.99,"shopGmv":88705.01},{"m":"2026-07","spend":3998.75,"adGmv":43308.22,"shopGmv":100289.97},{"m":"2026-08","spend":5641.69,"adGmv":49901.1,"shopGmv":108735.94},{"m":"2026-09","spend":5554.53,"adGmv":52020.89,"shopGmv":106882.36},{"m":"2026-10","spend":5425.94,"adGmv":56804.29,"shopGmv":119780.97},{"m":"2026-11","spend":7055.53,"adGmv":69296.82,"shopGmv":131607.25},{"m":"2026-12","spend":3027.71,"adGmv":28154.84,"shopGmv":49642.26}],"POP常温店":[{"m":"2026-01","spend":14069.73,"adGmv":89433.3,"shopGmv":246271.52},{"m":"2026-02","spend":5432.97,"adGmv":36114.6,"shopGmv":150007.09},{"m":"2026-03","spend":12701.11,"adGmv":97772.3,"shopGmv":275321.55},{"m":"2026-04","spend":13578.24,"adGmv":110459.03,"shopGmv":260445.72},{"m":"2026-05","spend":13556.03,"adGmv":146405.98,"shopGmv":306055.4},{"m":"2026-06","spend":13321.82,"adGmv":140679.5,"shopGmv":296506.47},{"m":"2026-07","spend":8220.95,"adGmv":90625.86,"shopGmv":259114.67},{"m":"2026-08","spend":4963.48,"adGmv":37991.4,"shopGmv":133589.46},{"m":"2026-09","spend":6683.25,"adGmv":63151.19,"shopGmv":176388.8},{"m":"2026-10","spend":6511.87,"adGmv":69707.04,"shopGmv":227591.43},{"m":"2026-11","spend":5701.49,"adGmv":48015.28,"shopGmv":213991.91},{"m":"2026-12","spend":712.0,"adGmv":5333.66,"shopGmv":44420.8}]}};
  const MONTHS = DATA.months;
  const STORES = DATA.stores;
  let current = "合计";

  const nf = (v) => Math.round(v).toLocaleString("zh-CN");
  const wan = (v) => {
    const a = Math.abs(v);
    if (a >= 100000000) return (v / 100000000).toFixed(2) + "亿";
    if (a >= 10000) return (v / 10000).toFixed(1) + "万";
    if (a >= 1000) return (v / 1000).toFixed(1) + "K";
    return String(Math.round(v));
  };
  const pc = (v, d) => (v * 100).toFixed(d === undefined ? 1 : d) + "%";

  function series() {
    return current === "合计" ? DATA.total : DATA.byStore[current];
  }

  function sum(arr, key) {
    return arr.reduce((s, r) => s + Number(r[key] || 0), 0);
  }

  function renderKpis() {
    const s = series();
    const spend = sum(s, "spend");
    const ad = sum(s, "adGmv");
    const shop = sum(s, "shopGmv");
    const items = [
      ["投放费用", wan(spend), nf(spend) + " 元"],
      ["店铺GMV", wan(shop), nf(shop) + " 元"],
      ["投放GMV", wan(ad), nf(ad) + " 元"],
      ["ROI", (ad / spend).toFixed(2), "投放GMV / 投放费用"],
      ["投放GMV占比", pc(ad / shop), "投放GMV / 店铺GMV"],
      ["投放费率", pc(spend / shop), "投放费用 / 店铺GMV"],
    ];
    document.getElementById("yrKpi").innerHTML = items.map(([k, v, sub]) =>
      `<div class="yr-kpi"><span>${k}</span><strong>${v}</strong><em>${sub}</em></div>`).join("");
  }

  function axes(maxV, W, H, mL, mR, mT, mB) {
    const ih = H - mT - mB, iw = W - mL - mR;
    let g = "";
    for (let i = 0; i <= 4; i++) {
      const y = mT + (ih * i) / 4;
      const v = maxV * (1 - i / 4);
      g += `<line x1="${mL}" y1="${y}" x2="${mL + iw}" y2="${y}" class="yr-grid"/>`;
      g += `<text x="${mL - 8}" y="${y + 4}" class="yr-tick" text-anchor="end">${wan(v)}</text>`;
    }
    return { grid: g, ih, iw };
  }

  function renderChart1() {
    const s = series();
    const W = 1040, H = 320, mL = 68, mR = 58, mT = 18, mB = 30;
    const maxV = Math.max(...s.map((r) => Math.max(r.shopGmv, r.adGmv)), 1);
    const maxR = Math.max(...s.map((r) => (r.spend ? r.adGmv / r.spend : 0)), 1) * 1.15;
    const a = axes(maxV, W, H, mL, mR, mT, mB);
    const slot = a.iw / MONTHS.length;
    const bw = Math.min(15, slot * 0.26);
    let bars = "", line = "", dots = "";
    s.forEach((r, i) => {
      const cx = mL + slot * (i + 0.5);
      const h1 = (r.shopGmv / maxV) * a.ih;
      const h2 = (r.adGmv / maxV) * a.ih;
      const y0 = mT + a.ih;
      bars += `<rect x="${cx - bw - 2}" y="${y0 - h1}" width="${bw}" height="${h1}" class="yr-bar-shop"><title>${MONTHS[i]} 店铺GMV ${nf(r.shopGmv)}</title></rect>`;
      bars += `<rect x="${cx + 2}" y="${y0 - h2}" width="${bw}" height="${h2}" class="yr-bar-ad"><title>${MONTHS[i]} 投放GMV ${nf(r.adGmv)}</title></rect>`;
      const roi = r.spend ? r.adGmv / r.spend : 0;
      const y = mT + a.ih - (roi / maxR) * a.ih;
      line += `${i === 0 ? "M" : "L"}${cx},${y} `;
      dots += `<circle cx="${cx}" cy="${y}" r="3" class="yr-dot"><title>${MONTHS[i]} ROI ${roi.toFixed(2)}</title></circle>`;
      bars += `<text x="${cx}" y="${H - 10}" class="yr-xl" text-anchor="middle">${MONTHS[i].slice(5)}</text>`;
    });
    let right = "";
    for (let i = 0; i <= 4; i++) {
      const y = mT + (a.ih * i) / 4;
      right += `<text x="${W - mR + 8}" y="${y + 4}" class="yr-tick" text-anchor="start">${(maxR * (1 - i / 4)).toFixed(1)}</text>`;
    }
    document.getElementById("yrChart1").innerHTML =
      `<svg viewBox="0 0 ${W} ${H}" class="yr-svg">${a.grid}${bars}
        <path d="${line}" class="yr-line"/>
        ${dots}
        ${right}
        <text x="${mL}" y="12" class="yr-legend">柱：店铺GMV / 投放GMV　线：ROI（右轴）</text>
      </svg>`;
  }

  function renderChart2() {
    const s = series();
    const W = 1040, H = 260, mL = 68, mR = 58, mT = 18, mB = 30;
    const vals = [];
    s.forEach((r) => {
      vals.push(r.shopGmv ? r.adGmv / r.shopGmv : 0);
      vals.push(r.shopGmv ? r.spend / r.shopGmv : 0);
    });
    const maxV = Math.max(...vals, 0.05) * 1.2;
    const ih = H - mT - mB, iw = W - mL - mR;
    const slot = iw / MONTHS.length;
    let grid = "";
    for (let i = 0; i <= 4; i++) {
      const y = mT + (ih * i) / 4;
      const v = maxV * (1 - i / 4);
      grid += `<line x1="${mL}" y1="${y}" x2="${mL + iw}" y2="${y}" class="yr-grid"/>`;
      grid += `<text x="${mL - 8}" y="${y + 4}" class="yr-tick" text-anchor="end">${(v * 100).toFixed(0)}%</text>`;
    }
    let p1 = "", p2 = "", labels = "";
    s.forEach((r, i) => {
      const cx = mL + slot * (i + 0.5);
      const share = r.shopGmv ? r.adGmv / r.shopGmv : 0;
      const rate = r.shopGmv ? r.spend / r.shopGmv : 0;
      const y1 = mT + ih - (share / maxV) * ih;
      const y2 = mT + ih - (rate / maxV) * ih;
      p1 += `${i === 0 ? "M" : "L"}${cx},${y1} `;
      p2 += `${i === 0 ? "M" : "L"}${cx},${y2} `;
      labels += `<circle cx="${cx}" cy="${y1}" r="3" class="yr-dot"><title>${MONTHS[i]} GMV占比 ${(share * 100).toFixed(1)}%</title></circle>`;
      labels += `<circle cx="${cx}" cy="${y2}" r="3" class="yr-dot2"><title>${MONTHS[i]} 投放费率 ${(rate * 100).toFixed(1)}%</title></circle>`;
      labels += `<text x="${cx}" y="${H - 10}" class="yr-xl" text-anchor="middle">${MONTHS[i].slice(5)}</text>`;
    });
    document.getElementById("yrChart2").innerHTML =
      `<svg viewBox="0 0 ${W} ${H}" class="yr-svg">${grid}
        <path d="${p1}" class="yr-line"/>
        <path d="${p2}" class="yr-line2"/>
        ${labels}
        <text x="${mL}" y="12" class="yr-legend">线1：投放GMV占比　线2：投放费率</text>
      </svg>`;
  }

  function renderTable() {
    const s = series();
    const rows = s.map((r) => {
      const roi = r.spend ? r.adGmv / r.spend : 0;
      const share = r.shopGmv ? r.adGmv / r.shopGmv : 0;
      const rate = r.shopGmv ? r.spend / r.shopGmv : 0;
      return `<tr><td>${r.m}</td><td>${nf(r.spend)}</td><td>${nf(r.adGmv)}</td><td>${nf(r.shopGmv)}</td>
        <td>${roi.toFixed(2)}</td><td>${pc(share)}</td><td>${pc(rate)}</td></tr>`;
    });
    const spend = sum(s, "spend"), ad = sum(s, "adGmv"), shop = sum(s, "shopGmv");
    const t = `<tr class="yr-total"><td>${current === "合计" ? "5 店合计" : current + " 合计"}</td><td>${nf(spend)}</td><td>${nf(ad)}</td><td>${nf(shop)}</td>
      <td>${(ad / spend).toFixed(2)}</td><td>${pc(ad / shop)}</td><td>${pc(spend / shop)}</td></tr>`;
    document.getElementById("yrRows").innerHTML = rows.join("") + t;
  }

  function renderTabs() {
    const all = ["合计"].concat(STORES);
    document.getElementById("yrTabs").innerHTML = all.map((s) =>
      `<button type="button" class="yr-tab${s === current ? " on" : ""}" data-s="${s}">${s}</button>`).join("");
    document.querySelectorAll(".yr-tab").forEach((b) => {
      b.addEventListener("click", () => {
        current = b.dataset.s;
        renderAll();
      });
    });
  }

  function renderAll() {
    renderTabs();
    renderKpis();
    renderChart1();
    renderChart2();
    renderTable();
    document.getElementById("yrScope").textContent =
      current === "合计" ? "5 店合计" : current;
  }

  renderAll();
})();
