const state = {
  data: null,
  shop: ["全部店铺"],
  product: ["全部产品"],
  sku: ["全部SKU"],
  keywordFilters: null,
  audienceFilters: null,
  keywordDetailFilters: null,
  audienceDetailFilters: null,
  focusProduct: "默认Top3",
  sceneMode: "scene",
  deliveryType: "整体",
  month: ["全部月份"],
  startDate: "",
  endDate: "",
};

const multiSelectBindings = {};
const KEYWORD_DEFAULT_SCENE = "常规推广-关键词";
const DEFAULT_SHOPS = ["低温自营", "低温商仓"];
const DATA_REFRESH_INTERVAL_MS = 60000;
let dataFingerprintValue = "";
let dataRefreshTimer = null;
let dataServerSignature = "";

const colors = {
  spend: "#2f7d67",
  gmv: "#63c4ad",
  cpc: "#b45309",
  ctr: "#2f9f8f",
  cvr: "#d81b60",
  roi: "#6f85c9",
  grid: "#eef2ef",
  text: "#17201d",
};

const scenePalette = ["#1f6c8b", "#e17c35", "#0f766e", "#a16207", "#7c3aed", "#d81b60", "#334155", "#16a34a", "#0891b2", "#be123c", "#4d7c0f", "#c2410c"];
const stackPalette = [
  "#0067B1", "#F28E2B", "#00897B", "#C2185B", "#6F4CC3", "#7A9A01",
  "#8B3A00", "#3B5BDB", "#00A6D6", "#D81B60", "#4E7D35", "#E15759",
  "#7B2CBF", "#B7791F", "#2F4B7C", "#00A3A3", "#A23E48", "#5D734A",
  "#9A6324", "#4363D8", "#F58231", "#469990", "#911EB4", "#808000",
  "#800000", "#000075", "#A9A9A9", "#DCBEFF", "#FABED4", "#FFD8B1",
];
const productPalette = [
  "#1f6c8b",
  "#e17c35",
  "#0f766e",
  "#94a3b8",
  "#8b5cf6",
  "#7f1d1d",
  "#0284c7",
  "#16a34a",
  "#b45309",
  "#4338ca",
  "#d81b60",
  "#0891b2",
  "#4d7c0f",
  "#be123c",
  "#475569",
  "#7c3aed",
  "#c2410c",
  "#15803d",
  "#a21caf",
  "#0369a1",
  "#92400e",
  "#0f5f5c",
  "#9d174d",
  "#1d4ed8",
  "#334155",
  "#3f6212",
  "#6d28d9",
  "#991b1b",
  "#155e75",
  "#a16207",
];
const dimensionPalette = ["#1f6c8b", "#ed7d31", "#0f766e", "#94a3b8", "#8b5cf6", "#0ea5e9", "#16a34a", "#b45309", "#d81b60"];
const sceneColorMap = {
  "常规推广-关键词": "#1f6c8b",
  "常规推广-人群": "#a16207",
  "新客转化": "#e17c35",
  "常规推广-智能化": "#0f766e",
  "全站营销": "#7c3aed",
  "顶部店铺": "#d81b60",
  "京东定向": "#334155",
  "品牌追击": "#16a34a",
};
const productColorMap = {
  "干噎酸奶100g": "#1f6c8b",
  "希腊大师装500g": "#e17c35",
  "希腊lite400g": "#0f766e",
  "新鲜奶酪": "#94a3b8",
  "希腊135g": "#8b5cf6",
  "干噎酸奶124g": "#7f1d1d",
  "爱吃菠萝的小水牛125ml*9": "#0284c7",
  "万里挑一减乳糖-125-4.5": "#16a34a",
  "万里挑一减乳糖-200-4.5": "#b45309",
  "绵绒牛乳125": "#4338ca",
  "万里挑一0乳糖水牛牛乳-200-4.0": "#d81b60",
  "绵绒牛乳200": "#0891b2",
  "万里挑一减乳糖-200-4.0": "#4d7c0f",
  "万里挑一0乳糖lite": "#be123c",
  "万里挑一0乳糖-125-4.0": "#475569",
  "水牛宝贝125ml*9": "#7c3aed",
  "热量减半4.0g纯牛奶": "#c2410c",
  "A2β3.8g纯牛奶": "#15803d",
  "A2β3.8g纯牛奶9盒": "#a21caf",
  "宝宝酸奶50g*14": "#0369a1",
  "宝宝酸奶果味礼盒": "#92400e",
  "宝宝酸奶50g*3": "#0f5f5c",
  "宝宝蔬果酸奶80g*10": "#9d174d",
  "宝宝果泥80g*4支": "#1d4ed8",
  "宝宝果泥80g*10支": "#334155",
  "宝宝蔬果酸奶80g*4": "#3f6212",
  "宝宝酸奶混合口味": "#6d28d9",
  "宝宝五福盒": "#991b1b",
  "幸运动物饼干60g": "#155e75",
  "药食同源50g*3": "#a16207",
};

async function fetchDashboardData(bustCache = false) {
  const query = bustCache ? `?refresh=${Date.now()}` : "";
  try {
    const response = await fetch(`./assets/data.json${query}`, { cache: "no-store" });
    if (response.ok) return await response.json();
  } catch (error) {
    // 公域静态版没有 data.json，只有压缩后的 data.json.gz
  }
  const gzipResponse = await fetch(`./assets/data.json.gz${query}`, { cache: "no-store" });
  if (!gzipResponse.ok) throw new Error(`数据加载失败（${gzipResponse.status}）`);
  if (typeof DecompressionStream === "undefined") throw new Error("当前浏览器不支持 gzip 解压，请使用新版 Chrome / Edge 打开");
  const stream = gzipResponse.body.pipeThrough(new DecompressionStream("gzip"));
  return JSON.parse(await new Response(stream).text());
}

function detectStaticMode() {
  fetch("/api/health", { cache: "no-store" })
    .then((response) => {
      if (!response.ok || !(response.headers.get("content-type") || "").includes("application/json")) document.body.classList.add("static-mode");
    })
    .catch(() => document.body.classList.add("static-mode"));
}

detectStaticMode();

function hidePageLoading() {
  document.getElementById("pageLoading")?.classList.add("is-hidden");
}

function showPageLoadingError(message) {
  const el = document.getElementById("pageLoading");
  if (!el) {
    document.body.innerHTML = `<main class="content"><section class="section"><h1>数据加载失败</h1><p>${message}</p></section></main>`;
    return;
  }
  el.classList.remove("is-hidden");
  el.innerHTML = `<div class="page-loading-card"><strong>数据加载失败</strong><span>${message}</span></div>`;
}

fetchDashboardData()
  .then((data) => {
    state.data = data;
    dataFingerprintValue = dataFingerprint(data);
    initFilters(data);
    render();
    startAutoDataRefresh();
    hidePageLoading();
  })
  .catch((error) => {
    showPageLoadingError(error.message);
  });

function initFilters(data) {
  applyDefaultPeriod(state, data, data.web_rows);
  state.keywordFilters = createFilterState(data, data.keyword_rows);
  state.audienceFilters = createFilterState(data, data.audience_rows);
  state.keywordDetailFilters = createDetailFilterState("全部关键词分类", "全部关键词");
  state.audienceDetailFilters = createDetailFilterState("全部人群分类", "全部人群");
  applyKeywordDefaultScene(state.keywordFilters, data.keyword_rows);
  state.keywordDetailFilters.scene = keywordDefaultScene(data.keyword_rows);
  const shops = ["全部店铺", ...(data.shops || [])];
  const products = ["全部产品", ...unique(data.products.map((item) => item["商品品线"]))];
  const months = ["全部月份", ...monthOptions(data.web_rows)];
  state.shop = defaultShopSelection(data.shops || []);
  fillSelect("shopFilter", shops);
  fillSelect("productFilter", products);
  fillSelect("focusProductFilter", ["默认Top3", ...products.filter((item) => item !== "全部产品")]);
  fillSelect("skuFilter", ["全部SKU", ...skuOptions(data.web_rows)]);
  fillSelect("monthFilter", months);
  setupDashboardFilters("keyword", state.keywordFilters, "keyword_rows", renderKeywordDashboard);
  setupDashboardFilters("audience", state.audienceFilters, "audience_rows", renderAudienceDashboard);
  setupDimensionDetailFilters("keyword", state.keywordDetailFilters, renderKeywordDashboard);
  setupDimensionDetailFilters("audience", state.audienceDetailFilters, renderAudienceDashboard);
  document.getElementById("keywordExportImage").addEventListener("click", () => exportSectionImage("keyword-analysis", "京准通关键词看板"));
  document.getElementById("audienceExportImage").addEventListener("click", () => exportSectionImage("audience-analysis", "京准通人群看板"));
  document.getElementById("sceneModeFilter").value = state.sceneMode;
  document.getElementById("deliveryTypeFilter").value = state.deliveryType;
  setupMultiSelect("shopFilter", "全部店铺", (values) => {
    state.shop = values;
    refreshSkuOptions();
    render();
  });
  setupMultiSelect("productFilter", "全部产品", (values) => {
    state.product = values;
    state.focusProduct = "默认Top3";
    document.getElementById("focusProductFilter").value = state.focusProduct;
    refreshSkuOptions();
    render();
  });
  setupMultiSelect("skuFilter", "全部SKU", (values) => {
    state.sku = values;
    render();
  });
  setupMultiSelect("monthFilter", "全部月份", (values) => {
    state.month = values;
    if (isAllSelected(state.month, "全部月份")) {
      state.startDate = data.meta.period["开始日期"];
      state.endDate = data.meta.period["结束日期"];
    } else {
      const ranges = state.month.map((month) => monthRange(data.web_rows, month)).filter((range) => range.start && range.end);
      state.startDate = ranges.map((range) => range.start).sort()[0] || data.meta.period["开始日期"];
      state.endDate = ranges.map((range) => range.end).sort().at(-1) || data.meta.period["结束日期"];
    }
    document.getElementById("startDateFilter").value = state.startDate;
    document.getElementById("endDateFilter").value = state.endDate;
    refreshSkuOptions();
    render();
  });
  document.getElementById("deliveryTypeFilter").addEventListener("change", (event) => {
    state.deliveryType = event.target.value;
    refreshSkuOptions();
    render();
  });
  document.getElementById("startDateFilter").value = state.startDate;
  document.getElementById("endDateFilter").value = state.endDate;
  document.getElementById("focusProductFilter").addEventListener("change", (event) => {
    state.focusProduct = event.target.value;
    render();
  });
  document.getElementById("sceneModeFilter").addEventListener("change", (event) => {
    state.sceneMode = event.target.value;
    render();
  });
  document.getElementById("startDateFilter").addEventListener("change", (event) => {
    state.startDate = event.target.value || data.meta.period["开始日期"];
    if (state.endDate && state.startDate > state.endDate) state.endDate = state.startDate;
    document.getElementById("endDateFilter").value = state.endDate;
    syncMonthFilter();
    refreshSkuOptions();
    render();
  });
  document.getElementById("endDateFilter").addEventListener("change", (event) => {
    state.endDate = event.target.value || data.meta.period["结束日期"];
    if (state.startDate && state.endDate < state.startDate) state.startDate = state.endDate;
    document.getElementById("startDateFilter").value = state.startDate;
    syncMonthFilter();
    refreshSkuOptions();
    render();
  });
  document.getElementById("resetFilters").addEventListener("click", () => {
    resetGlobalFilters();
    render();
  });
  document.getElementById("exportImage").addEventListener("click", exportDashboardImage);
  refreshSkuOptions();
}

function fillSelect(id, values) {
  const select = document.getElementById(id);
  select.innerHTML = values.map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join("");
}

function startAutoDataRefresh() {
  if (dataRefreshTimer) clearInterval(dataRefreshTimer);
  if (document.body.classList.contains("static-mode")) return;
  dataRefreshTimer = setInterval(refreshDataFromServer, DATA_REFRESH_INTERVAL_MS);
}

async function refreshDataFromServer() {
  try {
    const healthResponse = await fetch("/api/health", { cache: "no-store" });
    if (!healthResponse.ok) return;
    const health = await healthResponse.json();
    if (!dataServerSignature) {
      dataServerSignature = health.lastSourceSignature || "";
      return;
    }
    if (!health.lastSourceSignature || health.lastSourceSignature === dataServerSignature) return;
    const nextData = await fetchDashboardData(true);
    const nextFingerprint = dataFingerprint(nextData);
    if (nextFingerprint === dataFingerprintValue) return;
    const oldData = state.data;
    state.data = nextData;
    dataFingerprintValue = nextFingerprint;
    dataServerSignature = health.lastSourceSignature;
    reconcileGlobalFiltersAfterDataReload(oldData, nextData);
    refreshGlobalFilterOptions();
    render();
  } catch (error) {
    console.warn("数据自动刷新失败", error);
  }
}

function dataFingerprint(data) {
  return JSON.stringify({
    period: data?.meta?.period || {},
    sourceFiles: data?.meta?.source_files || {},
    totals: data?.totals || {},
    rows: [
      data?.web_rows?.length || 0,
      data?.keyword_rows?.length || 0,
      data?.audience_rows?.length || 0,
    ],
  });
}

function reconcileGlobalFiltersAfterDataReload(oldData, nextData) {
  const oldDefault = oldData ? defaultPeriodForRows(oldData.web_rows, oldData.meta.period) : null;
  const wasDefaultPeriod =
    oldDefault &&
    sameSelection(state.month, oldDefault.month) &&
    state.startDate === oldDefault.startDate &&
    state.endDate === oldDefault.endDate;
  if (wasDefaultPeriod) applyDefaultPeriod(state, nextData, nextData.web_rows);
  state.shop = keepSelectionInOptions(state.shop, "全部店铺", ["全部店铺", ...(nextData.shops || [])]);
  state.product = keepSelectionInOptions(state.product, "全部产品", ["全部产品", ...unique((nextData.products || []).map((item) => item["商品品线"]))]);
}

function refreshGlobalFilterOptions() {
  const data = state.data;
  const shops = ["全部店铺", ...(data.shops || [])];
  const products = ["全部产品", ...unique((data.products || []).map((item) => item["商品品线"]))];
  const months = ["全部月份", ...monthOptions(data.web_rows)];
  fillSelect("shopFilter", shops);
  fillSelect("productFilter", products);
  fillSelect("focusProductFilter", ["默认Top3", ...products.filter((item) => item !== "全部产品")]);
  fillSelect("monthFilter", months);
  setMultiValue("shopFilter", state.shop);
  setMultiValue("productFilter", state.product);
  setMultiValue("monthFilter", state.month);
  document.getElementById("deliveryTypeFilter").value = state.deliveryType;
  document.getElementById("startDateFilter").value = state.startDate;
  document.getElementById("endDateFilter").value = state.endDate;
  refreshSkuOptions();
}

function keepSelectionInOptions(values, allValue, options) {
  const selected = selectedValues(values, allValue).filter((value) => options.includes(value));
  return selected.length ? selected : [allValue];
}

function sameSelection(left, right) {
  const a = [...(left || [])].sort();
  const b = [...(right || [])].sort();
  return a.length === b.length && a.every((value, index) => value === b[index]);
}

function applyDefaultPeriod(target, data, rows) {
  const period = defaultPeriodForRows(rows, data.meta.period);
  target.month = period.month;
  target.startDate = period.startDate;
  target.endDate = period.endDate;
}

function defaultShopSelection(shops = []) {
  const available = new Set(shops);
  const matched = DEFAULT_SHOPS.filter((shop) => available.has(shop));
  return matched.length ? matched : ["全部店铺"];
}

