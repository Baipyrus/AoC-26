import { fetchInput } from "$lib/requests.js";
const t0 = performance.now();

const input = await fetchInput(2);

// Current robot position and waypoint pattern
let index = 0;
const pattern = "roygbv";
const length = pattern.length;

// Reorder all instructions by sorting them by importance.
// We try to take the biggest steps, so with the starting position 'r',
// we always want to go to the next 'r' because it is the furthest away.
// When we are out of all 'r's, the next furthest is 'v' because it is 5
// steps away instead of 6 steps like 'r' was. So it's the next most important!
const importance = "oygbvr";
const reordered = input
  .split("")
  .sort((a, b) => importance.indexOf(b) - importance.indexOf(a));

// Iterate through program instructions
for (const char of reordered) {
  // Position of robot and instruction within the total pattern length
  const next = pattern.indexOf(char);
  const wrapped = index % pattern.length;

  // If next > wrapped, then jump += next - wrapped.
  // Else if next < wrapped, then jump += pattern.length - (wrapped - next).
  // Else if next == wrapped, then jump += pattern.length.
  index += ((next - wrapped + length - 1) % length) + 1;
}

const t1 = performance.now();
console.info(`Robot traveled a distance of ${index} in ${t1 - t0}ms`);
