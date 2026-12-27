// Builds report/report.pdf. All results come from report/results.json (npm run experiments).
import { readFileSync } from 'node:fs';
import { build, chain, eq, fig, flow, frac, i, n, o, plot, sub, sup, table } from './kit.js';
const R = JSON.parse(readFileSync('report/results.json', 'utf8')), pc = (v, d = 0) => `${(v * 100).toFixed(d)}%`, tool = (t) => fig('<img src="figures/tool.png" alt="">', t, true);
const f = (v, d = 1) => v.toFixed(d), sp = (v) => Math.round(v).toLocaleString('en').replaceAll(',', ' '), k = (v) => R.growth.find((x) => x.k === v), e = (n) => R.err.find((x) => x.n === n);
const g = plot({ x: [0, 24], y: [0, 1.4], xs: [0, 6, 12, 18, 24], ys: [0, 0.4, 0.8, 1.2], xl: 'Time of day (h)', yl: 'Shortage in a year (h)', lines: [{ name: 'Today', dash: '', pts: R.byHour.map((v, i) => [i + 0.5, v]) }, { name: '1000 MW solar', dash: '5 3', pts: R.byHourSun.map((v, i) => [i + 0.5, v]) }], legend: { x: 48, y: 20 } });
await build({ title: 'Risk of Power Shortage in an Electric Grid', subtitle: 'Exact calculation, fast simulation and the value of solar power',
  abstract: `Power plants fail at random, so a grid needs reserve. This project calculates how many hours in a year the plants cannot meet the load. For the IEEE test system with 32 plants, the result is ${f(R.hours, 2)} hours per year, which equals the published value. A smart simulation reached an error of ${pc(e(10000).smart, 1)} with 10 000 samples, compared with ${pc(e(10000).plain)} for a plain one. Adding 1000 MW of solar power reduced the shortage to ${f(R.timeSun)} hours. Transmission lines are not included.`,
  terms: 'Monte Carlo methods, power system reliability, probability, solar energy.', body: `
<h2>I. Introduction</h2><p>Planners must decide how much reserve a grid needs. This project has three aims:</p>
<ul><li>calculate the risk of a shortage exactly;</li><li>compare two kinds of random simulation;</li><li>show what solar power adds to the security of supply.</li></ul>
<h2>II. System</h2>${fig(chain([['Power plants', 'size, failure rate'], ['Outages', 'exact probabilities'], ['Load', '8736 hours'], ['Risk', 'hours, energy'], ['Changes', 'solar, new plants']]), 'Calculation steps.', true)}
<p>All plant and load data come from the IEEE Reliability Test System [1].</p>
<h2>III. Method</h2><h3>A. Exact calculation</h3><p>Plants are added one by one. For a plant of <i>c</i> megawatts that fails with probability <i>q</i>, the probability of <i>x</i> missing megawatts becomes</p>${eq(`${sup(i('P'), o('′'))}<mo>(</mo>${i('x')}<mo>)</mo>${o('=')}<mo>(</mo>${n(1)}${o('−')}${i('q')}<mo>)</mo>${i('P')}<mo>(</mo>${i('x')}<mo>)</mo>${o('+')}${i('q')}${i('P')}<mo>(</mo>${i('x')}${o('−')}${i('c')}<mo>)</mo>`)}
<h3>B. Simulation</h3><p>Shortages are rare, so a plain simulation mostly sees nothing. The smart one makes failures more common and gives each sample a weight that corrects this. The cross-entropy method [2] finds good failure rates by itself.</p>
<h2>IV. Results</h2>${table('Comparison with Published Values', ['Quantity', 'Published', 'This project'], [['Hours with shortage per year', '9.39', f(R.hours, 2)], ['Days with shortage per year', '1.37', f(R.days, 2)]])}
${table('Typical Error of the Simulations', ['Samples', 'Plain', 'Smart'], R.err.map((x) => [sp(x.n), pc(x.plain, 1), pc(x.smart, 1)]))}
<ul><li>The exact calculation takes less than ${Math.ceil(R.ms)} ms, so the tool can answer immediately.</li><li>A load that is 5% higher raises the risk from ${f(R.hours)} to ${f(k(1.05).time)} hours.</li></ul>
${fig(g, 'Shortage by time of day. Solar power cannot help in the evening.')}
${table('Extra Load That Solar Power Can Carry', ['Solar power (MW)', 'Extra load (MW)', 'Part'], R.solar.filter((x) => x.mw !== 1500).map((x) => [x.mw, f(x.carried, 0), pc(x.part)]))}
<p>The first 100 MW of solar power are worth ${pc(R.solar[0].part)} of their size. At 2000 MW it is only ${pc(R.solar.at(-1).part)}, because the evening peak remains.</p>
<h2>V. Interactive Tool</h2>${tool('Tool with 500 MW of solar power, redrawn in black and white.')}
<h2>VI. Limitations</h2><ul><li>Lines and planned maintenance are not included.</li><li>Plants fail independently of each other.</li><li>The sun is a simple model for 32.6° north. It is combined with the load of the test system, which is not a Pakistani load.</li></ul>
<h2>VII. Conclusion</h2><p>The exact method matches the published values and is fast enough for an interactive tool. The next step is to add batteries, which could move solar energy to the evening.</p>`,
  refs: ['Probability Methods Subcommittee, "IEEE reliability test system," <i>IEEE Trans. Power App. Syst.</i>, vol. PAS-98, no. 6, pp. 2047–2054, Nov. 1979.', 'P.-T. de Boer, D. P. Kroese, S. Mannor, and R. Y. Rubinstein, "A tutorial on the cross-entropy method," <i>Ann. Oper. Res.</i>, vol. 134, no. 1, pp. 19–67, Feb. 2005.'] });