function resetGlobalFilters() {
  const data = state.data;
  state.shop = defaultShopSelection(data.shops || []);
  state.product = ["全部产品"];
  state.sku = ["全部SKU"];
  state.focusProduct = "默认Top3";
  state.sceneMode = "scene";
  state.deliveryType = "整体";
  applyDefaultPeriod(state, data, data.web_rows);
  setMultiValue("shopFilter", state.shop);
  setMultiValue("productFilter", state.product);
  setMultiValue("skuFilter", state.sku);
  document.getElementById("focusProductFilter").value = state.focusProduct;
  document.getElementById("sceneModeFilter").value = state.sceneMode;
  document.getElementById("deliveryTypeFilter").value = state.deliveryType;
  setMultiValue("monthFilter", state.month);
  document.getElementById("startDateFilter").value = state.startDate;
  document.getElementById("endDateFilter").value = state.endDate;
  refreshSkuOptions();
}

function defaultPeriodForRows(rows, fallbackPeriod) {
  const dates = (rows || [])
    .map((row) => row["日期"])
    .filter((date) => /^\d{4}-\d{2}-\d{2}$/.test(String(date || "")))
    .sort();
  if (!dates.length) {
    return {
      month: ["全部月份"],
      startDate: fallbackPeriod["开始日期"] || "",
      endDate: fallbackPeriod["结束日期"] || "",
    };
  }
  const months = unique(dates.map(monthKey)).sort();
  const currentMonth = monthKey(currentIsoDate());
  const selectedMonth = months.includes(currentMonth) ? currentMonth : months[months.length - 1];
  const monthDates = dates.filter((date) => monthKey(date) === selectedMonth);
  const availableEnd = monthDates[monthDates.length - 1] || `${selectedMonth}-01`;
  const today = currentIsoDate();
  return {
    month: [selectedMonth],
    startDate: `${selectedMonth}-01`,
    endDate: selectedMonth === currentMonth && availableEnd > today ? today : availableEnd,
  };
}

function currentIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function createFilterState(data, rows = filterUniverse(data)) {
  const filters = {
    shop: defaultShopSelection(unique((rows || []).map((row) => row["店铺"]))),
    product: ["全部产品"],
    sku: ["全部SKU"],
    scene: ["全部场景"],
    deliveryType: "整体",
    month: ["全部月份"],
    startDate: "",
    endDate: "",
  };
  applyDefaultPeriod(filters, data, rows);
  return filters;
}

function createDetailFilterState(categoryAll, itemAll) {
  return {
    product: "全部产品",
    scene: "全部场景",
    category: categoryAll,
    item: [itemAll],
    categoryAll,
    itemAll,
  };
}

function resetFilterState(filters, data, rows = filterUniverse(data)) {
  filters.shop = defaultShopSelection(unique((rows || []).map((row) => row["店铺"])));
  filters.product = ["全部产品"];
  filters.sku = ["全部SKU"];
  filters.scene = ["全部场景"];
  filters.deliveryType = "整体";
  applyDefaultPeriod(filters, data, rows);
}

function keywordDefaultScene(rows) {
  return (rows || []).some((row) => row["投放场景"] === KEYWORD_DEFAULT_SCENE) ? KEYWORD_DEFAULT_SCENE : "全部场景";
}

function applyKeywordDefaultScene(filters, rows) {
  filters.scene = [keywordDefaultScene(rows)];
}

function syncDimensionFiltersFromGlobal() {
  syncDashboardFiltersFromGlobal("keyword", state.keywordFilters, "keyword_rows");
  syncDashboardFiltersFromGlobal("audience", state.audienceFilters, "audience_rows");
}

function syncDashboardFiltersFromGlobal(prefix, filters, rowKey) {
  if (!filters) return;
  const preservedScene = filters.scene;
  filters.shop = [...state.shop];
  filters.product = [...state.product];
  filters.sku = [...state.sku];
  filters.deliveryType = state.deliveryType;
  filters.month = [...state.month];
  filters.startDate = state.startDate;
  filters.endDate = state.endDate;
  refreshDashboardFilterControls(prefix, filters, rowKey, preservedScene);
}

function refreshDashboardFilterControls(prefix, filters, rowKey, sceneSelection = filters.scene) {
  const rows = state.data[rowKey] || [];
  const shops = ["全部店铺", ...unique(rows.map((row) => row["店铺"]))];
  const products = ["全部产品", ...unique(rows.map((row) => row["商品品线"]))];
  const months = ["全部月份", ...monthOptions(rows)];
  fillSelect(`${prefix}ShopFilter`, shops);
  fillSelect(`${prefix}ProductFilter`, products);
  fillSelect(`${prefix}MonthFilter`, months);
  setMultiValue(`${prefix}ShopFilter`, filters.shop);
  setMultiValue(`${prefix}ProductFilter`, filters.product);
  setMultiValue(`${prefix}MonthFilter`, filters.month);
  const sceneFilter = document.getElementById(`${prefix}SceneFilter`);
  if (sceneFilter) {
    const scenes = ["全部场景", ...unique(rows.map((row) => row["投放场景"]))];
    fillSelect(`${prefix}SceneFilter`, scenes);
    filters.scene = keepSelectionInOptions(sceneSelection, "全部场景", scenes);
    if (prefix === "keyword" && isAllSelected(filters.scene, "全部场景")) applyKeywordDefaultScene(filters, rows);
    setMultiValue(`${prefix}SceneFilter`, filters.scene);
  }
  refreshDashboardSkuOptions(prefix, filters, rowKey);
  document.getElementById(`${prefix}StartDateFilter`).value = filters.startDate;
  document.getElementById(`${prefix}EndDateFilter`).value = filters.endDate;
}

function refreshDashboardSkuOptions(prefix, filters, rowKey) {
  const rows = filterRowsForFilters(state.data[rowKey] || [], filters, { ignoreSku: true });
  const selectedSkus = selectedValues(filters.sku, "全部SKU");
  const values = ["全部SKU", ...unique([...skuOptions(rows), ...selectedSkus])];
  fillSelect(`${prefix}SkuFilter`, values);
  setMultiValue(`${prefix}SkuFilter`, filters.sku);
}

function setupDimensionDetailFilters(prefix, filters, renderCallback) {
  document.getElementById(`${prefix}DetailProductFilter`).addEventListener("change", (event) => {
    filters.product = event.target.value;
    filters.item = [filters.itemAll];
    renderCallback();
  });
  const detailSceneFilter = document.getElementById(`${prefix}DetailSceneFilter`);
  if (detailSceneFilter) {
    detailSceneFilter.addEventListener("change", (event) => {
      filters.scene = event.target.value;
      filters.item = [filters.itemAll];
      renderCallback();
    });
  }
  document.getElementById(`${prefix}DetailCategoryFilter`).addEventListener("change", (event) => {
    filters.category = event.target.value;
    filters.item = [filters.itemAll];
    renderCallback();
  });
  setupMultiSelect(`${prefix}DetailItemFilter`, filters.itemAll, (values) => {
    filters.item = values;
    renderCallback();
  }, () => filters.item);
  document.getElementById(`${prefix}DetailResetFilters`).addEventListener("click", () => {
    filters.product = "全部产品";
    filters.scene = prefix === "keyword" ? keywordDefaultScene(state.data.keyword_rows) : "全部场景";
    filters.category = filters.categoryAll;
    filters.item = [filters.itemAll];
    renderCallback();
  });
}

function setupDashboardFilters(prefix, filters, rowKey, renderCallback) {
  const rows = state.data[rowKey] || [];
  const shops = ["全部店铺", ...unique(rows.map((row) => row["店铺"]))];
  const products = ["全部产品", ...unique(rows.map((row) => row["商品品线"]))];
  const scenes = ["全部场景", ...unique(rows.map((row) => row["投放场景"]))];
  const months = ["全部月份", ...monthOptions(rows)];
  fillSelect(`${prefix}ShopFilter`, shops);
  fillSelect(`${prefix}ProductFilter`, products);
  fillSelect(`${prefix}SkuFilter`, ["全部SKU", ...skuOptions(rows)]);
  if (document.getElementById(`${prefix}SceneFilter`)) fillSelect(`${prefix}SceneFilter`, scenes);
  fillSelect(`${prefix}MonthFilter`, months);
  document.getElementById(`${prefix}StartDateFilter`).value = filters.startDate;
  document.getElementById(`${prefix}EndDateFilter`).value = filters.endDate;

  setupMultiSelect(`${prefix}ShopFilter`, "全部店铺", (values) => {
    state.shop = values;
    setMultiValue("shopFilter", state.shop);
    refreshSkuOptions();
    render();
  }, () => filters.shop);
  setupMultiSelect(`${prefix}ProductFilter`, "全部产品", (values) => {
    state.product = values;
    state.focusProduct = "默认Top3";
    setMultiValue("productFilter", state.product);
    document.getElementById("focusProductFilter").value = state.focusProduct;
    refreshSkuOptions();
    render();
  }, () => filters.product);
  setupMultiSelect(`${prefix}SkuFilter`, "全部SKU", (values) => {
    state.sku = values;
    setMultiValue("skuFilter", state.sku);
    render();
  }, () => filters.sku);
  if (document.getElementById(`${prefix}SceneFilter`)) {
    setupMultiSelect(`${prefix}SceneFilter`, "全部场景", (values) => {
      filters.scene = values;
      refreshSkuOptionsFor(prefix, filters, rowKey);
      renderCallback();
    }, () => filters.scene);
  }
  setupMultiSelect(`${prefix}MonthFilter`, "全部月份", (values) => {
    state.month = values;
    if (isAllSelected(state.month, "全部月份")) {
      state.startDate = state.data.meta.period["开始日期"];
      state.endDate = state.data.meta.period["结束日期"];
    } else {
      const ranges = state.month.map((month) => monthRange(state.data.web_rows, month)).filter((range) => range.start && range.end);
      state.startDate = ranges.map((range) => range.start).sort()[0] || state.data.meta.period["开始日期"];
      state.endDate = ranges.map((range) => range.end).sort().at(-1) || state.data.meta.period["结束日期"];
    }
    setMultiValue("monthFilter", state.month);
    document.getElementById("startDateFilter").value = state.startDate;
    document.getElementById("endDateFilter").value = state.endDate;
    refreshSkuOptions();
    render();
  }, () => filters.month);

  document.getElementById(`${prefix}StartDateFilter`).addEventListener("change", (event) => {
    state.startDate = event.target.value || state.data.meta.period["开始日期"];
    if (state.endDate && state.startDate > state.endDate) state.endDate = state.startDate;
    document.getElementById("startDateFilter").value = state.startDate;
    document.getElementById("endDateFilter").value = state.endDate;
    syncMonthFilter();
    refreshSkuOptions();
    render();
  });
  document.getElementById(`${prefix}EndDateFilter`).addEventListener("change", (event) => {
    state.endDate = event.target.value || state.data.meta.period["结束日期"];
    if (state.startDate && state.endDate < state.startDate) state.startDate = state.endDate;
    document.getElementById("startDateFilter").value = state.startDate;
    document.getElementById("endDateFilter").value = state.endDate;
    syncMonthFilter();
    refreshSkuOptions();
    render();
  });
  document.getElementById(`${prefix}ResetFilters`).addEventListener("click", () => {
    resetGlobalFilters();
    resetFilterState(filters, state.data, rows);
    if (prefix === "keyword") applyKeywordDefaultScene(filters, rows);
    render();
  });
}

function setupMultiSelect(id, allValue, onChange, getSelection = null) {
  const select = document.getElementById(id);
  select.multiple = true;
  select.classList.add("native-multi-select");
  select.dataset.allValue = allValue;
  select.dataset.enhanced = "true";
  multiSelectBindings[id] = { getSelection };

  const control = document.createElement("div");
  control.className = "multi-select";
  control.innerHTML = `<button class="multi-select-button" type="button"></button><div class="multi-select-menu"></div>`;
  select.insertAdjacentElement("afterend", control);

  const button = control.querySelector(".multi-select-button");
  const menu = control.querySelector(".multi-select-menu");
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    closeOtherMultiSelects(control);
    control.classList.toggle("open");
  });
  menu.addEventListener("click", (event) => event.stopPropagation());
  menu.addEventListener("change", (event) => {
    const checked = [...menu.querySelectorAll("input:checked")].map((input) => input.value);
    const values = normalizeMultiSelection(checked, allValue, event.target.value);
    setMultiValue(id, values);
    onChange(values);
  });
  setMultiValue(id, getStateSelectionForSelect(id));
}

function getStateSelectionForSelect(id) {
  if (multiSelectBindings[id]?.getSelection) return multiSelectBindings[id].getSelection();
  if (id === "shopFilter") return state.shop;
  if (id === "productFilter") return state.product;
  if (id === "skuFilter") return state.sku;
  if (id === "monthFilter") return state.month;
  return [];
}

function setMultiValue(id, values) {
  const select = document.getElementById(id);
  const allValue = select.dataset.allValue;
  const selected = normalizeMultiSelection(values, allValue);
  [...select.options].forEach((option) => {
    option.selected = selected.includes(option.value);
  });
  syncMultiSelect(id, selected);
}

function syncMultiSelect(id, selectedValues) {
  const select = document.getElementById(id);
  const control = select.nextElementSibling;
  if (!control || !control.classList.contains("multi-select")) return;
  const allValue = select.dataset.allValue;
  const selected = normalizeMultiSelection(selectedValues, allValue);
  const button = control.querySelector(".multi-select-button");
  const menu = control.querySelector(".multi-select-menu");
  button.textContent = selected.includes(allValue) ? allValue : selected.length <= 2 ? selected.join("、") : `已选${selected.length}项`;
  menu.innerHTML = [...select.options]
    .map((option) => `<label><input type="checkbox" value="${escapeHtml(option.value)}" ${selected.includes(option.value) ? "checked" : ""} />${escapeHtml(option.textContent)}</label>`)
    .join("");
}

function normalizeMultiSelection(values, allValue, changedValue = "") {
  const clean = unique((Array.isArray(values) ? values : [values]).filter(Boolean));
  if (!clean.length || changedValue === allValue) return [allValue];
  const withoutAll = clean.filter((value) => value !== allValue);
  return withoutAll.length ? withoutAll : [allValue];
}

function isAllSelected(values, allValue) {
  return !Array.isArray(values) || values.includes(allValue);
}

function selectedValues(values, allValue) {
  return isAllSelected(values, allValue) ? [] : values;
}

function matchesSelection(value, values, allValue) {
  return isAllSelected(values, allValue) || values.includes(value);
}

function closeOtherMultiSelects(current) {
  document.querySelectorAll(".multi-select.open").forEach((control) => {
    if (control !== current) control.classList.remove("open");
  });
}

function filterUniverse(data = state.data) {
  return [
    ...(data?.web_rows || []),
    ...(data?.keyword_rows || []),
    ...(data?.audience_rows || []),
  ];
}

function filterRowsForFilters(rows, filters, options = {}) {
  return rows.filter((row) => {
    const shopOk = matchesSelection(row["店铺"], filters.shop, "全部店铺");
    const productOk = matchesSelection(row["商品品线"], filters.product, "全部产品");
    const skuOk = options.ignoreSku || matchesSelection(row["SKU"], filters.sku, "全部SKU");
    const sceneOk = !filters.scene || matchesSelection(row["投放场景"], filters.scene, "全部场景");
    const deliveryTypeOk = matchesDeliveryType(row, filters.deliveryType || "整体");
    const dateOk = (!filters.startDate || row["日期"] >= filters.startDate) && (!filters.endDate || row["日期"] <= filters.endDate);
    return shopOk && productOk && skuOk && sceneOk && deliveryTypeOk && dateOk;
  });
}

function matchesDeliveryType(row, deliveryType) {
  if (deliveryType === "全站营销") return row["投放场景"] === "全站营销";
  if (deliveryType === "非全站营销") return row["投放场景"] !== "全站营销";
  return true;
}

document.addEventListener("click", () => {
  document.querySelectorAll(".multi-select.open").forEach((control) => control.classList.remove("open"));
});

