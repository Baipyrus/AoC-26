import { fetchInput } from "$lib/requests.js";
const t0 = performance.now();

const input = await fetchInput(4);

// Function to compare a proposed string pattern with the given instructions
const containsInstructions = (pattern: string, inst: string) => {
  if (pattern.length < inst.length) return false;
  const p = pattern.split("").slice(0, inst.length);
  return p.every((c, idx) => inst[idx] === "?" || c === inst[idx]);
};

let counter = 0;
main: for (const line of input.trim().split("\n")) {
  const colors = Array.from(new Set(line.replaceAll("?", "").split(""))).join(
    "",
  );

  // No existing barcode, fill it with a single instruction
  if (colors.length <= 1) {
    // console.debug("Barcode lost. Generating simple replacement.", 1);
    counter++;
    continue main;
  }

  // Barcode read successfully, no filler needed
  if (!line.includes("?")) {
    // But first, we need to find the minimum repeatable instruction set and count it
    let inst = "";
    for (let i = 0; i < line.length; i++) {
      inst = line.substring(0, i + 1);

      // Get the minimum amount of repetitions of this pattern to complete the barcode
      const repetitions = Math.ceil(line.length / inst.length);
      const pattern = inst.repeat(repetitions);

      // Current substring `inst` fills the barcode pattern, count instructions
      if (containsInstructions(pattern, line)) break;
    }

    // Finally, we can exit this iteration with this set discovery
    // console.debug("Barcode already exists. Skipping.", inst.length);
    counter += inst.length;
    continue main;
  }

  // Minimum instruction combination can only ever be the same length as
  // colors available and as long as the barcode line itself.
  for (let length = colors.length; length <= line.length; length++) {
    // The maximum number of combinations of the available colors given the current length
    const combinations = colors.length ** length;

    for (let i = 0; i < combinations; i++) {
      // Represent the number in human readable string form of base `colors.length`
      const asString = i.toString(colors.length).padStart(length, "0");
      // Interpret decimal numbers as indices to reference a color to represent this combination
      const replaced = asString
        .split("")
        .map((digit) => colors[+digit])
        .join("");

      // Get the minimum amount of repetitions of this pattern to complete the barcode
      const repetitions = Math.ceil(line.length / replaced.length);
      const pattern = replaced.repeat(repetitions);

      if (containsInstructions(pattern, line)) {
        // console.debug("Valid pattern found:", replaced, replaced.length);
        counter += replaced.length;
        continue main;
      }
    }
  }

  // WARN: This code should never be reached!
  throw new Error("Could not find pattern to fit this barcode!");
}

const t1 = performance.now();
console.info(`Summed ${counter} total instructions in ${t1 - t0}ms`);
