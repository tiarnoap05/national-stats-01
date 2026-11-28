// Nusantara Data — pages and routing. One hash route per section; every
// control on every page works: chart toggles, metric switches, table sorting
// and the province search all re-render from the figures in data.js.

import {
  META, SOURCES, HEADLINES, POPULATION_SERIES, GROWTH_SERIES,
  GROWTH_QUARTERLY_2025, INFLATION_SERIES, UNEMPLOYMENT_SERIES,
  HDI_SERIES, LIFE_SERIES, SCHOOLING_SERIES, EXPECTED_SCHOOLING_SERIES,
  CITIES, PROVINCES, ISLAND_GROUPS, EXTRA_FACTS,
} from "./data.js";
import { drawChart, drawHbars, fmt } from "./charts.js";

const NAV = [
  { route: "", label: "Overview" },
  { route: "population", label: "Population" },
  { route: "economy", label: "Economy" },
  { route: "health", label: "Health & Education" },
  { route: "regions", label: "Regions" },
];

function sourceLine(source) {
  return `<p class="source">Source: ${source}</p>`;
}

function kpiCards() {
  return `<div class="kpis">` + HEADLINES.map((h) => `
    <article class="kpi">
      <div class="kpi-label">${h.label}</div>
      <div class="kpi-value">${h.value}</div>
      <div class="kpi-sub">${h.sub}</div>
    </article>`).join("") + `</div>`;
}

function navHtml(active) {
  return `<nav class="tabs" aria-label="Sections">` + NAV.map((n) => `
    <a href="#/${n.route}" class="${n.route === active ? "active" : ""}">${n.label}</a>`).join("") + `</nav>`;
}

// ---------- Overview ----------
function viewOverview() {
  const top5 = [...PROVINCES].sort((a, b) => b.population - a.population).slice(0, 5);
  return `
  <section>
    <h1>Indonesia in numbers</h1>
    <p class="lede">The headline figures for the world's fourth most populous country —
    38 provinces across 7 island groups, 1,892,555 km² of land, capital Jakarta.
    Every figure below names its source and year.</p>
    ${kpiCards()}
    <div class="grid2">
      <article class="card">
        <h2>Real GDP growth, 2021–2025</h2>
        <canvas id="ch-growth" class="chart" height="300"></canvas>
        ${sourceLine(SOURCES.bps + " — annual real GDP growth")}
      </article>
      <article class="card">
        <h2>Largest provinces by population</h2>
        <canvas id="ch-provinces" class="chart"></canvas>
        ${sourceLine(SOURCES.wikidata + " — 2024")}
      </article>
    </div>
    <article class="card">
      <h2>At a glance</h2>
      <ul class="facts">
        <li><strong>Median age:</strong> ${EXTRA_FACTS.medianAge.value} — a young country, half the population under 31.</li>
        <li><strong>GDP per capita:</strong> ${EXTRA_FACTS.gdpPerCapita.value} nominal, ${EXTRA_FACTS.gdpPerCapitaPpp.value} at purchasing-power parity (2025, IMF).</li>
        <li><strong>Two counts of the people:</strong> BPS projects ${HEADLINES[0].value} residents in 2025, while the civil registry (Dukcapil) counted ${EXTRA_FACTS.registeredPopulation.value} registered residents in ${EXTRA_FACTS.registeredPopulation.year}. The registry counts everyone recorded; the projection counts who actually lives here.</li>
        <li><strong>Java holds most of the country:</strong> 158.1 million people, 55.6% of the population, on one island (mid-2025).</li>
        <li><strong>Internet:</strong> ${EXTRA_FACTS.internet.value} of Indonesians were online in 2024 (APJII).</li>
      </ul>
    </article>
  </section>`;
}

function mountOverview() {
  drawChart(document.getElementById("ch-growth"),
    GROWTH_SERIES.map((s) => ({ label: s.year, value: s.value })),
    { kind: "line", unit: "%", decimals: 2 });
  drawHbars(document.getElementById("ch-provinces"),
    [...PROVINCES].sort((a, b) => b.population - a.population).slice(0, 5)
      .map((p) => ({ label: p.name, value: p.population })),
    { format: (v) => (v / 1e6).toFixed(1) + "M" });
}

// ---------- Population ----------
let popKind = "line";
let citySort = "pop";