function refreshSkuOptions() {
  const rows = state.data.web_rows.filter((row) => {
    const shopOk = matchesSelection(row["店铺"], state.shop, "全部店铺");
    const productOk = matchesSelection(row["商品品线"], state.product, "全部产品");
    const deliveryTypeOk = matchesDeliveryType(row, state.deliveryType);
    const dateOk = (!state.startDate || row["日期"] >= state.startDate) && (!state.endDate || row["日期"] <= state.endDate);
    return shopOk && productOk && deliveryTypeOk && dateOk;
  });
  const values = ["全部SKU", ...skuOptions(rows)];
  state.sku = selectedValues(state.sku, "全部SKU").filter((value) => values.includes(value));
  if (!state.sku.length) state.sku = ["全部SKU"];
  fillSelect("skuFilter", values);
  setMultiValue("skuFilter", state.sku);
}

function refreshSkuOptionsFor(prefix, filters, rowKey) {
  const rows = filterRowsForFilters(state.data[rowKey] || [], filters, { ignoreSku: true });
  const values = ["全部SKU", ...skuOptions(rows)];
  filters.sku = selectedValues(filters.sku, "全部SKU").filter((value) => values.includes(value));
  if (!filters.sku.length) filters.sku = ["全部SKU"];
  fillSelect(`${prefix}SkuFilter`, values);
  setMultiValue(`${prefix}SkuFilter`, filters.sku);
}

function syncMonthFilter() {
  const startMonth = monthKey(state.startDate);
  const endMonth = monthKey(state.endDate);
  const values = [...document.getElementById("monthFilter").options].map((option) => option.value);
  state.month = startMonth && startMonth === endMonth && values.includes(startMonth) ? [startMonth] : ["全部月份"];
  setMultiValue("monthFilter", state.month);
}

function syncMonthFilterFor(prefix, filters, rowKey) {
  const startMonth = monthKey(filters.startDate);
  const endMonth = monthKey(filters.endDate);
  const values = [...document.getElementById(`${prefix}MonthFilter`).options].map((option) => option.value);
  filters.month = startMonth && startMonth === endMonth && values.includes(startMonth) ? [startMonth] : ["全部月份"];
  setMultiValue(`${prefix}MonthFilter`, filters.month);
}

function refreshFocusProductOptions(products) {
  const available = products.map((item) => item["商品品线"]);
  const selectedProducts = selectedValues(state.product, "全部产品");
  const values = selectedProducts.length === 1 ? ["默认Top3", selectedProducts[0]] : ["默认Top3", ...available];
  if (state.focusProduct !== "默认Top3" && !values.includes(state.focusProduct)) state.focusProduct = "默认Top3";
  fillSelect("focusProductFilter", unique(values));
  document.getElementById("focusProductFilter").value = state.focusProduct;
}

function focusProductNames(products) {
  const selectedProducts = selectedValues(state.product, "全部产品");
  if (selectedProducts.length === 1) return [selectedProducts[0]];
  if (state.focusProduct !== "默认Top3") return [state.focusProduct];
  return products.slice(0, 3).map((item) => item["商品品线"]);
}

function render() {
  document.getElementById("periodText").textContent = `统计周期：${state.startDate} 至 ${state.endDate}`;
  const rows = filteredRows();
  const totals = addRates(sumRows(rows));
  const trend = aggregate(rows, ["日期"]).sort((a, b) => a["日期"].localeCompare(b["日期"]));
  const products = addShares(aggregate(rows, ["商品品线"]));
  refreshFocusProductOptions(products);
  const topProducts = focusProductNames(products);
  const productScenes = aggregate(rows, ["商品品线", "投放场景"]);
  const scenes = addShares(aggregate(rows, ["投放场景"]));

  renderKpis(totals);
  renderAnalysis("overviewSummary", overviewSummary(totals, rows));
  renderValueChain(totals, rows, comparisonRows());
  renderAnalysis("trendSummary", trendSummary(totals, trend));
  renderTrendChart("overallTrendChart", trend, "全品投放趋势");
  renderProductTrends(rows, topProducts);
  renderAnalysis("shareSummary", shareSummary(products));
  renderShareChart("shareChart", products);
  renderAnalysis("sceneSummary", sceneSummary(productScenes, scenes, products));
  renderAnalysis("sceneComparison", sceneComparisonSummary(rows, comparisonRows(), state.sceneMode));
  renderSceneChart("sceneChart", productScenes, scenes, products);
  renderAnalysis("detailSummary", detailSummary(products, totals));
  renderTable(products, rows, totals);
  syncDimensionFiltersFromGlobal();
  renderKeywordDashboard();
  renderAudienceDashboard();
}

function renderKeywordDashboard() {
  renderDimensionAnalysis({
    rowKey: "keyword_rows",
    filters: state.keywordFilters,
    summaryId: "keywordSummary",
    chartId: "keywordChart",
    tableId: "keywordRows",
    noteId: "keywordTableNote",
    title: "关键词",
    categoryKey: "关键词分类",
    nameKey: "关键词",
    detailFilters: state.keywordDetailFilters,
    categoryAll: "全部关键词分类",
    itemAll: "全部关键词",
  });
}

function renderAudienceDashboard() {
  renderDimensionAnalysis({
    rowKey: "audience_rows",
    filters: state.audienceFilters,
    summaryId: "audienceSummary",
    chartId: "audienceChart",
    tableId: "audienceRows",
    noteId: "audienceTableNote",
    title: "人群",
    categoryKey: "人群分类",
    nameKey: "人群名称",
    detailFilters: state.audienceDetailFilters,
    categoryAll: "全部人群分类",
    itemAll: "全部人群",
  });
}

function filteredRows() {
  return state.data.web_rows.filter((row) => {
    const shopOk = matchesSelection(row["店铺"], state.shop, "全部店铺");
    const productOk = matchesSelection(row["商品品线"], state.product, "全部产品");
    const skuOk = matchesSelection(row["SKU"], state.sku, "全部SKU");
    const deliveryTypeOk = matchesDeliveryType(row, state.deliveryType);
    const dateOk = (!state.startDate || row["日期"] >= state.startDate) && (!state.endDate || row["日期"] <= state.endDate);
    return shopOk && productOk && skuOk && deliveryTypeOk && dateOk;
  });
}

function filteredDimensionRows(rowKey, filters) {
  return filterRowsForFilters(state.data[rowKey] || [], filters || createFilterState(state.data));
}

function renderKpis(totals) {
  const previousRows = comparisonRows();
  const previousTotals = addRates(sumRows(previousRows));
  const kpis = [
    ["总花费", fmtScaledValue(totals["花费"]), "消耗金额", kpiMom(totals["花费"], previousTotals["花费"], "neutral", previousRows.length)],
    ["ROI", fmt2(totals["ROI"]), "GMV / 花费", kpiMom(totals["ROI"], previousTotals["ROI"], "higher", previousRows.length)],
    ["总订单行", fmtScaledValue(totals["订单"]), "订单行", kpiMom(totals["订单"], previousTotals["订单"], "higher", previousRows.length)],
    ["总成交金额", fmtScaledValue(totals["GMV"]), "GMV", kpiMom(totals["GMV"], previousTotals["GMV"], "higher", previousRows.length)],
    ["总展现量", fmtScaledValue(totals["展现"]), "展现", kpiMom(totals["展现"], previousTotals["展现"], "higher", previousRows.length)],
    ["总点击量", fmtScaledValue(totals["点击"]), "点击", kpiMom(totals["点击"], previousTotals["点击"], "higher", previousRows.length)],
    ["CPC", fmt2(totals["CPC"]), "元/点击", kpiMom(totals["CPC"], previousTotals["CPC"], "lower", previousRows.length)],
    ["CTR", pct1(totals["CTR"]), "点击 / 展现", kpiMom(totals["CTR"], previousTotals["CTR"], "higher", previousRows.length)],
    ["CVR", pct1(totals["CVR"]), "订单 / 点击", kpiMom(totals["CVR"], previousTotals["CVR"], "higher", previousRows.length)],
    ["ASP", fmt2(totals["ASP"]), "GMV / 订单行", kpiMom(totals["ASP"], previousTotals["ASP"], "higher", previousRows.length)],
    ["新客数量", fmtScaledValue(totals["新客数"]), "新客", kpiMom(totals["新客数"], previousTotals["新客数"], "higher", previousRows.length)],
    ["新客占比", pct0(totals["新客数占比"]), "新客 / 订单行", kpiMom(totals["新客数占比"], previousTotals["新客数占比"], "higher", previousRows.length)],
  ];
  document.getElementById("kpiGrid").innerHTML = kpis
    .map(
      ([label, value, note, mom]) => `<div class="kpi-card">
        <span>${label}</span>
        <strong>${value}</strong>
        <small>${note}</small>
        <em class="kpi-mom ${mom.className}">${mom.text}</em>
      </div>`
    )
    .join("");
}

function renderValueChain(totals, currentRows, previousRows) {
  const target = document.getElementById("valueChain");
  const previous = addRates(sumRows(previousRows));
  const hasComparison = previousRows.length && Number(previous["花费"]) && Number(previous["CPC"]);
  if (!hasComparison) {
    target.innerHTML = `<div class="value-chain-title"><strong>GMV = 花费 ×（CVR × ASP ÷ CPC）</strong></div><p class="value-chain-empty">当前筛选范围暂无可用环比基准，暂不展示 GMV 影响拆解。</p>`;
    return;
  }

  const baseSpend = Number(previous["花费"] || 0);
  const baseCvr = Number(previous["CVR"] || 0);
  const baseAsp = Number(previous["ASP"] || 0);
  const baseCpc = Number(previous["CPC"] || 0);
  const currentSpend = Number(totals["花费"] || 0);
  const currentCvr = Number(totals["CVR"] || 0);
  const currentAsp = Number(totals["ASP"] || 0);
  const currentCpc = Number(totals["CPC"] || 0);
  const spendImpact = (currentSpend - baseSpend) * baseCvr * baseAsp / baseCpc;
  const cvrImpact = currentSpend * (currentCvr - baseCvr) * baseAsp / baseCpc;
  const aspImpact = currentSpend * currentCvr * (currentAsp - baseAsp) / baseCpc;
  const cpcImpact = currentSpend * currentCvr * currentAsp * (1 / currentCpc - 1 / baseCpc);
  const factors = [
    { label: "花费", value: fmtAnalysisValue(currentSpend), delta: valueChainDelta(currentSpend, baseSpend), impact: spendImpact },
    { label: "CVR", value: pct1(currentCvr), delta: valueChainDelta(currentCvr, baseCvr, true), impact: cvrImpact },
    { label: "ASP", value: fmt2(currentAsp), delta: valueChainDelta(currentAsp, baseAsp), impact: aspImpact },
    { label: "CPC", value: fmt2(currentCpc), delta: valueChainDelta(currentCpc, baseCpc), impact: cpcImpact },
  ];
  const productDrivers = valueChainProductDrivers(currentRows, previousRows);
  const positive = factors.filter((factor) => factor.impact > 0).sort((a, b) => b.impact - a.impact).slice(0, 2);
  const negative = factors.filter((factor) => factor.impact < 0).sort((a, b) => a.impact - b.impact).slice(0, 2);
  const gmvChange = Number(totals["GMV"] || 0) - Number(previous["GMV"] || 0);
  const spendChange = currentSpend - baseSpend;
  const gmvChangeRate = div(gmvChange, Number(previous["GMV"] || 0));
  const spendChangeRate = div(spendChange, baseSpend);
  const insightTone = (impact) => {
    if (!gmvChange || !impact) return "neutral";
    return Math.sign(impact) === Math.sign(gmvChange) ? "aligned" : "opposed";
  };
  const factorInsight = (label, factor, source) => {
    if (!factor) return "";
    const sourceText = source
      ? `；在该指标下，GMV影响最大的产品是 ${escapeHtml(source.product)}（${valueChainProductMetricChange(source)}，影响GMV ${signedAnalysisValue(source.impact)}）`
      : "";
    return {
      label,
      content: `<span class="value-chain-insight-tag ${insightTone(factor.impact)}">${valueChainFactorMovement(factor)}，对GMV影响 ${signedAnalysisValue(factor.impact)}${sourceText}</span>`,
    };
  };
  const oppositeDirection = spendChange && gmvChange && Math.sign(spendChange) !== Math.sign(gmvChange);
  const gmvDominates = gmvChange && Math.abs(gmvChangeRate) >= Math.abs(spendChangeRate);
  const onlyGmvDirection = Boolean(oppositeDirection || gmvDominates);
  const sameDirectionWithOffset = spendChange && gmvChange && !oppositeDirection && Math.abs(gmvChangeRate) < Math.abs(spendChangeRate);
  const scenarioText = valueChainScenarioText(spendChangeRate, gmvChangeRate);
  const insights = [];
  const addInsights = (label, drivers) => {
    drivers.forEach((factor) => insights.push(factorInsight(label, factor, valueChainPrimaryProductDriver(productDrivers, factor))));
  };
  if (onlyGmvDirection) {
    addInsights(`GMV${gmvChange > 0 ? "上升" : "下降"}主要影响指标`, gmvChange > 0 ? positive : negative);
  } else if (sameDirectionWithOffset) {
    if (gmvChange > 0) {
      addInsights("GMV上升主要影响指标", positive);
      addInsights("GMV下降主要影响指标", negative);
    } else {
      addInsights("GMV下降主要影响指标", negative);
      addInsights("GMV上升主要影响指标", positive);
    }
  } else {
    addInsights("主要拉动指标", positive);
    addInsights("主要拖累指标", negative);
  }
  target.innerHTML = `<div class="value-chain-title"><strong>GMV = 花费 ×（CVR × ASP ÷ CPC）</strong><small>环比 GMV ${signedAnalysisValue(Number(totals["GMV"] || 0) - Number(previous["GMV"] || 0))}</small></div>
    <div class="value-chain-factors">${factors.map((factor) => valueChainFactor(factor)).join("")}</div>
    <div class="value-chain-insight"><strong class="value-chain-scenario">${scenarioText}</strong>${insights
      .filter(Boolean)
      .map((insight, index, items) => `<div class="value-chain-insight-group"><strong>${index === 0 || insight.label !== items[index - 1].label ? `${insight.label}：` : ""}</strong><span class="value-chain-insight-row"><b>${numberMarker(index)}</b>${insight.content}</span></div>`)
      .join("")}</div>`;
}

function numberMarker(index) {
  return ["①", "②", "③", "④"][index] || `${index + 1}.`;
}

function valueChainScenarioText(spendChangeRate, gmvChangeRate) {
  if (!spendChangeRate || !gmvChangeRate) return "场景：消耗或GMV环比变化不显著，展示主要拉动与拖累。";
  const spendUp = spendChangeRate > 0;
  const gmvUp = gmvChangeRate > 0;
  const gmvDominates = Math.abs(gmvChangeRate) >= Math.abs(spendChangeRate);
  if (spendUp && !gmvUp) return "场景：消耗提升、GMV下降，仅定位GMV下降的主要影响。";
  if (!spendUp && gmvUp) return "场景：消耗下降、GMV提升，仅定位GMV提升的主要影响。";
  if (!spendUp && !gmvUp) {
    return gmvDominates
      ? "场景：消耗下降、GMV下降，且GMV降幅不小于消耗降幅，仅定位GMV下降的主要影响。"
      : "场景：消耗下降、GMV下降，但GMV降幅小于消耗降幅，同时定位GMV下降与GMV上升的主要影响。";
  }
  return gmvDominates
    ? "场景：消耗提升、GMV提升，且GMV升幅不小于消耗升幅，仅定位GMV提升的主要影响。"
    : "场景：消耗提升、GMV提升，但GMV升幅小于消耗升幅，同时定位GMV提升与GMV下降的主要影响。";
}

