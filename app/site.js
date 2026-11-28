// Page wiring for Singapore in Figures. Each page declares what it needs with
// data-hook attributes; this file reads the figures from data.js, draws the
// charts from charts.js, and makes every control on the page do what it says.

import {
  KEY_FIGURES, RELEASES, POPULATION_SERIES, COMPOSITION_2024, AGE_BANDS_2024,
  AGEING_2024, ETHNIC_2024, PYRAMID_2024, GDP_GROWTH, GDP_LEVELS_2024,
  TRADE_2024, CPI_ANNUAL, CPI_INDEX, CORE_CPI_2024, UNEMPLOYMENT, LABOUR_LEVELS,
  REGIONS_2025, PLANNING_AREAS_2025, DATASETS,
  HOUSING_RPI_2024, HOUSING_TX_ANNUAL, HOUSING_FACTS,
  EDUCATION_MYS, EDUCATION_GRADUATES_2024, EDUCATION_COMPARE, EDUCATION_FACTS,
} from "./data.js";
import { barChart, lineChart, pyramidChart, hbarChart, fmtInt } from "./charts.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// --- Shared: mark the current page in the navigation ---
const page = document.body.dataset.page || "home";
$$("nav a").forEach((a) => {
  if (a.dataset.nav === page) a.setAttribute("aria-current", "page");
});

// --- Home: key figures strip, releases, datasets, population line ---
function renderHome() {
  const strip = $("#key-figures");
  if (strip) {
    strip.innerHTML = KEY_FIGURES.map((f) => `
      <div class="figure">
        <p class="figure-label">${f.label}</p>
        <p class="figure-value">${f.value}</p>
        <p class="figure-delta">${f.delta}</p>
        <p class="figure-note">${f.note}</p>
        <p class="figure-source">Source: ${f.source}</p>
      </div>`).join("");
  }
  const rel = $("#releases");
  if (rel) {
    rel.innerHTML = RELEASES.map((r) => `
      <li><p class="release-title">${r.title}</p>
      <p class="release-meta">${r.publisher}, ${r.date}</p>
      <p>${r.what}</p></li>`).join("");
  }
  const ds = $("#datasets");
  if (ds) {
    ds.innerHTML = `<p class="section-count">${DATASETS.length} datasets on this site</p>` +
      DATASETS.map((d) => `<li><span class="dataset-name">${d.name}</span><span class="dataset-source">${d.source}, ${d.vintage}</span></li>`).join("");
  }
  const pop = $("#home-population");
  if (pop) {
    pop.innerHTML = lineChart(
      POPULATION_SERIES.map((r) => ({ label: String(r.year).slice(2), value: r.total / 1e6 })),
      { label: "Total population, millions, end-June", format: (v) => v.toFixed(2) + "m" },
    );
  }
}

// --- Population: line chart, composition, pyramid, age bands, ethnic shares ---
function renderPopulation() {
  const line = $("#population-line");
  if (line) {
    line.innerHTML = lineChart(
      POPULATION_SERIES.map((r) => ({ label: String(r.year).slice(2), value: r.total / 1e6 })),
      { label: "Total population, millions, end-June", format: (v) => v.toFixed(2) + "m" },
    );
  }
  const comp = $("#composition");
  if (comp) {
    comp.innerHTML = COMPOSITION_2024.map((c) => `
      <tr><td>${c.group}</td><td class="num">${fmtInt(c.count)}</td><td class="num">${c.change}</td></tr>`).join("");
  }
  const ageing = $("#ageing");
  if (ageing) {
    ageing.innerHTML = `
      <tr><td>Residents aged 65 and over</td><td class="num">${fmtInt(AGEING_2024.residents65plus)}</td><td class="num">18.0% of residents</td></tr>
      <tr><td>Median age of citizens</td><td class="num">${AGEING_2024.medianAgeCitizens} years</td><td class="num">2024</td></tr>
      <tr><td>Resident total fertility rate</td><td class="num">${AGEING_2024.tfrResident}</td><td class="num">2024</td></tr>`;
  }
  const bands = $("#age-bands");
  if (bands) {
    bands.innerHTML = hbarChart(
      AGE_BANDS_2024.map((b) => ({ label: b.band, value: b.share })),
      { label: "Resident age structure, percent, 2024", format: (v) => v.toFixed(1) + "%" },
    );
  }
  const ethnic = $("#ethnic");
  if (ethnic) {
    ethnic.innerHTML = hbarChart(
      ETHNIC_2024.map((b) => ({ label: b.group, value: b.share })),
      { label: "Resident ethnic composition, percent, 2024", format: (v) => v.toFixed(1) + "%" },
    );
  }
  const pyr = $("#pyramid");
  const toggle = $("#pyramid-toggle");
  const drawPyramid = (mode) => {
    if (!pyr) return;
    const total = PYRAMID_2024.bands.reduce((s, b) => s + b.male + b.female, 0);
    const bands = PYRAMID_2024.bands.map((b) => mode === "share"
      ? { band: b.band, male: (b.male / total) * 100, female: (b.female / total) * 100 }
      : { band: b.band, male: b.male, female: b.female });
    pyr.innerHTML = pyramidChart(bands, {
      label: "Population by five-year age group and sex, 2024",
      showValues: mode === "count",
    });
    if (toggle) $$("button", toggle).forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.mode === mode)));
  };
  if (toggle) {
    $$("button", toggle).forEach((btn) => btn.addEventListener("click", () => drawPyramid(btn.dataset.mode)));
  }
  drawPyramid("count");
}

