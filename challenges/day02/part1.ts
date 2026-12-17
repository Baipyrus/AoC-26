import { fetchInput } from "$lib/requests.js";
const t0 = performance.now();

const input = await fetchInput(2);

// Current robot position and waypoint pattern
let index = 0;
const pattern = "roygbv";
const length = pattern.length;

// Iterate through program instructions
for (const char of input) {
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