function viewPopulation() {
  return `
  <section>
    <h1>Population</h1>
    <p class="lede">284.4 million people in 2025 (BPS projection) — the world's 4th largest
    population, growing by roughly 1% a year.</p>
    <article class="card">
      <h2>Population, 2021–2026 <span class="note">millions · 2026 is an estimate</span></h2>
      <div class="controls">
        <button data-kind="line" class="${popKind === "line" ? "on" : ""}">Line</button>
        <button data-kind="bar" class="${popKind === "bar" ? "on" : ""}">Bars</button>
      </div>
      <canvas id="ch-pop" class="chart" height="300"></canvas>
      ${sourceLine(SOURCES.bpsPop)}
    </article>
    <div class="grid2">
      <article class="card">
        <h2>Largest cities</h2>
        <div class="controls">
          <button data-sort="pop" class="${citySort === "pop" ? "on" : ""}">By population</button>
          <button data-sort="name" class="${citySort === "name" ? "on" : ""}">By name</button>
        </div>
        <table class="data" id="city-table">
          <thead><tr><th>City</th><th>Province</th><th class="num">Population</th></tr></thead>
          <tbody></tbody>
        </table>
        ${sourceLine(SOURCES.geonames + " — 2024")}
      </article>
      <article class="card">
        <h2>Structure</h2>
        <ul class="facts">
          <li><strong>Median age:</strong> ${EXTRA_FACTS.medianAge.value}.</li>
          <li><strong>Density:</strong> ${EXTRA_FACTS.density.value} (2023, World Bank).</li>
          <li><strong>Labour force:</strong> ${EXTRA_FACTS.labourForce.value} of people aged 15+ take part (2025).</li>
          <li><strong>Youth unemployment:</strong> ${EXTRA_FACTS.youthUnemployment.value} of 15–24 year olds (2025, ILOSTAT).</li>
          <li><strong>Where people live:</strong> Java 158.1M, Sumatra 62.3M, Sulawesi 21.0M, Kalimantan 18.0M, Nusa Tenggara 15.9M, Papua 5.8M, Maluku 3.3M (mid-2025).</li>
        </ul>
      </article>
    </div>
  </section>`;
}

function mountPopulation() {
  const draw = () => drawChart(document.getElementById("ch-pop"),
    POPULATION_SERIES.map((s) => ({ label: s.year, value: s.value })),
    { kind: popKind, unit: "M", decimals: 0 });
  draw();
  document.querySelectorAll("[data-kind]").forEach((b) => {
    b.addEventListener("click", () => {
      popKind = b.dataset.kind;
      document.querySelectorAll("[data-kind]").forEach((x) =>
        x.classList.toggle("on", x === b));
      draw();
    });
  });
  const tbody = document.querySelector("#city-table tbody");
  const fillCities = () => {
    const rows = [...CITIES].sort((a, b) =>
      citySort === "pop" ? b.population - a.population : a.name.localeCompare(b.name));
    tbody.innerHTML = rows.map((c) => `<tr><td>${c.name}</td><td>${c.province}</td><td class="num">${fmt(c.population)}</td></tr>`).join("");
  };
  fillCities();
  document.querySelectorAll("[data-sort]").forEach((b) => {
    b.addEventListener("click", () => {
      citySort = b.dataset.sort;
      document.querySelectorAll("[data-sort]").forEach((x) =>
        x.classList.toggle("on", x === b));
      fillCities();
    });
  });
}

// ---------- Economy ----------
let econMetric = "growth";
let econKind = "line";
const ECON = {
  growth: { title: "Real GDP growth, % per year", series: GROWTH_SERIES, unit: "%", decimals: 2, source: SOURCES.bps },
  inflation: { title: "Consumer price inflation, % per year", series: INFLATION_SERIES, unit: "%", decimals: 2, source: SOURCES.bps },
  unemployment: { title: "Unemployment, % of labour force", series: UNEMPLOYMENT_SERIES, unit: "%", decimals: 1, source: SOURCES.bps },
};

function viewEconomy() {
  return `
  <section>
    <h1>Economy</h1>
    <p class="lede">A $1.45 trillion economy (nominal, 2025, IMF) — the largest in Southeast Asia —
    growing a little over 5% a year.</p>
    <article class="card">
      <h2 id="econ-title">${ECON[econMetric].title}</h2>
      <div class="controls">
        <button data-metric="growth" class="${econMetric === "growth" ? "on" : ""}">Growth</button>
        <button data-metric="inflation" class="${econMetric === "inflation" ? "on" : ""}">Inflation</button>
        <button data-metric="unemployment" class="${econMetric === "unemployment" ? "on" : ""}">Unemployment</button>
        <span class="sep"></span>
        <button data-kind="line" class="${econKind === "line" ? "on" : ""}">Line</button>
        <button data-kind="bar" class="${econKind === "bar" ? "on" : ""}">Bars</button>
      </div>
      <canvas id="ch-econ" class="chart" height="300"></canvas>
      <p class="source" id="econ-source">Source: ${ECON[econMetric].source}</p>
    </article>
    <div class="grid2">
      <article class="card">
        <h2>GDP growth by quarter, 2025</h2>
        <table class="data">
          <thead><tr><th>Quarter</th><th class="num">Growth, % y/y</th></tr></thead>
          <tbody>${GROWTH_QUARTERLY_2025.map((q) => `<tr><td>${q.label}</td><td class="num">${q.value.toFixed(2)}%</td></tr>`).join("")}</tbody>
        </table>
        ${sourceLine(SOURCES.bps)}
      </article>
      <article class="card">
        <h2>Money &amp; debt</h2>
        <ul class="facts">
          <li><strong>GDP (PPP):</strong> ${EXTRA_FACTS.gdpPpp.value} — 7th largest in the world (2025, IMF).</li>
          <li><strong>GDP per capita:</strong> ${EXTRA_FACTS.gdpPerCapita.value} nominal, ${EXTRA_FACTS.gdpPerCapitaPpp.value} PPP (2025).</li>
          <li><strong>Government debt:</strong> ${EXTRA_FACTS.govDebt.value} (2025, IMF).</li>
          <li><strong>Policy rate:</strong> ${EXTRA_FACTS.policyRate.value} (Bank Indonesia, ${EXTRA_FACTS.policyRate.year}).</li>
          <li><strong>Inflation in October 2026:</strong> 3.2% year on year (IMF) — inside Bank Indonesia's target band.</li>
        </ul>
      </article>
    </div>
  </section>`;
}