// --- Economy: GDP growth bars, year review selector, trade table ---
function renderEconomy() {
  const gdp = $("#gdp-growth");
  if (gdp) {
    gdp.innerHTML = barChart(
      GDP_GROWTH.map((r) => ({ label: String(r.year), value: r.growth, highlight: r.year === 2024 })),
      { label: "Real GDP growth, percent", format: (v) => (v > 0 ? "+" : "") + v.toFixed(1) + "%" },
    );
  }
  const levels = $("#gdp-levels");
  if (levels) {
    levels.innerHTML = GDP_LEVELS_2024.map((g) => `
      <tr><td>${g.label}</td><td class="num">${g.value}</td><td>${g.source}</td></tr>`).join("");
  }
  const trade = $("#trade");
  if (trade) {
    trade.innerHTML = TRADE_2024.map((t) => `
      <tr><td>${t.item}</td><td class="num">S$${fmtInt(t.value)}m</td><td class="num">${t.change}</td></tr>`).join("");
  }
  const sel = $("#year-review");
  const out = $("#year-review-out");
  if (sel && out) {
    const years = [2020, 2021, 2022, 2023, 2024];
    sel.innerHTML = years.map((y) => `<option value="${y}"${y === 2024 ? " selected" : ""}>${y}</option>`).join("");
    const showYear = (y) => {
      const g = GDP_GROWTH.find((r) => r.year === y);
      const c = CPI_ANNUAL.find((r) => r.year === y);
      const u = UNEMPLOYMENT.overall.find((r) => r.year === y);
      const p = POPULATION_SERIES.find((r) => r.year === y);
      out.innerHTML = `
        <tr><td>Real GDP growth</td><td class="num">${g ? (g.growth > 0 ? "+" : "") + g.growth.toFixed(1) + "%" : "—"}</td><td>MTI</td></tr>
        <tr><td>CPI, all items</td><td class="num">${c ? (c.change > 0 ? "+" : "") + c.change.toFixed(1) + "%" : "—"}</td><td>DOS</td></tr>
        <tr><td>Unemployment, overall</td><td class="num">${u ? u.rate.toFixed(1) + "%" : "—"}</td><td>MOM</td></tr>
        <tr><td>Total population, June</td><td class="num">${p ? fmtInt(p.total) : "—"}</td><td>DOS</td></tr>`;
    };
    sel.addEventListener("change", () => showYear(Number(sel.value)));
    showYear(2024);
  }
}