function valueChainProductDrivers(currentRows, previousRows) {
  const currentByProduct = new Map(aggregate(currentRows, ["商品品线"]).map((row) => [row["商品品线"], addRates(row)]));
  const previousByProduct = new Map(aggregate(previousRows, ["商品品线"]).map((row) => [row["商品品线"], addRates(row)]));
  const products = [...new Set([...currentByProduct.keys(), ...previousByProduct.keys()])];
  return products.flatMap((product) => {
    const current = currentByProduct.get(product) || addRates(sumRows([]));
    const previous = previousByProduct.get(product) || addRates(sumRows([]));
    const baseSpend = Number(previous["花费"] || 0);
    const baseCvr = Number(previous["CVR"] || 0);
    const baseAsp = Number(previous["ASP"] || 0);
    const baseCpc = Number(previous["CPC"] || 0);
    const currentSpend = Number(current["花费"] || 0);
    const currentCvr = Number(current["CVR"] || 0);
    const currentAsp = Number(current["ASP"] || 0);
    const currentCpc = Number(current["CPC"] || 0);
    if (!baseSpend || !baseCpc) return [];
    return [
      { product, label: "花费", previousValue: baseSpend, currentValue: currentSpend, impact: (currentSpend - baseSpend) * baseCvr * baseAsp / baseCpc },
      { product, label: "CVR", previousValue: baseCvr, currentValue: currentCvr, impact: currentSpend * (currentCvr - baseCvr) * baseAsp / baseCpc },
      { product, label: "ASP", previousValue: baseAsp, currentValue: currentAsp, impact: currentSpend * currentCvr * (currentAsp - baseAsp) / baseCpc },
      { product, label: "CPC", previousValue: baseCpc, currentValue: currentCpc, impact: currentCpc ? currentSpend * currentCvr * currentAsp * (1 / currentCpc - 1 / baseCpc) : 0 },
    ];
  });
}

function valueChainPrimaryProductDriver(productDrivers, factor) {
  if (!factor) return null;
  return productDrivers
    .filter((driver) => driver.label === factor.label && Math.sign(driver.impact) === Math.sign(factor.impact))
    .sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact))[0] || null;
}

function valueChainProductMetricChange(driver) {
  const previous = Number(driver.previousValue || 0);
  const current = Number(driver.currentValue || 0);
  const isRate = driver.label === "CVR";
  const formatValue = (value) => {
    if (driver.label === "花费") return fmtAnalysisValue(value);
    return isRate ? pct1(value) : fmt2(value);
  };
  return `${driver.label} 由 ${formatValue(previous)} 变为 ${formatValue(current)}，${valueChainMovement(driver.label, current, previous, isRate)}`;
}

function valueChainFactorMovement(factor) {
  const value = String(factor.delta || "");
  const isNegative = value.startsWith("-");
  const amount = value.replace(/^[+-]/, "") || "0";
  const direction = factor.label === "CPC" && !isNegative ? "上涨" : isNegative ? "下降" : "上升";
  return `${factor.label}${direction}${amount}`;
}

function valueChainMovement(label, current, previous, isRate = false) {
  const isNegative = current < previous;
  const direction = label === "CPC" && !isNegative ? "上涨" : isNegative ? "下降" : "上升";
  const amount = isRate
    ? pctPoint(current - previous)
    : pct0(Math.abs(div(current - previous, previous)));
  return `${direction}${amount}`;
}

function valueChainImpactFactors(current, previous) {
  const baseSpend = Number(previous["花费"] || 0);
  const baseCvr = Number(previous["CVR"] || 0);
  const baseAsp = Number(previous["ASP"] || 0);
  const baseCpc = Number(previous["CPC"] || 0);
  const currentSpend = Number(current["花费"] || 0);
  const currentCvr = Number(current["CVR"] || 0);
  const currentAsp = Number(current["ASP"] || 0);
  const currentCpc = Number(current["CPC"] || 0);
  if (!baseSpend || !baseCpc) return [];
  return [
    { label: "花费", impact: (currentSpend - baseSpend) * baseCvr * baseAsp / baseCpc },
    { label: "CVR", impact: currentSpend * (currentCvr - baseCvr) * baseAsp / baseCpc },
    { label: "ASP", impact: currentSpend * currentCvr * (currentAsp - baseAsp) / baseCpc },
    { label: "CPC", impact: currentCpc ? currentSpend * currentCvr * currentAsp * (1 / currentCpc - 1 / baseCpc) : 0 },
  ];
}

function valueChainFactor({ label, value, delta, impact }) {
  const impactClass = impact > 0 ? "positive" : impact < 0 ? "negative" : "neutral";
  return `<div class="value-chain-factor ${impactClass}"><span>${label}</span><strong>${value}</strong><div class="value-chain-meta"><small>环比 ${delta}</small><em title="${valueChainImpactFormula(label)}">影响 GMV ${signedAnalysisValue(impact)}</em></div></div>`;
}

function valueChainImpactFormula(label) {
  const formulas = {
    "花费": "（本期花费－上期花费）× 上期CVR × 上期ASP ÷ 上期CPC",
    "CVR": "本期花费 ×（本期CVR－上期CVR）× 上期ASP ÷ 上期CPC",
    "ASP": "本期花费 × 本期CVR ×（本期ASP－上期ASP）÷ 上期CPC",
    "CPC": "本期花费 × 本期CVR × 本期ASP ×（1÷本期CPC－1÷上期CPC）",
  };
  return formulas[label] || "按 GMV 价值链的环比拆解计算";
}

function valueChainDelta(current, previous, isRate = false) {
  const difference = Number(current || 0) - Number(previous || 0);
  const sign = difference > 0 ? "+" : difference < 0 ? "-" : "";
  return isRate ? `${sign}${pctPoint(difference)}` : `${sign}${pct0(Math.abs(div(difference, previous)))}`;
}

function renderProductTrends(rows, productNames) {
  const grid = document.getElementById("productTrendGrid");
  grid.classList.toggle("single-product", productNames.length === 1);
  grid.innerHTML = productNames
    .map((product) => {
      const productRows = rows.filter((row) => row["商品品线"] === product);
      const trend = aggregate(productRows, ["日期"]).sort((a, b) => a["日期"].localeCompare(b["日期"]));
      const id = `product-chart-${slug(product)}`;
      const summary = productTrendSummary(product, trend, addRates(sumRows(productRows)));
      return `<article class="product-card">
        <div class="analysis-card">${summary}</div>
        <div id="${id}" class="chart-frame"></div>
      </article>`;
    })
    .join("");
  productNames.forEach((product) => {
    const productRows = rows.filter((row) => row["商品品线"] === product);
    const trend = aggregate(productRows, ["日期"]).sort((a, b) => a["日期"].localeCompare(b["日期"]));
    renderTrendChart(`product-chart-${slug(product)}`, trend, `${product} 趋势`);
  });
}

function renderTrendChart(id, rows, title) {
  const el = document.getElementById(id);
  if (!rows.length) {
    el.innerHTML = emptySvg("暂无趋势数据");
    return;
  }
  const isProductChart = id.startsWith("product-chart-");
  const width = isProductChart ? 760 : 980;
  const height = isProductChart ? 430 : 350;
  const pad = isProductChart
    ? { top: 68, right: 32, bottom: 52, left: 50 }
    : { top: 76, right: 40, bottom: 54, left: 58 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const topH = isProductChart ? 172 : 118;
  const gap = isProductChart ? 18 : 22;
  const bottomY = pad.top + topH + gap;
  const bottomH = plotH - topH - gap;
  const avgSummary = trendAverageSummary(rows);
  const maxBar = Math.max(1, ...rows.flatMap((row) => [row["花费"], row["GMV"]]));
  const xStep = plotW / rows.length;
  const barW = Math.max(4, Math.min(12, xStep * 0.28));
  const metrics = [
    ["CPC", "CPC", colors.cpc, 2.6],
    ["CTR", "CTR", colors.ctr, 2.6],
    ["CVR", "CVR", colors.cvr, 2.6],
    ["ROI", "ROI", colors.roi, 2.6],
  ];
  const lines = metrics.map(([key, label, color, stroke]) => {
    const values = rows.map((row) => row[key] || 0);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const points = values.map((value, idx) => {
      const x = pad.left + idx * xStep + xStep / 2;
      const normalized = max === min ? 0.5 : (value - min) / (max - min);
      const y = pad.top + topH - normalized * topH;
      return [x, y];
    });
    return { label, color, stroke, path: smoothPath(points) };
  });
  const bars = rows
    .map((row, idx) => {
      const x = pad.left + idx * xStep + xStep / 2;
      const spendH = (row["花费"] / maxBar) * bottomH;
      const gmvH = (row["GMV"] / maxBar) * bottomH;
      return `<rect x="${x - barW - 1}" y="${bottomY + bottomH - spendH}" width="${barW}" height="${spendH}" rx="4" fill="${colors.spend}" />
        <rect x="${x + 1}" y="${bottomY + bottomH - gmvH}" width="${barW}" height="${gmvH}" rx="4" fill="${colors.gmv}" />`;
    })
    .join("");
  const labels = rows
    .map((row, idx) => {
      if (idx % 3 !== 0 && idx !== rows.length - 1) return "";
      const x = pad.left + idx * xStep + xStep / 2;
      return `<text class="tick" x="${x}" y="${height - 18}" text-anchor="middle">${dateLabel(row["日期"])}</text>`;
    })
    .join("");
  const lineSvg = lines.map((line) => `<path d="${line.path}" fill="none" stroke="${line.color}" stroke-width="${line.stroke}" stroke-linecap="round" />`).join("");
  el.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(title)}">
    <text class="chart-title" x="${pad.left}" y="24">${escapeHtml(title)}</text>
    <text class="axis-label" x="${pad.left}" y="48">上：效率指标趋势</text>
    <text class="chart-avg-label" x="${width - pad.right}" y="20" text-anchor="end">日均 花费 ${avgSummary.spend}｜GMV ${avgSummary.gmv}｜订单 ${avgSummary.orders}</text>
    <text class="chart-avg-label muted" x="${width - pad.right}" y="38" text-anchor="end">日均 展现 ${avgSummary.impressions}｜点击 ${avgSummary.clicks}</text>
    <text class="chart-avg-label muted" x="${width - pad.right}" y="56" text-anchor="end">汇总 ROI ${avgSummary.roi}｜CPC ${avgSummary.cpc}｜CTR ${avgSummary.ctr}｜CVR ${avgSummary.cvr}｜ASP ${avgSummary.asp}</text>
    <text class="axis-label" x="${pad.left}" y="${bottomY - 8}">下：花费 / GMV</text>
    <line x1="${pad.left}" x2="${width - pad.right}" y1="${bottomY + bottomH}" y2="${bottomY + bottomH}" stroke="#e5eae7" />
    ${bars}
    ${lineSvg}
    <line class="trend-guide" x1="${pad.left}" x2="${pad.left}" y1="${pad.top}" y2="${bottomY + bottomH}" />
    ${labels}
    <rect class="trend-hit-area" x="${pad.left}" y="${pad.top}" width="${plotW}" height="${plotH}" fill="transparent" />
  </svg><div class="trend-tooltip"></div>${legend([
    ["花费", colors.spend],
    ["GMV", colors.gmv],
    ["CPC", colors.cpc],
    ["CTR", colors.ctr],
    ["CVR", colors.cvr],
    ["ROI", colors.roi],
  ])}`;
  attachTrendTooltip(el, rows, { width, height, pad, plotW, plotH, xStep, bottomY, bottomH });
}

function attachTrendTooltip(container, rows, layout) {
  const svg = container.querySelector("svg");
  const hitArea = container.querySelector(".trend-hit-area");
  const guide = container.querySelector(".trend-guide");
  const tooltip = container.querySelector(".trend-tooltip");
  if (!svg || !hitArea || !guide || !tooltip) return;
  let locked = false;

  const showAt = (event) => {
    const rect = svg.getBoundingClientRect();
    const xSvg = ((event.clientX - rect.left) / rect.width) * layout.width;
    const rawIndex = Math.round((xSvg - layout.pad.left - layout.xStep / 2) / layout.xStep);
    const index = Math.max(0, Math.min(rows.length - 1, rawIndex));
    const row = rows[index];
    const x = layout.pad.left + index * layout.xStep + layout.xStep / 2;
    guide.setAttribute("x1", x);
    guide.setAttribute("x2", x);
    guide.classList.add("visible");
    tooltip.innerHTML = trendTooltipHtml(row);
    tooltip.classList.add("visible");

    const xPx = (x / layout.width) * rect.width;
    const yPx = (layout.pad.top / layout.height) * rect.height;
    const tooltipWidth = tooltip.offsetWidth || 210;
    const left = Math.max(8, Math.min(rect.width - tooltipWidth - 8, xPx + 12));
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${Math.max(8, yPx + 8)}px`;
  };

  hitArea.addEventListener("pointermove", (event) => {
    if (!locked) showAt(event);
  });
  hitArea.addEventListener("click", (event) => {
    locked = !locked;
    showAt(event);
    tooltip.classList.toggle("locked", locked);
  });
  hitArea.addEventListener("pointerleave", () => {
    if (locked) return;
    guide.classList.remove("visible");
    tooltip.classList.remove("visible");
  });
}

function trendTooltipHtml(row) {
  return `<strong>${dateLabel(row["日期"])}</strong>
    <dl>
      <dt>花费</dt><dd>${fmtAnalysisValue(row["花费"])}</dd>
      <dt>GMV</dt><dd>${fmtAnalysisValue(row["GMV"])}</dd>
      <dt>CPC</dt><dd>${fmt2(row["CPC"])}</dd>
      <dt>CTR</dt><dd>${pct1(row["CTR"])}</dd>
      <dt>CVR</dt><dd>${pct1(row["CVR"])}</dd>
      <dt>ROI</dt><dd>${fmt2(row["ROI"])}</dd>
    </dl>`;
}

function renderShareChart(id, products) {
  const el = document.getElementById(id);
  if (!products.length) {
    el.innerHTML = emptySvg("暂无产品占比数据");
    return;
  }
  // Keep every product with spend in the active filter; the SVG grows with the list.
  const rows = products.filter((row) => Number(row["花费"] || 0) > 0);
  const previousProducts = addShares(aggregate(comparisonRows(), ["商品品线"]));
  const previousShareMap = new Map(previousProducts.map((row) => [row["商品品线"], { spend: Number(row["花费占比"] || 0), gmv: Number(row["GMV占比"] || 0) }]));
  const shareChange = (row, key) => {
    const previous = previousShareMap.get(row["商品品线"]) || { spend: 0, gmv: 0 };
    const current = key === "gmv" ? Number(row["GMV占比"] || 0) : Number(row["花费占比"] || 0);
    const changePct = Math.round((current - previous[key]) * 100);
    return {
      text: `${changePct > 0 ? "+" : ""}${changePct}pct`,
      className: changePct > 0 ? "share-change-up" : changePct < 0 ? "share-change-down" : "share-change-flat",
    };
  };
  const width = 1080;
  const rowH = 38;
  const height = 78 + rows.length * rowH;
  const left = 300;
  const right = 120;
  const plotW = width - left - right;
  const max = Math.max(0.01, ...rows.flatMap((row) => [row["花费占比"], row["GMV占比"]]));
  const body = rows
    .map((row, idx) => {
      const y = 54 + idx * rowH;
      const label = String(row["商品品线"] || "-");
      const labelAttrs = fitSvgTextAttrs(label, left - 34, 12, 9);
      const spendW = (row["花费占比"] / max) * plotW;
      const gmvW = (row["GMV占比"] / max) * plotW;
      const spendLabelX = Math.min(width - 48, left + spendW + 8);
      const gmvLabelX = Math.min(width - 48, left + gmvW + 8);
      return `<text class="tick share-product-label" x="${left - 16}" y="${y + 13}" text-anchor="end" font-size="${labelAttrs.fontSize}"${labelAttrs.textLength}><title>${escapeHtml(label)}</title>${escapeHtml(label)}</text>
        <rect x="${left}" y="${y}" width="${spendW}" height="11" rx="4" fill="${colors.spend}" />
        <rect x="${left}" y="${y + 15}" width="${gmvW}" height="11" rx="4" fill="${colors.orange || "#ed7d31"}" />
        <text class="tick share-value-label" x="${spendLabelX}" y="${y + 10}">${pct0(row["花费占比"])} <tspan class="${shareChange(row, "spend").className}" dx="7">（${shareChange(row, "spend").text}）</tspan></text>
        <text class="tick share-value-label" x="${gmvLabelX}" y="${y + 25}">${pct0(row["GMV占比"])} <tspan class="${shareChange(row, "gmv").className}" dx="7">（${shareChange(row, "gmv").text}）</tspan></text>`;
    })
    .join("");
  el.innerHTML = `<svg viewBox="0 0 ${width} ${height}">
    <text class="chart-title" x="18" y="24">投产结构</text>
    ${body}
  </svg>${legend([
    ["消耗占比", colors.spend],
    ["产出占比", "#ed7d31"],
  ])}`;
}

