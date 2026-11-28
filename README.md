# singapore-in-figures

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/ipoel24/singapore-in-figures/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/ipoel24/singapore-in-figures/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Singapore's official numbers in one place: population, economy, prices, labour and regions. Every figure carries its source and vintage. Static files, no network requests, works on desktop and on a phone.

## Run it

```sh
python3 -m http.server 8080 --directory app
```

Then open http://localhost:8080. Or run the hand-in program, which copies the site and its screenshots to the output directory and writes the dossier:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## What is inside

- `app/index.html` — home: the four main figures, latest releases, datasets.
- `app/population.html` — twelve-year series, composition, age pyramid, ageing, ethnic shares.
- `app/economy.html` — real GDP growth, GDP and GNI levels, trade, a year-at-a-glance selector.
- `app/prices.html` — CPI by year, core CPI, and a calculator that reprices a sum between 2019 and 2024.
- `app/labour.html` — unemployment by group with a series switch, employment, median income.
- `app/regions.html` — five planning regions and the largest planning areas, searchable and sortable.
- `app/housing.html` — the HDB resale price index, resale transactions, and home ownership.
- `app/education.html` — mean years of schooling, graduates, and a decade of change.
- `app/data.js` — every figure, each checked against the release named beside it.
- `app/charts.js` — hand-rolled SVG charts, no library.
- `app/site.js` — page wiring; every control does what it says.

## Sources

Department of Statistics, Ministry of Trade and Industry, Ministry of Manpower, Enterprise Singapore, Monetary Authority of Singapore, National Population and Talent Division, United Nations World Population Prospects 2024, World Bank. Figures checked 28 Nov 2026; the latest full year in most tables is 2024.

---

<sub>Entered on [make.fun](https://make.fun/?ref=89n82h5c&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
