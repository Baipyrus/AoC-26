import { fetchInput } from "$lib/requests.js";
const t0 = performance.now();

const input = await fetchInput(4);
// Remove all newlines to get the actual barcode
const barcode = input.replaceAll("\n", "");

// Check if a pattern length L can produce the barcode when repeated.
// Key insight: For a pattern of length L to work, all non-"?" characters
// at positions i, i+L, i+2L, ... must be the same color.
// If any position conflicts (e.g., "r" at pos 0 and "g" at pos L),
// this pattern length is invalid. We thus don't need to check actual pattern
// and combinations, but just the length and if something could fit here.
function isValidPatternLength(length: number) {
  const pattern = new Array(length).fill("?");

  for (let i = 0; i < barcode.length; i++) {
    const char = barcode[i];
    const patternPos = i % length;

    // Barcode has no color on this position
    if (char === "?") continue;
    // Save current barcode color to our future pattern
    else if (pattern[patternPos] === "?") pattern[patternPos] = char;
    // If currently saved pattern position contains a different color than the barcode,
    // this current pattern length *cannot* work (it doesn't repeat properly)
    else if (pattern[patternPos] !== char) return false;
  }

  // NOTE: Use this to generate a working barcode for this input:
  //
  // // No conflicts found in this pattern length!
  // // Convert all left over ?s to any color:
  // let result = "";
  // for (let i = 0; i < patternLen; i++) {
  //   if (pattern[i] === "?") {
  //     result += "r";
  //     continue;
  //   }
  //   result += pattern[i];
  // }

  return true;
}

// Try all pattern lengths starting from 1 (shortest wins)
for (let length = 1; length <= barcode.length; length++) {
  const isValid = isValidPatternLength(length);
  if (isValid) {
    const t1 = performance.now();
    console.info(`Summed ${length} total instructions in ${t1 - t0}ms`);
    process.exit(0);
  }
}

// Should never reach here
throw new Error("No valid pattern found!");
