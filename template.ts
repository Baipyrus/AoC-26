import { fetchInput } from "$lib/requests.js";
const t0 = performance.now();

const input = await fetchInput(1);
console.debug(input);

const t1 = performance.now();
console.info(`Runtime: ${t1 - t0}ms`);