function mountEconomy() {
  const draw = () => {
    const m = ECON[econMetric];
    document.getElementById("econ-title").textContent = m.title;
    document.getElementById("econ-source").textContent = "Source: " + m.source;
    drawChart(document.getElementById("ch-econ"),
      m.series.map((s) => ({ label: s.year, value: s.value })),
      { kind: econKind, unit: m.unit, decimals: m.decimals });
  };
  draw();
  document.querySelectorAll("[data-metric]").forEach((b) => {
    b.addEventListener("click", () => {
      econMetric = b.dataset.metric;
      document.querySelectorAll("[data-metric]").forEach((x) =>
        x.classList.toggle("on", x === b));
      draw();
    });
  });
  document.querySelectorAll("[data-kind]").forEach((b) => {
    b.addEventListener("click", () => {
      econKind = b.dataset.kind;
      document.querySelectorAll("[data-kind]").forEach((x) =>
        x.classList.toggle("on", x === b));
      draw();
    });
  });
}

// ---------- Health & Education ----------
let healthMetric = "hdi";
const HEALTH = {
  hdi: { title: "Human Development Index, 0–100", series: HDI_SERIES, unit: "", decimals: 2, source: SOURCES.bpsHdi },
  life: { title: "Life expectancy at birth, years", series: LIFE_SERIES, unit: "", decimals: 2, source: SOURCES.bpsHdi },
  schooling: { title: "Mean years of schooling, age 25+", series: SCHOOLING_SERIES, unit: "", decimals: 2, source: SOURCES.bpsHdi },
};

function viewHealth() {
  return `
  <section>
    <h1>Health &amp; Education</h1>
    <p class="lede">Human development keeps climbing: the HDI reached 75.90 in 2025,
    up from 72.81 in 2020 (BPS).</p>
    <article class="card">
      <h2 id="health-title">${HEALTH[healthMetric].title}</h2>
      <div class="controls">
        <button data-hmetric="hdi" class="${healthMetric === "hdi" ? "on" : ""}">HDI</button>
        <button data-hmetric="life" class="${healthMetric === "life" ? "on" : ""}">Life expectancy</button>
        <button data-hmetric="schooling" class="${healthMetric === "schooling" ? "on" : ""}">Schooling</button>
      </div>
      <canvas id="ch-health" class="chart" height="300"></canvas>
      <p class="source" id="health-source">Source: ${HEALTH[healthMetric].source}</p>
    </article>
    <div class="grid2">
      <article class="card">
        <h2>Schooling, 2025</h2>
        <ul class="facts">
          <li><strong>Expected years of schooling:</strong> 13.30 years for a 7-year-old (BPS).</li>
          <li><strong>Mean years of schooling:</strong> 9.07 years for people 25+ (BPS).</li>
          <li><strong>Primary enrolment:</strong> ${EXTRA_FACTS.primaryEnrollment.value} net enrolment rate (2024, BPS).</li>
          <li><strong>University enrolment:</strong> ${EXTRA_FACTS.universityEnrollment.value} gross enrolment (2023, World Bank).</li>
        </ul>
      </article>
      <article class="card">
        <h2>Health &amp; living standards</h2>
        <ul class="facts">
          <li><strong>Life expectancy:</strong> 74.47 years at birth in 2025, up from 73.37 in 2020 (BPS).</li>
          <li><strong>Real spending per person:</strong> ${EXTRA_FACTS.expenditure.value} a year (2025, BPS).</li>
          <li><strong>HDI gap:</strong> DKI Jakarta ${EXTRA_FACTS.hdiJakarta.value} vs Highland Papua ${EXTRA_FACTS.hdiHighlandPapua.value} (2024, BPS).</li>
          <li><strong>Illiteracy:</strong> ${EXTRA_FACTS.illiteracy.value} of people 15+ on average (2024, BPS) — 0.25% in Central Sulawesi, 29.63% in Highland Papua.</li>
        </ul>
      </article>
    </div>
  </section>`;
}

