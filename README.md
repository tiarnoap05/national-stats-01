# national-stats-01

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/tiarnoap05/national-stats-01/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/tiarnoap05/national-stats-01/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# Nusantara Data — Indonesia in Numbers

A working national statistics site for Indonesia, as static files with no build
step and no network requests. Open `app/index.html` in a browser (or serve
`app/` with any static server) and explore five sections, each reached by a
link: Overview, Population, Economy, Health &amp; Education, and Regions.

## What it shows

- **Overview** — eight headline indicators (population, GDP, growth, inflation,
  unemployment, poverty, HDI, life expectancy), a GDP-growth chart and the five
  largest provinces.
- **Population** — population trend 2021–2026 with a line/bar toggle, largest
  cities with name/population sorting, and the country's age and density profile.
- **Economy** — one chart that switches between real GDP growth, CPI inflation
  and unemployment (2021–2025), plus a line/bar toggle, quarterly growth for
  2025, and money &amp; debt facts.
- **Health &amp; Education** — HDI, life expectancy and mean years of schooling
  charts (switchable), schooling and living-standards facts.
- **Regions** — all 24 provinces in the table with a live search box and four
  sort orders, plus population by island group.

Every control works; every chart is drawn by hand on Canvas 2D from the
figures in `app/data.js`. Nothing is fetched from the network.

## Figures and sources

All figures are published statistics, each shown on the page with its source
and year:

- Population 284.4M (2025), GDP growth, inflation, unemployment, poverty —
  Badan Pusat Statistik (BPS); provincial populations 2024 — Wikidata/BPS.
- GDP $1.45T nominal / $5.05T PPP, government debt 38.6% of GDP — IMF, World
  Economic Outlook.
- HDI 75.90 (2025), life expectancy 74.47 years, mean schooling 9.07 years,
  expected schooling 13.30 years — BPS, Human Development Index 2025
  (release No. 104/11/Th. XXVIII, 5 Nov 2025).
- Median age 31, density 149/km², university enrolment 44.9% — World Bank.
- Internet penetration 79.5% (2024) — APJII. Policy rate 5.75% (Sep 2026) —
  Bank Indonesia. Largest cities — GeoNames.

## How to run

```sh
# serve app/ and open http://localhost:8080
python3 -m http.server 8080 --directory app
```

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to `/output` and writes `/output/dossier.json` with the kit's
`vendor/makefun-frontend.ts` library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=310ssgcx&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