// --- Prices: CPI bars, core CPI, and the calculator ---
function renderPrices() {
  const cpi = $("#cpi-chart");
  if (cpi) {
    cpi.innerHTML = barChart(
      CPI_ANNUAL.map((r) => ({ label: String(r.year), value: r.change, highlight: r.year === 2024 })),
      { label: "CPI all items, annual percent change", format: (v) => (v > 0 ? "+" : "") + v.toFixed(1) + "%" },
    );
  }
  const core = $("#core-cpi");
  if (core) {
    core.innerHTML = `
      <tr><td>Core CPI, 2024 average</td><td class="num">+${CORE_CPI_2024.average.toFixed(1)}%</td></tr>
      <tr><td>Core CPI, December 2024 year on year</td><td class="num">+${CORE_CPI_2024.decemberYoY.toFixed(1)}%</td></tr>
      <tr><td>CPI all items, December 2024 year on year</td><td class="num">+1.6%</td></tr>`;
  }
  const idx = $("#cpi-index");
  if (idx) {
    idx.innerHTML = Object.entries(CPI_INDEX).map(([y, v]) => `
      <tr><td>${y}</td><td class="num">${v.toFixed(1)}</td></tr>`).join("");
  }
  const amount = $("#calc-amount");
  const from = $("#calc-from");
  const to = $("#calc-to");
  const result = $("#calc-result");
  if (amount && from && to && result) {
    const years = Object.keys(CPI_INDEX).map(Number);
    [from, to].forEach((selEl) => {
      selEl.innerHTML = years.map((y) => `<option value="${y}">${y}</option>`).join("");
    });
    from.value = "2019";
    to.value = "2024";
    const calc = () => {
      const a = parseFloat(amount.value);
      const f = CPI_INDEX[Number(from.value)];
      const t = CPI_INDEX[Number(to.value)];
      if (!Number.isFinite(a) || a <= 0 || !f || !t) {
        result.textContent = "Enter an amount above S$0.";
        return;
      }
      const out = (a * t) / f;
      result.textContent = `S$${a.toLocaleString("en-SG")} in ${from.value} buys what S$${out.toLocaleString("en-SG", { maximumFractionDigits: 2 })} buys in ${to.value}. CPI index ${f.toFixed(1)} → ${t.toFixed(1)} (2019 = 100).`;
    };
    [amount, from, to].forEach((el) => el.addEventListener("input", calc));
    calc();
  }
}

// --- Labour: unemployment series toggle, levels ---
function renderLabour() {
  const chart = $("#unemployment-chart");
  const toggle = $("#unemployment-toggle");
  const drawSeries = (key) => {
    if (!chart) return;
    const series = UNEMPLOYMENT[key];
    const names = { overall: "Overall", resident: "Resident", citizen: "Citizen" };
    chart.innerHTML = lineChart(
      series.map((r) => ({ label: String(r.year), value: r.rate })),
      { label: `Unemployment rate, ${names[key]}, percent, annual average`, format: (v) => v.toFixed(1) + "%" },
    );
    if (toggle) $$("button", toggle).forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.series === key)));
  };
  if (toggle) {
    $$("button", toggle).forEach((btn) => btn.addEventListener("click", () => drawSeries(btn.dataset.series)));
  }
  drawSeries("overall");
  const levels = $("#labour-levels");
  if (levels) {
    levels.innerHTML = LABOUR_LEVELS.map((l) => `
      <tr><td>${l.label}</td><td class="num">${l.value}</td><td>${l.note}</td><td>${l.source}</td></tr>`).join("");
  }
}

// --- Regions: bars, searchable and sortable tables ---
function renderRegions() {
  const bars = $("#region-bars");
  if (bars) {
    bars.innerHTML = hbarChart(
      [...REGIONS_2025].sort((a, b) => b.pop - a.pop).map((r) => ({ label: r.name, value: r.pop })),
      { label: "Resident population by region, June 2025", format: (v) => fmtInt(v) },
    );
  }
  const density = (r) => Math.round(r.pop / r.area);
  const regionBody = $("#region-table");
  const drawRegions = (rows) => {
    if (!regionBody) return;
    regionBody.innerHTML = rows.map((r) => `
      <tr><td>${r.name}</td><td class="num">${fmtInt(r.pop)}</td><td class="num">${r.area.toFixed(1)}</td><td class="num">${fmtInt(density(r))}</td><td class="num">${r.areas}</td><td>${r.centre}</td></tr>`).join("");
  };
  drawRegions([...REGIONS_2025].sort((a, b) => b.pop - a.pop));
  const sortRegion = $("#sort-region");
  if (sortRegion) {
    sortRegion.addEventListener("change", () => {
      const rows = [...REGIONS_2025];
      if (sortRegion.value === "pop") rows.sort((a, b) => b.pop - a.pop);
      if (sortRegion.value === "density") rows.sort((a, b) => density(b) - density(a));
      if (sortRegion.value === "name") rows.sort((a, b) => a.name.localeCompare(b.name));
      drawRegions(rows);
    });
  }
  const areaBody = $("#area-table");
  const search = $("#area-search");
  const filter = $("#area-filter");
  const drawAreas = () => {
    if (!areaBody) return;
    const q = (search ? search.value : "").trim().toLowerCase();
    const f = filter ? filter.value : "all";
    const rows = PLANNING_AREAS_2025.filter((a) =>
      (!q || a.name.toLowerCase().includes(q)) && (f === "all" || a.region === f));
    areaBody.innerHTML = rows.length ? rows.map((a) => `
      <tr><td>${a.name}</td><td>${a.region}</td><td class="num">${fmtInt(a.pop)}</td></tr>`).join("")
      : `<tr><td colspan="3">No planning area matches that search.</td></tr>`;
    const count = $("#area-count");
    if (count) count.textContent = `${rows.length} of ${PLANNING_AREAS_2025.length} planning areas shown.`;
  };
  if (filter) {
    filter.innerHTML = `<option value="all">All regions</option>` +
      [...new Set(PLANNING_AREAS_2025.map((a) => a.region))].map((r) => `<option value="${r}">${r}</option>`).join("");
    filter.addEventListener("change", drawAreas);
  }
  if (search) search.addEventListener("input", drawAreas);
  drawAreas();
}