function mountHealth() {
  const draw = () => {
    const m = HEALTH[healthMetric];
    document.getElementById("health-title").textContent = m.title;
    document.getElementById("health-source").textContent = "Source: " + m.source;
    drawChart(document.getElementById("ch-health"),
      m.series.map((s) => ({ label: s.year, value: s.value })),
      { kind: "line", unit: m.unit, decimals: m.decimals });
  };
  draw();
  document.querySelectorAll("[data-hmetric]").forEach((b) => {
    b.addEventListener("click", () => {
      healthMetric = b.dataset.hmetric;
      document.querySelectorAll("[data-hmetric]").forEach((x) =>
        x.classList.toggle("on", x === b));
      draw();
    });
  });
}

// ---------- Regions ----------
function viewRegions() {
  return `
  <section>
    <h1>Regions — 38 provinces</h1>
    <p class="lede">Search the provinces, or sort them. Populations are 2024 figures
    (Wikidata, BPS figures); the 2025 count for the three largest is higher still:
    West Java 50,759,003, East Java 42,089,271, Central Java 38,233,933.</p>
    <article class="card">
      <div class="controls">
        <input id="prov-search" type="search" placeholder="Search a province…" aria-label="Search provinces">
        <select id="prov-sort" aria-label="Sort provinces">
          <option value="pop-desc">Population: high to low</option>
          <option value="pop-asc">Population: low to high</option>
          <option value="name">Name A–Z</option>
          <option value="share-desc">Share of Indonesia</option>
        </select>
      </div>
      <div class="tablewrap">
      <table class="data" id="prov-table">
        <thead><tr><th>Province</th><th>Island group</th><th class="num">Population</th><th class="num">Share</th></tr></thead>
        <tbody></tbody>
      </table>
      </div>
      <p class="source" id="prov-count"></p>
      ${sourceLine(SOURCES.wikidata + " — 2024")}
    </article>
    <article class="card">
      <h2>People by island group, mid-2025</h2>
      <canvas id="ch-groups" class="chart"></canvas>
      ${sourceLine(SOURCES.bpsPop)}
    </article>
  </section>`;
}

function mountRegions() {
  // Share is of the whole country (BPS 2025 projection, 284.4M), not of the
  // 24 provinces listed here, so the percentages match the published shares.
  const total = 284400000;
  const tbody = document.querySelector("#prov-table tbody");
  const search = document.getElementById("prov-search");
  const sort = document.getElementById("prov-sort");
  const count = document.getElementById("prov-count");
  const fill = () => {
    const q = search.value.trim().toLowerCase();
    let rows = PROVINCES.filter((p) => p.name.toLowerCase().includes(q));
    const mode = sort.value;
    rows.sort((a, b) =>
      mode === "pop-desc" ? b.population - a.population :
      mode === "pop-asc" ? a.population - b.population :
      mode === "name" ? a.name.localeCompare(b.name) :
      b.population - a.population);
    tbody.innerHTML = rows.map((p) => `<tr><td>${p.name}</td><td>${p.group}</td><td class="num">${fmt(p.population)}</td><td class="num">${(100 * p.population / total).toFixed(1)}%</td></tr>`).join("")
      || `<tr><td colspan="4">No province matches “${search.value}”.</td></tr>`;
    count.textContent = `Showing ${rows.length} of ${PROVINCES.length} provinces in this table.`;
  };
  search.addEventListener("input", fill);
  sort.addEventListener("change", fill);
  fill();
  drawHbars(document.getElementById("ch-groups"),
    [...ISLAND_GROUPS].sort((a, b) => b.population - a.population)
      .map((g) => ({ label: g.name, value: g.population })),
    { format: (v) => (v / 1e6).toFixed(1) + "M" });
}

// ---------- Router ----------
const PAGES = {
  "": { view: viewOverview, mount: mountOverview },
  "population": { view: viewPopulation, mount: mountPopulation },
  "economy": { view: viewEconomy, mount: mountEconomy },
  "health": { view: viewHealth, mount: mountHealth },
  "regions": { view: viewRegions, mount: mountRegions },
};

export function render() {
  const route = (location.hash || "#/").replace(/^#\/?/, "").split("/")[0];
  const page = PAGES[route] || PAGES[""];
  const app = document.getElementById("app");
  app.innerHTML = navHtml(route) + page.view();
  requestAnimationFrame(() => page.mount());
  window.scrollTo(0, 0);
}
