import { fetchInput } from "$lib/requests.js";
const t0 = performance.now();

const input = await fetchInput(1);
const lines = input.split("\n");

// Count unique ID occurances
const dict = lines.reduce(
  (acc, cur) => (acc[cur] ? (acc[cur]++, acc) : ((acc[cur] = 1), acc)),
  {} as Record<string, number>,
);

// Sort IDs from least to most common
const common = Object.entries(dict)
  .sort((a, b) => a[1] - b[1])
  .slice(0, 3)
  .map((id) => Number(id[0]));

// Multiply all IDs to get product analysis
const product = common.reduce((acc, cur) => acc * cur, 1);

const t1 = performance.now();
console.info(`Product of least common IDs is ${product} in ${t1 - t0}ms`);