// --- Housing: RPI bars, quarter selector, transactions, facts ---
function renderHousing() {
  const rpi = $("#housing-rpi");
  if (rpi) {
    rpi.innerHTML = barChart(
      HOUSING_RPI_2024.map((r) => ({ label: r.quarter, value: r.rpi, highlight: r.quarter === "4Q 2024" })),
      { label: "HDB Resale Price Index, 2009 = 100", format: (v) => v.toFixed(1) },
    );
  }
  const sel = $("#housing-quarter");
  const out = $("#housing-quarter-out");
  if (sel && out) {
    sel.innerHTML = HOUSING_RPI_2024.map((r) => `<option value="${r.quarter}"${r.quarter === "4Q 2024" ? " selected" : ""}>${r.quarter}</option>`).join("");
    const showQuarter = (q) => {
      const r = HOUSING_RPI_2024.find((x) => x.quarter === q);
      if (!r) return;
      out.innerHTML = `
        <tr><td>Resale Price Index</td><td class="num">${r.rpi.toFixed(1)}</td><td>HDB</td></tr>
        <tr><td>Resale transactions</td><td class="num">${fmtInt(r.tx)}</td><td>HDB</td></tr>`;
    };
    sel.addEventListener("change", () => showQuarter(sel.value));
    showQuarter("4Q 2024");
  }
  const tx = $("#housing-tx");
  if (tx) {
    tx.innerHTML = HOUSING_TX_ANNUAL.map((t) => `
      <tr><td>${t.year}</td><td class="num">${fmtInt(t.tx)}</td></tr>`).join("");
  }
  const facts = $("#housing-facts");
  if (facts) {
    facts.innerHTML = HOUSING_FACTS.map((f) => `
      <tr><td>${f.label}</td><td class="num">${f.value}</td><td>${f.note}</td><td>${f.source}</td></tr>`).join("");
  }
}

// --- Education: schooling line, graduates bars, decade compare, facts ---
function renderEducation() {
  const mys = $("#education-mys");
  if (mys) {
    mys.innerHTML = lineChart(
      EDUCATION_MYS.map((r) => ({ label: String(r.year), value: r.v })),
      { label: "Mean years of schooling, residents aged 25 and over", format: (v) => v.toFixed(1) + " years" },
    );
  }
  const grads = $("#education-graduates");
  if (grads) {
    grads.innerHTML = barChart(
      EDUCATION_GRADUATES_2024.map((g) => ({ label: g.level, value: g.n })),
      { label: "Graduates, 2024", format: (v) => fmtInt(v) },
    );
  }
  const toggle = $("#education-compare");
  const out = $("#education-compare-out");
  const showYear = (y) => {
    if (!out) return;
    const c = EDUCATION_COMPARE[y];
    if (!c) return;
    out.innerHTML = `
      <tr><td>Mean years of schooling</td><td class="num">${c.mys.toFixed(1)} years</td><td>SingStat</td></tr>
      <tr><td>Residents aged 25–34 with university qualifications</td><td class="num">${c.uni2534.toFixed(1)}%</td><td>DOS, Population Trends 2025</td></tr>`;
    if (toggle) $$("button", toggle).forEach((btn) => btn.setAttribute("aria-pressed", String(Number(btn.dataset.year) === y)));
  };
  if (toggle) {
    $$("button", toggle).forEach((btn) => btn.addEventListener("click", () => showYear(Number(btn.dataset.year))));
  }
  showYear(2024);
  const facts = $("#education-facts");
  if (facts) {
    facts.innerHTML = EDUCATION_FACTS.map((f) => `
      <tr><td>${f.label}</td><td class="num">${f.value}</td><td>${f.note}</td><td>${f.source}</td></tr>`).join("");
  }
}

({ home: renderHome, population: renderPopulation, economy: renderEconomy, prices: renderPrices, labour: renderLabour, regions: renderRegions, housing: renderHousing, education: renderEducation })[page]?.();
