import { fetchInput } from "$lib/requests.js";
const t0 = performance.now();

const input = await fetchInput(3);

const lines = input.split("\n");
// WARN: Assuming width = height and width > 0
const width = lines[0]?.length ?? 0;

let squares = 0;
// We loop through every square position in the grid with this exact square size.
// Note that x and y can't reach all the way to size, otherwise the square would
// overlap the grid boundaries.
for (let size = 2; size <= width; size++)
  for (let y = 0; y < width - size + 1; y++)
    for (let x = 0; x < width - size + 1; x++) {
      const nx = x + size - 1;
      const ny = y + size - 1;

      // NOTE: Because of the structure of our loops,
      //       we ensure the lookup is never undefined.
      const topLeft = lines[y]![x] === "#";
      const topRight = lines[y]![nx] === "#";
      const bottomLeft = lines[ny]![x] === "#";
      const bottomRight = lines[ny]![nx] === "#";

      if (topLeft && topRight && bottomLeft && bottomRight) squares++;
    }

const t1 = performance.now();
console.info(`Counted ${squares} squares in ${t1 - t0}ms`);