function renderSceneChart(id, productScenes, scenes, products) {
  const el = document.getElementById(id);
  if (!productScenes.length || !scenes.length) {
    el.innerHTML = emptySvg("暂无场景结构数据");
    return;
  }
  const sceneTotals = Object.fromEntries(scenes.map((scene) => [scene["投放场景"], scene["花费"]]));
  const productTotals = Object.fromEntries(products.map((product) => [product["商品品线"], product["花费"]]));
  const totalSpend = scenes.reduce((sum, scene) => sum + scene["花费"], 0);
  const axisSource = state.sceneMode === "product" ? products : scenes;
  const axisRows = axisSource.filter((row) => Number(row["花费"] || 0) > 0);
  // Use a stable coordinate scale and natural line wrapping for dense labels.
  const width = Math.max(1180, axisRows.length * 100 + 76);
  const labelSlotWidth = Math.max(62, ((width - 54 - 22) / Math.max(1, axisRows.length)) * 0.82);
  const labelCharsPerLine = state.sceneMode === "scene"
    ? 14
    : Math.max(6, Math.min(14, Math.floor(labelSlotWidth / 10)));
  const maxLabelLines = 2;
  const height = 350;
  const pad = { top: 36, right: 22, bottom: 64, left: 54 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const axisNames = axisRows.map((row) => state.sceneMode === "product" ? row["商品品线"] : row["投放场景"]);
  const step = plotW / axisRows.length;
  const barW = Math.min(54, step * 0.52);
  const lookup = new Map(productScenes.map((row) => [`${row["商品品线"]}|${row["投放场景"]}`, row["花费"]]));
  const productNames = products
    .map((product) => product["商品品线"])
    .filter((productName) => axisNames.some((axisName) => Number(lookup.get(`${productName}|${axisName}`) || 0) > 0));
  const sceneNames = scenes
    .map((scene) => scene["投放场景"])
    .filter((sceneName) => axisNames.some((axisName) => Number(lookup.get(`${axisName}|${sceneName}`) || 0) > 0));
  const stackNamesForChart = state.sceneMode === "product" ? sceneNames : productNames;
  const stackColorMap = new Map(stackNamesForChart.map((name, idx) => [name, stackPalette[idx % stackPalette.length]]));
  const bars = axisRows
    .map((axisRow, axisIdx) => {
      let yCursor = pad.top + plotH;
      const axisName = state.sceneMode === "product" ? axisRow["商品品线"] : axisRow["投放场景"];
      const axisSpend = state.sceneMode === "product" ? productTotals[axisName] || 0 : sceneTotals[axisName] || 0;
      const x = pad.left + axisIdx * step + step / 2 - barW / 2;
      const segments = stackNamesForChart
        .map((stackName, stackIdx) => {
          let value = 0;
          if (state.sceneMode === "product") {
            value = lookup.get(`${axisName}|${stackName}`) || 0;
          } else {
            value = lookup.get(`${stackName}|${axisName}`) || 0;
          }
          value = Math.max(0, value);
          const share = axisSpend ? value / axisSpend : 0;
          const h = share * plotH;
          yCursor -= h;
          const label = share >= 0.05 && h > 14 ? `<text class="bar-label" x="${x + barW / 2}" y="${yCursor + h / 2 + 4}" text-anchor="middle">${pct0(share)}</text>` : "";
          return `<rect x="${x}" y="${yCursor}" width="${barW}" height="${h}" rx="3" fill="${stackColorMap.get(stackName) || sceneStackColor(stackName, stackIdx)}" stroke="#ffffff" stroke-width="0.8" />${label}`;
        })
        .join("");
      return `${segments}${axisLabelSvg(axisName, pct0(totalSpend ? axisSpend / totalSpend : 0), x + barW / 2, pad.top + plotH + 17, labelSlotWidth, labelCharsPerLine, maxLabelLines)}`;
    })
    .join("");
  el.innerHTML = `<svg viewBox="0 0 ${width} ${height}">
    <text class="chart-title" x="${pad.left}" y="24">产品*营销场景结构</text>
    <line x1="${pad.left}" x2="${width - pad.right}" y1="${pad.top + plotH}" y2="${pad.top + plotH}" stroke="#e5eae7" />
    ${bars}
  </svg>${legend(stackNamesForChart.map((name) => [name, stackColorMap.get(name) || sceneStackColor(name, 0)]))}`;
}

function renderTable(products, filteredDataRows, totals) {
  const shopRows = addSharesAgainstTotal(aggregate(filteredDataRows, ["店铺"]), totals);
  const summaryRows = [
    { ...totals, "商品品线": "整体汇总", "花费占比": 1, "GMV占比": 1, _summaryType: "overall" },
    ...shopRows.map((row) => ({ ...row, "商品品线": `${row["店铺"]}汇总`, _summaryType: "shop" })),
  ];
  const htmlRows = [
    ...summaryRows.map((row) => detailRowHtml(row, true)),
    ...products.map((row) => detailRowHtml(row, false)),
  ].join("");
  document.getElementById("detailRows").innerHTML = htmlRows || `<tr><td colspan="15">暂无数据</td></tr>`;
}

function renderDimensionAnalysis(config) {
  const rows = filteredDimensionRows(config.rowKey, config.filters);
  const totals = addRates(sumRows(rows));
  const categories = addSharesAgainstTotal(aggregate(rows, [config.categoryKey]), totals).filter((row) => row["花费"] > 0);
  const items = addSharesAgainstTotal(aggregate(rows, ["商品品线", config.categoryKey, config.nameKey]), totals).filter((row) => row["花费"] > 0);
  updateDimensionDetailControls(config, rows);
  const tableRows = dimensionDetailRows(rows, config, totals);
  const productSummary = dimensionProductSummaryRow(rows, config, totals);
  const categorySummary = dimensionCategorySummaryRow(rows, config, totals);
  renderAnalysis(config.summaryId, dimensionSummary(config, totals, categories, items));
  renderRankChart(config.chartId, categories, config.categoryKey, `${config.title}分类消耗占比`);
  renderDimensionTable(config.tableId, tableRows, config, totals, [productSummary, categorySummary].filter(Boolean));
}

function dimensionSummary(config, totals, categories, items) {
  if (!items.length) {
    return `<h3>${config.title}分析</h3><p>当前筛选范围暂无${config.title}数据。</p>`;
  }
  if (config.title === "关键词") {
    return keywordDimensionSummary(config, totals, categories, items);
  }
  if (config.title === "人群") {
    return audienceDimensionSummary(config, totals, categories, items);
  }
  const topCategory = maxBy(categories, "花费");
  const topItem = maxBy(items, "花费");
  const lowRoiItems = items.filter((row) => Number(row["ROI"] || 0) > 0 && Number(row["ROI"] || 0) < Number(totals["ROI"] || 0));
  return `<h3>${config.title}分析</h3>
    <p>筛选范围内${config.title}消耗 <strong>${fmtAnalysisValue(totals["花费"])}</strong>，GMV <strong>${fmtAnalysisValue(totals["GMV"])}</strong>，ROI <strong>${fmt2(totals["ROI"])}</strong>；CPC <strong>${fmt2(totals["CPC"])}</strong>，CTR <strong>${pct1(totals["CTR"])}</strong>，CVR <strong>${pct1(totals["CVR"])}</strong>，ASP <strong>${fmt2(totals["ASP"])}</strong>。</p>
    <p>消耗最高分类为 <strong>${escapeHtml(topCategory[config.categoryKey] || "-")}</strong>，占该维度消耗 <strong>${pct0(topCategory["花费占比"])}</strong>。</p>
    <p>消耗最高${config.title}为 <strong>${escapeHtml(topItem[config.nameKey] || "-")}</strong>，对应产品 <strong>${escapeHtml(topItem["商品品线"] || "-")}</strong>，消耗占比 <strong>${pct0(topItem["花费占比"])}</strong>。</p>
    <p>低于当前${config.title}整体 ROI <strong>${fmt2(totals["ROI"])}</strong> 的明细有 <strong>${lowRoiItems.length}</strong> 个，优先复盘高消耗且低 ROI 项。</p>`;
}

function keywordDimensionSummary(config, totals, categories, items) {
  const topCategory = maxBy(categories, "花费");
  const rankItems = items.filter((row) => !isUnrecognizedKeywordName(row[config.nameKey]));
  const topKeywords = rankItems.slice().sort((a, b) => Number(b["花费"] || 0) - Number(a["花费"] || 0)).slice(0, 3);
  const lowRoiKeywords = rankItems
    .filter((row) => Number(row["ROI"] || 0) > 0 && Number(row["ROI"] || 0) < 2)
    .sort((a, b) => Number(b["花费"] || 0) - Number(a["花费"] || 0))
    .slice(0, 3);
  return `<h3>关键词分析</h3>
    <p>筛选范围内关键词消耗 <strong>${fmtAnalysisValue(totals["花费"])}</strong>，GMV <strong>${fmtAnalysisValue(totals["GMV"])}</strong>，ROI <strong>${fmt2(totals["ROI"])}</strong>；CPC <strong>${fmt2(totals["CPC"])}</strong>，CTR <strong>${pct1(totals["CTR"])}</strong>，CVR <strong>${pct1(totals["CVR"])}</strong>，ASP <strong>${fmt2(totals["ASP"])}</strong>。</p>
    <p>主力分类 <strong>${escapeHtml(topCategory[config.categoryKey] || "-")}</strong>，占 <strong>${pct0(topCategory["花费占比"])}</strong>；低 ROI 关注 <strong>${lowRoiKeywords.length}</strong> 项。</p>
    ${dimensionMiniRank("消耗TOP", topKeywords, config.nameKey)}
    ${dimensionMiniRank("低ROI关注", lowRoiKeywords, config.nameKey)}`;
}

function isUnrecognizedKeywordName(value) {
  return ["-", "关键词为-", "未识别关键词"].includes(String(value || "").trim());
}

function audienceDimensionSummary(config, totals, categories, items) {
  const topCategory = maxBy(categories, "花费");
  const topAudiences = items.slice().sort((a, b) => Number(b["花费"] || 0) - Number(a["花费"] || 0)).slice(0, 3);
  const lowRoiAudiences = items
    .filter((row) => Number(row["ROI"] || 0) > 0 && Number(row["ROI"] || 0) < 2)
    .sort((a, b) => Number(b["花费"] || 0) - Number(a["花费"] || 0))
    .slice(0, 3);
  return `<h3>人群分析</h3>
    <p>筛选范围内人群消耗 <strong>${fmtAnalysisValue(totals["花费"])}</strong>，GMV <strong>${fmtAnalysisValue(totals["GMV"])}</strong>，ROI <strong>${fmt2(totals["ROI"])}</strong>；CPC <strong>${fmt2(totals["CPC"])}</strong>，CTR <strong>${pct1(totals["CTR"])}</strong>，CVR <strong>${pct1(totals["CVR"])}</strong>，ASP <strong>${fmt2(totals["ASP"])}</strong>。</p>
    <p>主力分类 <strong>${escapeHtml(topCategory[config.categoryKey] || "-")}</strong>，占 <strong>${pct0(topCategory["花费占比"])}</strong>；低 ROI 关注 <strong>${lowRoiAudiences.length}</strong> 项。</p>
    ${dimensionMiniRank("消耗TOP", topAudiences, config.nameKey)}
    ${dimensionMiniRank("低ROI关注", lowRoiAudiences, config.nameKey)}`;
}

function dimensionMiniRank(title, rows, nameKey) {
  const content = rows.length
    ? rows
        .map((row, index) => {
          const name = String(row[nameKey] || "-");
          const product = String(row["商品品线"] || "-");
          return `<div class="mini-rank-row"><span class="mini-rank-name" title="${escapeAttr(name)}">${index + 1}. ${escapeHtml(name)}</span><span class="mini-rank-product" title="${escapeAttr(product)}">${escapeHtml(product)}</span><span class="mini-rank-metric">${fmtAnalysisValue(row["花费"])}　${pct0(row["花费占比"])}　ROI ${fmt2(row["ROI"])}</span></div>`;
        })
        .join("")
    : `<div class="mini-rank-row"><span class="mini-rank-name">暂无</span><span class="mini-rank-product">-</span><span class="mini-rank-metric">-</span></div>`;
  return `<div class="mini-rank"><strong>${title}</strong>${content}</div>`;
}

function renderRankChart(id, rows, labelKey, title) {
  const el = document.getElementById(id);
  if (!rows.length) {
    el.innerHTML = emptySvg("暂无分类数据");
    return;
  }
  const chartRows = rows.slice(0, 9);
  const width = 1040;
  const rowH = 40;
  const height = 64 + chartRows.length * rowH + 36;
  const left = 132;
  const right = 236;
  const plotW = width - left - right;
  const max = Math.max(1, ...chartRows.map((row) => row["花费"]));
  const body = chartRows
    .map((row, idx) => {
      const y = 48 + idx * rowH;
      const barW = (row["花费"] / max) * plotW;
      const color = dimensionPalette[idx % dimensionPalette.length];
      const label = String(row[labelKey] || "-");
      return `<text class="tick rank-label" x="18" y="${y + 15}"><title>${escapeHtml(label)}</title>${escapeHtml(ellipsisByVisual(label, 14))}</text>
        <rect x="${left}" y="${y}" width="${barW}" height="16" rx="5" fill="${color}" />
        <text class="tick rank-value-label" x="${left + barW + 10}" y="${y + 14}">${pct0(row["花费占比"])}｜${fmtAnalysisValue(row["花费"])}｜ROI ${fmt2(row["ROI"])}</text>`;
    })
    .join("");
  el.innerHTML = `<svg viewBox="0 0 ${width} ${height}">
    <text class="chart-title" x="18" y="24">${escapeHtml(title)}</text>
    ${body}
  </svg>`;
}

function updateDimensionDetailControls(config, rows) {
  const filters = config.detailFilters;
  const prefix = config.title === "关键词" ? "keyword" : "audience";
  const productOptions = ["全部产品", ...unique(rows.map((row) => row["商品品线"]))];
  if (!productOptions.includes(filters.product)) filters.product = "全部产品";

  const productRows = filters.product === "全部产品" ? rows : rows.filter((row) => row["商品品线"] === filters.product);
  const sceneOptions = ["全部场景", ...unique(productRows.map((row) => row["投放场景"]))];
  if (!sceneOptions.includes(filters.scene)) filters.scene = "全部场景";

  const sceneRows = filters.scene === "全部场景" ? productRows : productRows.filter((row) => row["投放场景"] === filters.scene);
  const detailItems = aggregate(sceneRows, ["商品品线", config.categoryKey, config.nameKey]).filter((row) => row["花费"] > 0);
  const categoryOptions = [config.categoryAll, ...unique(detailItems.map((row) => row[config.categoryKey]))];
  if (!categoryOptions.includes(filters.category)) filters.category = config.categoryAll;

  const categoryFiltered = filters.category === config.categoryAll ? detailItems : detailItems.filter((row) => row[config.categoryKey] === filters.category);
  const itemOptions = [config.itemAll, ...unique(categoryFiltered.map((row) => row[config.nameKey]))];
  filters.item = selectedValues(filters.item, config.itemAll).filter((value) => itemOptions.includes(value));
  if (!filters.item.length) filters.item = [config.itemAll];

  fillSelect(`${prefix}DetailProductFilter`, productOptions);
  if (document.getElementById(`${prefix}DetailSceneFilter`)) fillSelect(`${prefix}DetailSceneFilter`, sceneOptions);
  fillSelect(`${prefix}DetailCategoryFilter`, categoryOptions);
  fillSelect(`${prefix}DetailItemFilter`, itemOptions);
  document.getElementById(`${prefix}DetailProductFilter`).value = filters.product;
  if (document.getElementById(`${prefix}DetailSceneFilter`)) document.getElementById(`${prefix}DetailSceneFilter`).value = filters.scene;
  document.getElementById(`${prefix}DetailCategoryFilter`).value = filters.category;
  setMultiValue(`${prefix}DetailItemFilter`, filters.item);
}

function dimensionDetailRows(rows, config, totals) {
  const filters = config.detailFilters;
  const itemValues = selectedValues(filters.item, config.itemAll);
  const filtered = rows.filter((row) => {
    const productOk = filters.product === "全部产品" || row["商品品线"] === filters.product;
    const sceneOk = filters.scene === "全部场景" || row["投放场景"] === filters.scene;
    const categoryOk = filters.category === config.categoryAll || row[config.categoryKey] === filters.category;
    const itemOk = !itemValues.length || itemValues.includes(row[config.nameKey]);
    return productOk && sceneOk && categoryOk && itemOk;
  });
  return addSharesAgainstTotal(aggregate(filtered, ["商品品线", config.categoryKey, config.nameKey]), totals).filter((row) => row["花费"] > 0);
}

function dimensionProductSummaryRow(rows, config, totals) {
  const filters = config.detailFilters;
  if (filters.product === "全部产品") return null;
  const filtered = rows.filter((row) => {
    const productOk = row["商品品线"] === filters.product;
    const sceneOk = filters.scene === "全部场景" || row["投放场景"] === filters.scene;
    return productOk && sceneOk;
  });
  if (!filtered.length) return null;
  const summary = addRates(sumRows(filtered));
  summary["商品品线"] = `${filters.product}合计`;
  summary[config.categoryKey] = "全部";
  summary[config.nameKey] = "全部";
  summary["花费占比"] = div(summary["花费"], totals["花费"]);
  summary._summaryType = "product";
  return summary;
}

function dimensionCategorySummaryRow(rows, config, totals) {
  const filters = config.detailFilters;
  if (filters.category === config.categoryAll) return null;
  const filtered = rows.filter((row) => {
    const productOk = filters.product === "全部产品" || row["商品品线"] === filters.product;
    const sceneOk = filters.scene === "全部场景" || row["投放场景"] === filters.scene;
    const categoryOk = row[config.categoryKey] === filters.category;
    return productOk && sceneOk && categoryOk;
  });
  if (!filtered.length) return null;
  const summary = addRates(sumRows(filtered));
  summary["商品品线"] = filters.product === "全部产品" ? "分类汇总" : `${filters.product}汇总`;
  summary[config.categoryKey] = filters.category;
  summary[config.nameKey] = "全部";
  summary["花费占比"] = div(summary["花费"], totals["花费"]);
  summary._summaryType = "category";
  return summary;
}

function isDimensionDetailFiltered(config) {
  const filters = config.detailFilters;
  const defaultScenes =
    config.title === "关键词"
      ? ["全部场景", keywordDefaultScene(state.data.keyword_rows)]
      : ["全部场景"];
  const sceneFiltered = !defaultScenes.includes(filters.scene);
  return filters.product !== "全部产品" || sceneFiltered || filters.category !== config.categoryAll || !isAllSelected(filters.item, config.itemAll);
}

function renderDimensionTable(id, items, config, totals, extraSummaryRows = []) {
  const filtered = isDimensionDetailFiltered(config);
  const rows = items.slice(0, filtered ? 80 : 15);
  const totalRow = {
    ...totals,
    "商品品线": "总值",
    [config.categoryKey]: "全部",
    [config.nameKey]: "全部",
    "花费占比": totals["花费"] ? 1 : 0,
    _summaryType: "overall",
  };
  const summaryRows = [totalRow, ...extraSummaryRows];
  const html = [...summaryRows.map((row) => dimensionRowHtml(row, config, totals)), ...rows.map((row) => dimensionRowHtml(row, config, totals))].join("");
  document.getElementById(id).innerHTML = html || `<tr><td colspan="14">暂无数据</td></tr>`;
  const note = document.getElementById(config.noteId);
  if (note) {
    const prefix = filtered ? `已筛选，展示 ${rows.length} 条明细` : `默认展示消耗 Top15，共 ${items.length} 条明细`;
    note.textContent = `${prefix}；ROI颜色：绿≥总值，橙<2`;
  }
}

function dimensionRowHtml(row, config, totals) {
  const product = escapeHtml(row["商品品线"] || "-");
  const category = escapeHtml(row[config.categoryKey] || "-");
  const name = escapeHtml(row[config.nameKey] || "-");
  const roiMeta = dimensionRoiMeta(row, totals);
  return `<tr class="${row._summaryType ? `summary-row ${row._summaryType}` : ""}">
    <td title="${product}">${product}</td>
    <td title="${category}">${category}</td>
    <td title="${name}">${name}</td>
    <td>${fmtScaledValue(row["花费"])}</td>
    ${dataBarCell(row["花费占比"], "#dfeee8")}
    <td class="${roiMeta.className}" title="${roiMeta.title}">${fmt2(row["ROI"])}</td>
    <td>${fmtScaledValue(row["订单"])}</td>
    <td>${fmtScaledValue(row["GMV"])}</td>
    <td>${fmtScaledValue(row["展现"])}</td>
    <td>${fmtScaledValue(row["点击"])}</td>
    <td>${fmt2(row["CPC"])}</td>
    <td>${pct1(row["CTR"])}</td>
    <td>${pct1(row["CVR"])}</td>
    <td>${fmt2(row["ASP"])}</td>
  </tr>`;
}

function dimensionRoiMeta(row, totals) {
  if (row._summaryType) {
    return { className: "", title: "汇总行 ROI" };
  }
  const roi = Number(row["ROI"] || 0);
  const baseline = Number(totals["ROI"] || 0);
  if (roi > 0 && roi < 2) {
    return { className: "warning", title: "低 ROI 关注：ROI < 2" };
  }
  if (baseline > 0 && roi >= baseline) {
    return { className: "positive", title: `高于或等于当前总值 ROI ${fmt2(baseline)}` };
  }
  return { className: "", title: `低于当前总值 ROI ${fmt2(baseline)}` };
}

function detailRowHtml(row, isSummary) {
  return `<tr class="${isSummary ? `summary-row ${row._summaryType || ""}` : ""}">
        <td>${escapeHtml(row["商品品线"])}</td>
        <td>${summaryValue(row["花费"], isSummary)}</td>
        <td class="${row["ROI"] >= 8 ? "positive" : row["ROI"] < 5 ? "warning" : ""}">${fmt2(row["ROI"])}</td>
        <td>${summaryValue(row["订单"], isSummary)}</td>
        <td>${summaryValue(row["GMV"], isSummary)}</td>
        <td>${summaryValue(row["展现"], isSummary)}</td>
        <td>${summaryValue(row["点击"], isSummary)}</td>
        <td>${fmt2(row["CPC"])}</td>
        <td>${pct1(row["CTR"])}</td>
        <td>${pct1(row["CVR"])}</td>
        <td>${fmt2(row["ASP"])}</td>
        <td>${fmtScaledValue(row["新客数"])}</td>
        ${dataBarCell(row["新客数占比"], "#d8eee8")}
        ${dataBarCell(row["花费占比"], "#dbeafe")}
        ${dataBarCell(row["GMV占比"], "#ffe8cc")}
      </tr>`;
}

function dataBarCell(value, color) {
  const width = Math.max(0, Math.min(100, Math.round(Number(value || 0) * 100)));
  return `<td class="data-bar" style="--bar:${width}%; --bar-fill:${color};"><span>${pct0(value)}</span></td>`;
}

function renderAnalysis(id, html) {
  document.getElementById(id).innerHTML = html;
}

async function exportDashboardImage() {
  const button = document.getElementById("exportImage");
  const originalText = button.textContent;
  try {
    button.disabled = true;
    button.textContent = "导出中...";
    closeOtherMultiSelects(null);
    document.body.classList.add("exporting");
    await nextFrame();
    if (document.fonts && document.fonts.ready) await document.fonts.ready;

    const width = Math.ceil(Math.max(document.documentElement.scrollWidth, document.body.scrollWidth));
    const height = Math.ceil(Math.max(document.documentElement.scrollHeight, document.body.scrollHeight));
    const date = new Date().toISOString().slice(0, 10);
    const html = buildExportHtml(document.body, width, height);
    await downloadPngFromServer(html, width, height, `京准通投放总览页_${date}.png`);
  } catch (error) {
    alert(`导出失败：${error.message}`);
  } finally {
    document.body.classList.remove("exporting");
    button.disabled = false;
    button.textContent = originalText;
  }
}

async function exportSectionImage(sectionId, filenamePrefix) {
  const section = document.getElementById(sectionId);
  const button = document.activeElement?.tagName === "BUTTON" ? document.activeElement : null;
  const originalText = button?.textContent;
  try {
    if (button) {
      button.disabled = true;
      button.textContent = "导出中...";
    }
    closeOtherMultiSelects(null);
    document.body.classList.add("exporting");
    await nextFrame();
    if (document.fonts && document.fonts.ready) await document.fonts.ready;

    const width = Math.ceil(section.scrollWidth);
    const height = Math.ceil(section.scrollHeight);
    const date = new Date().toISOString().slice(0, 10);
    const html = buildExportHtml(section, width, height);
    await downloadPngFromServer(html, width, height, `${filenamePrefix}_${date}.png`);
  } catch (error) {
    alert(`导出失败：${error.message}`);
  } finally {
    document.body.classList.remove("exporting");
    if (button) {
      button.disabled = false;
      button.textContent = originalText;
    }
  }
}

function buildExportHtml(sourceNode, width, height) {
  const clone = sourceNode.cloneNode(true);
  persistFormState(sourceNode, clone);
  sanitizeExportClone(clone);
  const cssText = `${documentCssText()}\nbody{margin:0;background:#f5f7f5;}`;
  const isBody = clone.tagName && clone.tagName.toLowerCase() === "body";
  const bodyClass = isBody ? `${clone.getAttribute("class") || ""} exporting`.trim() : "exporting";
  const serializedBody = isBody ? clone.innerHTML : new XMLSerializer().serializeToString(clone);
  return `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <style>${safeStyleText(cssText)}</style>
  </head>
  <body class="${escapeAttr(bodyClass)}">
    <div class="export-canvas" style="width:${width}px;min-height:${height}px;background:#f5f7f5;">${serializedBody}</div>
  </body>
</html>`;
}

function sanitizeExportClone(clone) {
  // 口径说明属于页面参考信息，不进入导出图片
  clone.querySelectorAll("#definitions").forEach((node) => node.remove());
  clone.querySelectorAll("script").forEach((node) => node.remove());
  clone.querySelectorAll(".export-button").forEach((node) => node.remove());
  clone.querySelectorAll(".filter-actions, .detail-filter-bar .ghost-button").forEach((node) => node.remove());
  clone.querySelectorAll(".multi-select.open").forEach((node) => node.classList.remove("open"));
}

function persistFormState(sourceNode, clone) {
  sourceNode.querySelectorAll("input, select, textarea").forEach((sourceField) => {
    if (!sourceField.id) return;
    const targetField = clone.querySelector(`#${CSS.escape(sourceField.id)}`);
    if (!targetField) return;
    if (sourceField.tagName === "SELECT") {
      const selectedValues = new Set([...sourceField.selectedOptions].map((option) => option.value));
      targetField.value = sourceField.value;
      [...targetField.options].forEach((option) => {
        if (selectedValues.has(option.value)) option.setAttribute("selected", "selected");
        else option.removeAttribute("selected");
      });
      return;
    }
    if (sourceField.type === "checkbox" || sourceField.type === "radio") {
      targetField.checked = sourceField.checked;
      if (sourceField.checked) targetField.setAttribute("checked", "checked");
      else targetField.removeAttribute("checked");
      return;
    }
    if (sourceField.type === "date") {
      const displayValue = sourceField.value ? sourceField.value.replaceAll("-", "/") : "";
      const replacement = clone.ownerDocument.createElement("div");
      replacement.className = `${sourceField.className || ""} date-export-value`.trim();
      replacement.textContent = displayValue;
      targetField.replaceWith(replacement);
      return;
    }
    targetField.value = sourceField.value;
    targetField.setAttribute("value", sourceField.value);
  });
}

async function downloadPngFromServer(html, width, height, filename) {
  const response = await fetch("/api/export-image", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ html, width, height }),
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(detail || "本地导出服务未能生成 PNG 图片，请确认使用 http://127.0.0.1:8787/ 打开看板");
  }
  const blob = await response.blob();
  downloadBlob(blob, filename);
}

