import { fetchInput } from "$lib/requests.js";
const t0 = performance.now();

const input = await fetchInput(3);

const lines = input.trim().split("\n");
// WARN: Assuming width = height and width > 0
const width = lines[0]?.length ?? 0;

let squares = 0,
  found = new Set();
// State variables, finds a tree, saves its position, finds the next and tries to
// scan if the "vector between" them can be used to form a square.
let scanning = false,
  px = 0,
  py = 0,
  x = 0,
  y = 0;
do {
  do {
    // This loops through only valid points in the grid. It cannot be undefined.
    if (lines[y]![x] !== "#") continue;

    // Example: Found "top left" corner
    if (!scanning) {
      scanning = true;
      px = x;
      py = y;
      continue;
    }

    // Example: Found "top right" corner
    // Get "vector" difference between the two trees. Rotate it by 90°
    const rx = -y + py;
    const ry = x - px;

    // Calculate position of "bottom right" corner
    // NOTE: Because we check for bounds first, the lookup never fails
    const ax = x + rx;
    const ay = y + ry;
    const aBounds = ax >= 0 && ax < width && ay >= 0 && ay < width;
    const aTree = aBounds && lines[ay]![ax] === "#";

    // Calculate position of "bottom left" corner
    // NOTE: Because we check for bounds first, the lookup never fails
    const bx = px + rx;
    const by = py + ry;
    const bBounds = bx >= 0 && bx < width && by >= 0 && by < width;
    const bTree = bBounds && lines[by]![bx] === "#";

    // Found square! Save vertices in *unique* found shapes list
    const shape = [
      [px, py],
      [x, y],
      [ax, ay],
      [bx, by],
    ]
      .map(([x, y]) => `${x},${y}`)
      .sort()
      .join("|");
    if (aTree && bTree && !found.has(shape)) {
      found.add(shape);
      squares++;
    }
  } while (++x < width);

  // Scanned entire grid, possible squares should be counted, reset state
  if (scanning && y === width - 1) {
    scanning = false;
    // NOTE: Y will get incremented once more, so compensate for it to stay in the same row.
    //       However, X will not, so we simply move it past the already scanned element.
    x = px + 1;
    y = py - 1;
  } else x = 0;
  // NOTE: x=0 is the default reset condition for the x,y loop combo.
} while (++y < width);

const t1 = performance.now();
console.info(`Counted ${squares} squares in ${t1 - t0}ms`);
