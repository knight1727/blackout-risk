# Blackout risk

Calculates how often a power grid cannot meet its load.

![Tool](report/figures/tool.png)

## Features

- Exact calculation for the IEEE test system with 32 plants
- Fast random simulation (cross-entropy method)
- Shows what solar power really adds

## Results

| Shortage per year | Value |
|---|---|
| Published | 9.39 h |
| This project | 9.39 h |
| With 1000 MW of solar power | 4.3 h |

Method and limits: [report](report/report.pdf).

## Run it

Needs Node.js 22 or newer. There are no packages to install.

```
npm start              # http://127.0.0.1:4411
npm test
npm run experiments
```

Transmission lines and maintenance are not included.

Developed with AI assistance (Claude).