function buildDashboardSvg(sourceNode, width, height) {
  const clone = sourceNode.cloneNode(true);
  sanitizeExportClone(clone);
  clone.setAttribute("xmlns", "http://www.w3.org/1999/xhtml");
  clone.style.width = `${width}px`;
  clone.style.minHeight = `${height}px`;

  const cssText = `${documentCssText()}\nbody{margin:0;background:#f5f7f5;}`;
  const isBody = clone.tagName && clone.tagName.toLowerCase() === "body";
  if (!isBody) clone.style.margin = "0";
  const serializedBody = isBody ? clone.innerHTML : new XMLSerializer().serializeToString(clone);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <foreignObject width="100%" height="100%">
      <style xmlns="http://www.w3.org/1999/xhtml">${escapeHtml(cssText)}</style>
      <div xmlns="http://www.w3.org/1999/xhtml" style="width:${width}px;min-height:${height}px;background:#f5f7f5;padding:0;">${serializedBody}</div>
    </foreignObject>
  </svg>`;
}

async function downloadPngFromSvg(svg, width, height, filename) {
  const svgUrl = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
  try {
    const image = await loadImage(svgUrl);
    const scale = Math.max(1, Math.min(window.devicePixelRatio || 1, 2, 16000 / Math.max(width, height)));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    const context = canvas.getContext("2d");
    context.fillStyle = "#f5f7f5";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const pngBlob = await canvasBlob(canvas, "image/png");
    downloadBlob(pngBlob, filename);
  } finally {
    URL.revokeObjectURL(svgUrl);
  }
}

function canvasBlob(canvas, type) {
  return new Promise((resolve, reject) => {
    try {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error("浏览器未能生成 PNG 图片"));
      }, type);
    } catch (error) {
      reject(error);
    }
  });
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function documentCssText() {
  return [...document.styleSheets]
    .map((sheet) => {
      try {
        return [...sheet.cssRules].map((rule) => rule.cssText).join("\n");
      } catch {
        return "";
      }
    })
    .join("\n");
}

function safeStyleText(value) {
  return String(value || "").replace(/<\/style/gi, "<\\/style");
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("图片渲染失败"));
    image.src = src;
  });
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}

function trendSummary(totals, trend) {
  if (!trend.length) {
    return `<h3>趋势分析</h3><p>当前筛选范围暂无 byday 趋势数据。</p>`;
  }
  const peakSpend = maxBy(trend, "花费");
  const lowSpend = minBy(trend, "花费");
  const avgSpend = avgBy(trend, "花费");
  const peakGmv = maxBy(trend, "GMV");
  const lowGmv = minBy(trend, "GMV");
  const avgGmv = avgBy(trend, "GMV");
  return `<h3>趋势分析</h3>
    <p>筛选范围内总花费 <strong>${fmtAnalysisValue(totals["花费"])}</strong>，总 GMV <strong>${fmtAnalysisValue(totals["GMV"])}</strong>，ROI 为 <strong>${fmt2(totals["ROI"])}</strong>；CPC <strong>${fmt2(totals["CPC"])}</strong>，CTR <strong>${pct1(totals["CTR"])}</strong>，CVR <strong>${pct1(totals["CVR"])}</strong>，ASP <strong>${fmt2(totals["ASP"])}</strong>。</p>
    <p>花费峰值 <strong>${dateLabel(peakSpend["日期"])}</strong>，金额 <strong>${fmtAnalysisValue(peakSpend["花费"])}</strong>，${vsAvg(peakSpend["花费"], avgSpend)}。</p>
    <p>花费低值 <strong>${dateLabel(lowSpend["日期"])}</strong>，金额 <strong>${fmtAnalysisValue(lowSpend["花费"])}</strong>，${vsAvg(lowSpend["花费"], avgSpend)}。</p>
    <p>GMV 峰值 <strong>${dateLabel(peakGmv["日期"])}</strong>，金额 <strong>${fmtAnalysisValue(peakGmv["GMV"])}</strong>，${vsAvg(peakGmv["GMV"], avgGmv)}。</p>
    <p>GMV 低值 <strong>${dateLabel(lowGmv["日期"])}</strong>，金额 <strong>${fmtAnalysisValue(lowGmv["GMV"])}</strong>，${vsAvg(lowGmv["GMV"], avgGmv)}。</p>`;
}

function trendAverageSummary(rows) {
  const totalRates = addRates(sumRows(rows));
  return {
    spend: fmtAnalysisValue(avgBy(rows, "花费")),
    gmv: fmtAnalysisValue(avgBy(rows, "GMV")),
    orders: fmtAnalysisValue(avgBy(rows, "订单")),
    impressions: fmtAnalysisValue(avgBy(rows, "展现")),
    clicks: fmtAnalysisValue(avgBy(rows, "点击")),
    roi: fmt2(totalRates["ROI"]),
    cpc: fmt2(totalRates["CPC"]),
    ctr: pct1(totalRates["CTR"]),
    cvr: pct1(totalRates["CVR"]),
    asp: fmt2(totalRates["ASP"]),
  };
}

function productTrendSummary(product, trend, total) {
  if (!trend.length) {
    return `<h3>${escapeHtml(product)}</h3><p>当前筛选范围暂无该产品趋势数据。</p>`;
  }
  const previousRows = comparisonRows().filter((row) => row["商品品线"] === product);
  const previousTotals = addRates(sumRows(previousRows));
  const monthCompare = previousRows.length
    ? `<p>环比表现：${[
        metricChange("消耗", total["花费"], previousTotals["花费"], "higher"),
        metricChange("GMV", total["GMV"], previousTotals["GMV"], "higher"),
        metricChange("订单", total["订单"], previousTotals["订单"], "higher"),
        metricChange("ROI", total["ROI"], previousTotals["ROI"], "higher"),
        metricChange("CPC", total["CPC"], previousTotals["CPC"], "lower"),
        metricChange("CTR", total["CTR"], previousTotals["CTR"], "higher", true),
        metricChange("CVR", total["CVR"], previousTotals["CVR"], "higher", true),
        metricChange("ASP", total["ASP"], previousTotals["ASP"], "higher"),
      ].join("，")}。</p>`
    : `<p>暂无可用环比基准数据，暂不展示环比变化。</p>`;
  const peakSpend = maxBy(trend, "花费");
  const lowSpend = minBy(trend, "花费");
  const avgSpend = avgBy(trend, "花费");
  const peakGmv = maxBy(trend, "GMV");
  const lowGmv = minBy(trend, "GMV");
  const avgGmv = avgBy(trend, "GMV");
  return `<h3>${escapeHtml(product)}</h3>
    <p>当月消耗 <strong>${fmtAnalysisValue(total["花费"])}</strong>，GMV <strong>${fmtAnalysisValue(total["GMV"])}</strong>，ROI <strong>${fmt2(total["ROI"])}</strong>；CPC <strong>${fmt2(total["CPC"])}</strong>，CTR <strong>${pct1(total["CTR"])}</strong>，CVR <strong>${pct1(total["CVR"])}</strong>，ASP <strong>${fmt2(total["ASP"])}</strong>。</p>
    ${monthCompare}
    <p>花费峰值 <strong>${dateLabel(peakSpend["日期"])}</strong>，金额 <strong>${fmtAnalysisValue(peakSpend["花费"])}</strong>，${vsAvg(peakSpend["花费"], avgSpend)}。</p>
    <p>花费低值 <strong>${dateLabel(lowSpend["日期"])}</strong>，金额 <strong>${fmtAnalysisValue(lowSpend["花费"])}</strong>，${vsAvg(lowSpend["花费"], avgSpend)}。</p>
    <p>GMV 峰值 <strong>${dateLabel(peakGmv["日期"])}</strong>，金额 <strong>${fmtAnalysisValue(peakGmv["GMV"])}</strong>，${vsAvg(peakGmv["GMV"], avgGmv)}。</p>
    <p>GMV 低值 <strong>${dateLabel(lowGmv["日期"])}</strong>，金额 <strong>${fmtAnalysisValue(lowGmv["GMV"])}</strong>，${vsAvg(lowGmv["GMV"], avgGmv)}。</p>`;
}

function shareSummary(products) {
  const spendTop = maxBy(products, "花费占比");
  const gmvTop = maxBy(products, "GMV占比");
  return `<h3>占比分析</h3>
    <p>消耗占比最高的是 <strong>${escapeHtml(spendTop["商品品线"] || "-")}</strong>，占 <strong>${pct0(spendTop["花费占比"])}</strong>。</p>
    <p>产出占比最高的是 <strong>${escapeHtml(gmvTop["商品品线"] || "-")}</strong>，占 <strong>${pct0(gmvTop["GMV占比"])}</strong>。</p>`;
}

function sceneSummary(productScenes, scenes, products) {
  if (!scenes.length) return `<h3>场景结构分析</h3><p>当前筛选范围暂无场景结构数据。</p>`;
  if (state.sceneMode === "product") {
    const topProduct = maxBy(products, "花费");
    const topSceneInProduct = maxBy(productScenes.filter((row) => row["商品品线"] === topProduct["商品品线"]), "花费");
    const total = products.reduce((sum, row) => sum + row["花费"], 0);
    const productSpend = topProduct["花费"] || 0;
    return `<h3>产品结构分析</h3><p>消耗最高产品为 <strong>${escapeHtml(topProduct["商品品线"] || "-")}</strong>，占总消耗<strong>${pct0(total ? productSpend / total : 0)}</strong>。</p><p>该产品中消耗占比最高的场景为 <strong>${escapeHtml(topSceneInProduct["投放场景"] || "-")}</strong>，占该产品消耗<strong>${pct0(productSpend ? topSceneInProduct["花费"] / productSpend : 0)}</strong>。</p>`;
  }
  const total = scenes.reduce((sum, row) => sum + row["花费"], 0);
  const topSceneLines = scenes.slice().sort((a, b) => Number(b["花费"] || 0) - Number(a["花费"] || 0)).slice(0, 4).map((scene, index) => {
    const sceneName = scene["投放场景"] || "-";
    const sceneSpend = Number(scene["花费"] || 0);
    const topProducts = productScenes.filter((row) => row["投放场景"] === sceneName).slice().sort((a, b) => Number(b["花费"] || 0) - Number(a["花费"] || 0)).slice(0, 2).map((row) => `${escapeHtml(row["商品品线"] || "-")} ${pct0(sceneSpend ? Number(row["花费"] || 0) / sceneSpend : 0)}`).join("、");
    return `<p>${index + 1}. <strong>${escapeHtml(sceneName)}</strong>，占总消耗<strong>${pct0(total ? sceneSpend / total : 0)}</strong>。</p><p class="sub-analysis">场景内 TOP2 产品：${topProducts || "-"}。</p>`;
  }).join("");
  return `<h3>场景结构分析</h3>${topSceneLines}`;
}

function detailSummary(products, totals) {
  if (!products.length) {
    return `<h3>明细分析</h3><p>当前筛选范围暂无产品明细数据。</p>`;
  }
  const roiTop = maxBy(products, "ROI");
  const roiLow = minBy(products, "ROI");
  const benchmarkRoi = Number(totals["ROI"] || 0);
  const belowBenchmarkProducts = products.filter((row) => Number(row["ROI"] || 0) < benchmarkRoi);
  const previousRows = comparisonRows();
  const previousTotals = addRates(sumRows(previousRows));
  const monthCompare = previousRows.length
    ? `环比表现：${[
        metricChange("ROI", totals["ROI"], previousTotals["ROI"], "higher"),
        metricChange("CPC", totals["CPC"], previousTotals["CPC"], "lower"),
        metricChange("CTR", totals["CTR"], previousTotals["CTR"], "higher", true),
        metricChange("CVR", totals["CVR"], previousTotals["CVR"], "higher", true),
        metricChange("ASP", totals["ASP"], previousTotals["ASP"], "higher"),
        metricChange("新客占比", totals["新客数占比"], previousTotals["新客数占比"], "higher", true),
      ].join("，")}。`
    : "当前数据源暂无可用环比基准数据，暂不展示 CPC 等指标的环比变化。";
  return `<h3>明细分析</h3>
    <p>ROI 最高产品为 <strong>${escapeHtml(roiTop["商品品线"] || "-")}</strong>，ROI <strong>${fmt2(roiTop["ROI"])}</strong>；最低为 <strong>${escapeHtml(roiLow["商品品线"] || "-")}</strong>，ROI <strong>${fmt2(roiLow["ROI"])}</strong>。</p>
    <p>低于整体 ROI <strong>${fmt2(benchmarkRoi)}</strong> 的产品有 <strong>${belowBenchmarkProducts.length}</strong> 个：${escapeHtml(productListText(belowBenchmarkProducts))}。</p>
    <p>${monthCompare}</p>`;
}

function overviewSummary(totals, currentRows) {
  const currentLabel = isAllSelected(state.month, "全部月份") ? "当前筛选范围" : `${state.month.join("、")} MTD`;
  const previousRows = comparisonRows();
  const previousTotals = addRates(sumRows(previousRows));
  const strategy = shopStrategySummary(currentRows);
  if (!previousRows.length) {
    return `<p>${currentLabel} 消耗 <strong>${fmtAnalysisValue(totals["花费"])}</strong>，GMV <strong>${fmtAnalysisValue(totals["GMV"])}</strong>，ROI <strong>${fmt2(totals["ROI"])}</strong>；CPC <strong>${fmt2(totals["CPC"])}</strong>，CTR <strong>${pct1(totals["CTR"])}</strong>，CVR <strong>${pct1(totals["CVR"])}</strong>，ASP <strong>${fmt2(totals["ASP"])}</strong>。当前数据源暂无可用环比基准数据，暂不判断环比变化和异常。</p>${strategy}<p class="comparison-impact"><strong>GMV分析</strong></p><div id="valueChain" class="value-chain" aria-label="GMV分析"></div>`;
  }
  const changes = [
    metricChange("消耗", totals["花费"], previousTotals["花费"], "higher"),
    metricChange("GMV", totals["GMV"], previousTotals["GMV"], "higher"),
    metricChange("订单", totals["订单"], previousTotals["订单"], "higher"),
    metricChange("CPC", totals["CPC"], previousTotals["CPC"], "lower"),
    metricChange("CTR", totals["CTR"], previousTotals["CTR"], "higher", true),
    metricChange("CVR", totals["CVR"], previousTotals["CVR"], "higher", true),
    metricChange("ASP", totals["ASP"], previousTotals["ASP"], "higher"),
    metricChange("新客占比", totals["新客数占比"], previousTotals["新客数占比"], "higher", true),
  ];
  const abnormal = abnormalNotes(totals, previousTotals);
  const impact = overviewImpactSummary(currentRows, previousRows);
  return `<p>${currentLabel} 消耗 <strong>${fmtAnalysisValue(totals["花费"])}</strong>，GMV <strong>${fmtAnalysisValue(totals["GMV"])}</strong>，ROI <strong>${fmt2(totals["ROI"])}</strong>；CPC <strong>${fmt2(totals["CPC"])}</strong>，CTR <strong>${pct1(totals["CTR"])}</strong>，CVR <strong>${pct1(totals["CVR"])}</strong>，ASP <strong>${fmt2(totals["ASP"])}</strong>。</p>
    <p>环比表现：${changes.join("，")}。</p>
    <p>异常提示：${abnormal}</p>
    ${strategy}
    ${impact}
    <p class="comparison-impact"><strong>GMV分析</strong></p>
    <div id="valueChain" class="value-chain" aria-label="GMV分析"></div>`;
}

function shopStrategyLabel() {
  const selected = selectedValues(state.shop, "全部店铺");
  if (selected.length === 1) return selected[0];
  if (DEFAULT_SHOPS.every((shop) => selected.includes(shop)) && selected.length === DEFAULT_SHOPS.length) return "低温自营+低温商仓";
  return selected.length ? selected.join("、") : "当前店铺范围";
}

function shopStrategySummary(rows) {
  if (!rows.length) return "<p><strong>投放策略</strong>：当前筛选范围暂无可用于策略判断的数据。</p>";
  const totalSpend = Number(sumRows(rows)["花费"] || 0);
  const products = aggregate(rows, ["商品品线"]).slice(0, 3);
  const scenes = aggregate(rows, ["投放场景"]);
  const productOrder = products.map((product, index) => `${index + 1}. ${escapeHtml(product["商品品线"] || "-")}（消耗占比 ${pct0(totalSpend ? Number(product["花费"] || 0) / totalSpend : 0)}，ROI ${fmt2(product["ROI"])}）`).join("；") || "-";
  const channelOrder = scenes.slice(0, 2).map((scene, index) => `${index + 1}. ${escapeHtml(scene["投放场景"] || "-")}（消耗占比 ${pct0(totalSpend ? Number(scene["花费"] || 0) / totalSpend : 0)}，ROI ${fmt2(scene["ROI"])}）`).join("；") || "-";
  return `<p><strong>投放策略（${escapeHtml(shopStrategyLabel())}）</strong></p>
    <p>主推品顺序：${productOrder}。</p>
    <p>主推渠道：${channelOrder}。</p>`;
}


function comparisonImpactRows(currentRows, previousRows, keys) {
  const currentMap = new Map(aggregate(currentRows, keys).map((row) => [keys.map((key) => row[key] ?? "").join("|"), row]));
  const previousMap = new Map(aggregate(previousRows, keys).map((row) => [keys.map((key) => row[key] ?? "").join("|"), row]));
  const ids = new Set([...currentMap.keys(), ...previousMap.keys()]);
  return [...ids].map((id) => {
    const current = currentMap.get(id) || {};
    const previous = previousMap.get(id) || {};
    const base = Object.keys(current).length ? current : previous;
    return { ...base, _spendDelta: Number(current["花费"] || 0) - Number(previous["花费"] || 0), _gmvDelta: Number(current["GMV"] || 0) - Number(previous["GMV"] || 0) };
  });
}

function signedAnalysisValue(value) {
  const number = Number(value || 0);
  return `${number >= 0 ? "+" : "-"}${fmtAnalysisValue(Math.abs(number))}`;
}

function overviewImpactSummary(currentRows, previousRows) {
  if (!previousRows.length) return "";
  const productKey = "商品品线";
  const sceneKey = "投放场景";
  const productDeltas = comparisonImpactRows(currentRows, previousRows, [productKey]);
  const describe = (product) => {
    if (!product) return "";
    const productName = product[productKey] || "-";
    const sceneDeltas = comparisonImpactRows(
      currentRows.filter((row) => row[productKey] === productName),
      previousRows.filter((row) => row[productKey] === productName),
      [sceneKey],
    );
    const channel = sceneDeltas
      .slice()
      .sort((a, b) => Math.abs(b._gmvDelta) - Math.abs(a._gmvDelta))[0];
    const channelText = channel
      ? `；GMV 变化最大渠道 ${escapeHtml(channel[sceneKey] || "-")}（GMV ${signedAnalysisValue(channel._gmvDelta)}）`
      : "";
    return `${escapeHtml(productName)}（消耗 ${signedAnalysisValue(product._spendDelta)}，GMV ${signedAnalysisValue(product._gmvDelta)}${channelText}）`;
  };
  const increased = productDeltas
    .filter((row) => row._spendDelta > 0)
    .sort((a, b) => b._spendDelta - a._spendDelta)
    .slice(0, 2);
  const decreased = productDeltas
    .filter((row) => row._spendDelta < 0)
    .sort((a, b) => a._spendDelta - b._spendDelta)
    .slice(0, 2);
  const phrases = [];
  if (increased.length) phrases.push(`消耗上浮：${increased.map(describe).join("；")}`);
  if (decreased.length) phrases.push(`消耗缩减：${decreased.map(describe).join("；")}`);
  return phrases.length ? `<p class="comparison-impact"><strong>消耗分析</strong></p>${phrases.map((phrase) => `<p class="sub-analysis comparison-impact">${phrase}。</p>`).join("")}` : "";
}

function sceneComparisonSummary(currentRows, previousRows, mode = "scene") {
  if (!previousRows.length) return "";
  const isProductMode = mode === "product";
  const outerKey = isProductMode ? "商品品线" : "投放场景";
  const innerKey = isProductMode ? "投放场景" : "商品品线";
  const innerLabel = isProductMode ? "主要渠道" : "主要产品";
  const deltas = comparisonImpactRows(currentRows, previousRows, [outerKey]);
  const sentence = (item) => {
    const outerName = item[outerKey] || "-";
    const driverRows = comparisonImpactRows(
      currentRows.filter((row) => row[outerKey] === outerName),
      previousRows.filter((row) => row[outerKey] === outerName),
      [innerKey],
    );
    const sameDirectionDrivers = driverRows.filter((row) => item._gmvDelta === 0 || Math.sign(row._gmvDelta) === Math.sign(item._gmvDelta));
    const driver = (sameDirectionDrivers.length ? sameDirectionDrivers : driverRows)
      .sort((a, b) => Math.abs(b._gmvDelta) - Math.abs(a._gmvDelta))[0];
    const driverText = driver ? `；${innerLabel} ${escapeHtml(driver[innerKey] || "-")}（消耗 ${signedAnalysisValue(driver._spendDelta)}，GMV ${signedAnalysisValue(driver._gmvDelta)}）` : "";
    return `${escapeHtml(outerName)}（消耗 ${signedAnalysisValue(item._spendDelta)}，GMV ${signedAnalysisValue(item._gmvDelta)}${driverText}）`;
  };
  const increased = deltas.filter((row) => row._spendDelta > 0).sort((a, b) => Math.abs(b._gmvDelta) - Math.abs(a._gmvDelta)).slice(0, 2);
  const decreased = deltas.filter((row) => row._spendDelta < 0).sort((a, b) => Math.abs(b._gmvDelta) - Math.abs(a._gmvDelta)).slice(0, 2);
  const group = (items, label) => items.length ? `<div class="scene-comparison-group"><strong>${label}</strong><span>${items.map(sentence).join("；")}</span></div>` : "";
  const groups = `${group(increased, "上浮")}${group(decreased, "缩减")}`;
  return groups ? `<div class="scene-comparison-heading">环比变化</div><div class="scene-comparison-lines">${groups}</div>` : "";
}
function comparisonRows() {
  const start = state.startDate || state.data.meta.period["开始日期"];
  const end = state.endDate || state.data.meta.period["结束日期"];
  const range = previousEqualLengthRange(start, end);
  if (!range.start || !range.end) return [];
  return state.data.web_rows.filter((row) => {
    const shopOk = matchesSelection(row["店铺"], state.shop, "全部店铺");
    const productOk = matchesSelection(row["商品品线"], state.product, "全部产品");
    const skuOk = matchesSelection(row["SKU"], state.sku, "全部SKU");
    const deliveryTypeOk = matchesDeliveryType(row, state.deliveryType);
    const dateOk = row["日期"] >= range.start && row["日期"] <= range.end;
    return shopOk && productOk && skuOk && deliveryTypeOk && dateOk;
  });
}

function metricChange(label, current, previous, goodDirection, isRate = false) {
  const diff = div(current - previous, previous);
  const direction = label === "CPC" && diff >= 0 ? "上涨" : diff >= 0 ? "提升" : "下降";
  const value = isRate ? pctPoint(current - previous) : pct0(Math.abs(diff));
  const cls = label === "CPC"
    ? (diff > 0 ? "cpc-up" : diff < 0 ? "cpc-down" : "neutral")
    : ((goodDirection === "higher" && diff >= 0) || (goodDirection === "lower" && diff <= 0) ? "positive" : "warning");
  return `${label}<strong class="${cls}">${direction}${value}</strong>`;
}

function kpiMom(current, previous, goodDirection, hasPreviousRows) {
  if (!hasPreviousRows || !Number(previous)) return { text: "环比 --", className: "muted" };
  const diff = div(Number(current || 0) - Number(previous || 0), Number(previous || 0));
  const sign = diff > 0 ? "+" : diff < 0 ? "-" : "";
  let className = "neutral";
  if (goodDirection === "higher") className = diff >= 0 ? "positive" : "warning";
  if (goodDirection === "lower") className = diff > 0 ? "cpc-up" : diff < 0 ? "cpc-down" : "neutral";
  return { text: `环比 ${sign}${pct0(Math.abs(diff))}`, className };
}

function abnormalNotes(current, previous) {
  const notes = [];
  if (div(current["ROI"] - previous["ROI"], previous["ROI"]) <= -0.1) notes.push("ROI 环比下降超过 10%");
  if (div(current["CPC"] - previous["CPC"], previous["CPC"]) >= 0.1) notes.push("CPC 环比上涨超过 10%");
  if (div(current["CVR"] - previous["CVR"], previous["CVR"]) <= -0.1) notes.push("CVR 环比下降超过 10%");
  if (current["花费"] > previous["花费"] && current["GMV"] < previous["GMV"]) notes.push("消耗增长但 GMV 下降");
  return notes.length ? notes.join("；") : "暂无明显异常。";
}

function aggregate(rows, keys) {
  const map = new Map();
  rows.forEach((row) => {
    const id = keys.map((key) => row[key] ?? "").join("|");
    if (!map.has(id)) {
      const base = Object.fromEntries(keys.map((key) => [key, row[key] ?? ""]));
      map.set(id, { ...base, 展现: 0, 点击: 0, 花费: 0, 订单: 0, GMV: 0, 新客数: 0 });
    }
    const target = map.get(id);
    ["展现", "点击", "花费", "订单", "GMV", "新客数"].forEach((metric) => {
      target[metric] += Number(row[metric] || 0);
    });
  });
  return [...map.values()].map(addRates).sort((a, b) => b["花费"] - a["花费"]);
}

function sumRows(rows) {
  return rows.reduce(
    (sum, row) => {
      ["展现", "点击", "花费", "订单", "GMV", "新客数"].forEach((metric) => {
        sum[metric] += Number(row[metric] || 0);
      });
      return sum;
    },
    { 展现: 0, 点击: 0, 花费: 0, 订单: 0, GMV: 0, 新客数: 0 }
  );
}

function addRates(row) {
  row["ROI"] = div(row["GMV"], row["花费"]);
  row["CTR"] = div(row["点击"], row["展现"]);
  row["CPC"] = div(row["花费"], row["点击"]);
  row["CVR"] = div(row["订单"], row["点击"]);
  row["ASP"] = div(row["GMV"], row["订单"]);
  row["新客数占比"] = div(row["新客数"], row["订单"]);
  return row;
}

function addShares(products) {
  const spend = products.reduce((sum, row) => sum + row["花费"], 0);
  const gmv = products.reduce((sum, row) => sum + row["GMV"], 0);
  return products
    .map((row) => ({ ...row, 花费占比: div(row["花费"], spend), GMV占比: div(row["GMV"], gmv) }))
    .sort((a, b) => b["花费"] - a["花费"]);
}

function addSharesAgainstTotal(rows, totals) {
  return rows
    .map((row) => ({ ...row, 花费占比: div(row["花费"], totals["花费"]), GMV占比: div(row["GMV"], totals["GMV"]) }))
    .sort((a, b) => b["花费"] - a["花费"]);
}

function div(a, b) {
  return b ? a / b : 0;
}

function maxBy(rows, key) {
  return rows.reduce((best, row) => (Number(row[key] || 0) > Number(best[key] || 0) ? row : best), {});
}

function minBy(rows, key) {
  return rows.reduce((best, row) => (Number(row[key] || 0) < Number(best[key] ?? Infinity) ? row : best), {});
}

function avgBy(rows, key) {
  return rows.length ? rows.reduce((sum, row) => sum + Number(row[key] || 0), 0) / rows.length : 0;
}

function vsAvg(value, avg) {
  const diff = div(Number(value || 0) - avg, avg);
  const direction = diff >= 0 ? "高于均值" : "低于均值";
  return `<strong>${direction}${pct0(Math.abs(diff))}</strong>`;
}

function productListText(rows) {
  if (!rows.length) return "无";
  const names = rows.slice(0, 5).map((row) => row["商品品线"]);
  return rows.length > 5 ? `${names.join("、")}等` : names.join("、");
}

function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

function skuOptions(rows) {
  return unique(rows.map((row) => row["SKU"]).filter((value) => value && value !== "nan")).sort((a, b) => a.localeCompare(b, "zh-CN"));
}

function monthOptions(rows) {
  return unique(rows.map((row) => monthKey(row["日期"])).filter(Boolean)).sort();
}

function monthRange(rows, month) {
  const dates = rows.map((row) => row["日期"]).filter((date) => monthKey(date) === month).sort();
  return { start: dates[0] || "", end: dates[dates.length - 1] || "" };
}

function monthKey(date) {
  return date ? String(date).slice(0, 7) : "";
}

function previousEqualLengthRange(start, end) {
  if (!isIsoDate(start) || !isIsoDate(end) || end < start) return { start: "", end: "" };
  const spanDays = daysBetween(start, end);
  const previousEnd = addDays(start, -1);
  const previousStart = addDays(previousEnd, -spanDays);
  return { start: previousStart, end: previousEnd };
}

function isIsoDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(value || ""));
}

function daysBetween(start, end) {
  const startDate = new Date(`${start}T00:00:00`);
  const endDate = new Date(`${end}T00:00:00`);
  return Math.max(0, Math.round((endDate - startDate) / 86400000));
}

function addDays(date, delta) {
  const target = new Date(`${date}T00:00:00`);
  target.setDate(target.getDate() + delta);
  return target.toISOString().slice(0, 10);
}

function fmt0(value) {
  return Math.round(Number(value || 0)).toLocaleString("zh-CN");
}

function fmt2(value) {
  return Number(value || 0).toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtWan(value) {
  return (Number(value || 0) / 10000).toLocaleString("zh-CN", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

function fmtWanText(value) {
  return `${fmtWan(value)}万`;
}

function fmtScaledValue(value) {
  const number = Number(value || 0);
  if (Math.abs(number) < 1000) {
    return fmt0(number);
  }
  if (Math.abs(number) < 10000) {
    return `${(number / 1000).toLocaleString("zh-CN", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}K`;
  }
  return fmtWanText(number);
}

function fmtAnalysisValue(value) {
  return fmtScaledValue(value);
}

function summaryValue(value, isSummary) {
  return fmtScaledValue(value);
}

function pct0(value) {
  return `${Math.round(Number(value || 0) * 100)}%`;
}

function pct1(value) {
  return `${(Number(value || 0) * 100).toLocaleString("zh-CN", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;
}

function pctPoint(value) {
  const points = Math.round(Number(value || 0) * 100);
  return `${Math.abs(points)}pct`;
}

function dateLabel(value) {
  return value ? String(value).slice(5) : "-";
}

function deltaText(last, first) {
  const diff = Number(last || 0) - Number(first || 0);
  if (!Number.isFinite(diff)) return "暂无可比数据";
  return diff >= 0 ? `提升 <strong>${fmt0(diff)}</strong>` : `下降 <strong>${fmt0(Math.abs(diff))}</strong>`;
}

function shortLabel(value, max) {
  return value.length > max ? `${value.slice(0, max)}…` : value;
}

function axisLabelSvg(label, share, x, y, slotWidth = 96, maxChars = 6, lineCount = 1) {
  const safeLabel = String(label || "-");
  const fontSize = 11;
  const chars = Array.from(safeLabel);
  const lines = [];
  for (let index = 0; index < chars.length; index += maxChars) {
    lines.push(chars.slice(index, index + maxChars).join(""));
  }
  const visibleLines = lines.slice(0, lineCount);
  if (lines.length > lineCount && visibleLines.length) visibleLines[visibleLines.length - 1] = `${visibleLines[visibleLines.length - 1].slice(0, Math.max(1, maxChars - 1))}…`;
  const nameLines = visibleLines.map((line, index) => `<text class="tick scene-axis-label scene-axis-name" x="${x}" y="${y + index * 16}" text-anchor="middle" font-size="${fontSize}">${escapeHtml(line)}</text>`).join("");
  const shareY = y + lineCount * 16 + 6;
  return `<g><title>${escapeHtml(safeLabel)}</title>${nameLines}<text class="tick scene-axis-label scene-axis-share" x="${x}" y="${shareY}" text-anchor="middle">消耗${share}</text></g>`;
}

function sceneStackColor(name, idx) {
  if (sceneColorMap[name]) return sceneColorMap[name];
  if (productColorMap[name]) return productColorMap[name];
  return productPalette[stableColorIndex(name || String(idx), productPalette.length)];
}

function stableColorIndex(value, length) {
  let hash = 0;
  for (let i = 0; i < String(value).length; i += 1) {
    hash = (hash * 31 + String(value).charCodeAt(i)) >>> 0;
  }
  return hash % length;
}

function axisLabelFontSize(label, slotWidth) {
  const estimated = visualLength(label) * 11;
  if (estimated <= slotWidth) return 11;
  const size = Math.max(8, Math.min(11, (slotWidth / Math.max(1, visualLength(label))) * 0.96));
  return Math.round(size * 10) / 10;
}

function fitSvgTextAttrs(value, maxWidth, baseSize = 12, minSize = 9) {
  const length = Math.max(1, visualLength(value));
  const size = Math.max(minSize, Math.min(baseSize, (maxWidth / length) * 0.94));
  const rounded = Math.round(size * 10) / 10;
  const textLength = length * rounded > maxWidth ? ` textLength="${Math.max(44, maxWidth)}" lengthAdjust="spacingAndGlyphs"` : "";
  return { fontSize: rounded, textLength };
}

function visualLength(value) {
  return String(value || "").split("").reduce((sum, char) => {
    if (/[\u4e00-\u9fff]/.test(char)) return sum + 1;
    if (/[A-Z0-9]/i.test(char)) return sum + 0.58;
    return sum + 0.42;
  }, 0);
}

function ellipsisByVisual(value, maxVisual) {
  const text = String(value || "");
  if (visualLength(text) <= maxVisual) return text;
  let output = "";
  let length = 0;
  for (const char of text) {
    const charLength = /[\u4e00-\u9fff]/.test(char) ? 1 : (/[A-Z0-9]/i.test(char) ? 0.58 : 0.42);
    if (length + charLength > maxVisual - 1) break;
    output += char;
    length += charLength;
  }
  return `${output}…`;
}

function wrapText(value, size) {
  const text = String(value || "");
  const chunks = [];
  for (let idx = 0; idx < text.length; idx += size) chunks.push(text.slice(idx, idx + size));
  return chunks.length ? chunks : [""];
}

function slug(value) {
  return String(value).replace(/[^\w\u4e00-\u9fa5-]+/g, "-");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value);
}

function legend(items) {
  return `<div class="legend">${items.map(([label, color]) => `<span><i style="background:${color}"></i>${escapeHtml(label)}</span>`).join("")}</div>`;
}

function smoothPath(points) {
  if (points.length < 2) return "";
  let path = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length; i += 1) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    const midX = (x0 + x1) / 2;
    path += ` C ${midX} ${y0}, ${midX} ${y1}, ${x1} ${y1}`;
  }
  return path;
}

function emptySvg(text) {
  return `<svg viewBox="0 0 800 240"><text x="400" y="120" text-anchor="middle" fill="#6f7b75">${text}</text></svg>`;
}
