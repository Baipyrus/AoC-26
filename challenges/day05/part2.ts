import { fetchInput } from "$lib/requests.js";
const t0 = performance.now();

const input = await fetchInput(5);

// Split input by whitespace to get individual button instructions
const buttons = input.trim().split(" ");
// Screen can only display at most 4 digits
const MAX_DIGITS = 4;

const append = (a: string, b: string) => parseInt(a + b).toString();
const multiply = (a: string, b: string) => (+a * +b).toString();
const divide = (a: string, b: string) => Math.floor(+a / +b).toString();

const replace = (a: string, b: string, c: string) => a.replaceAll(b, c);
const octal = (v: string) => parseInt(v).toString(8);
const backspace = (v: string) => v.substring(0, v.length - 1) || "0";

const execute = (inst: string, val: string) => {
  const type = inst.replaceAll(/\d/g, "");
  const operands = inst.match(/\d/g);

  // NOTE: Clearly, spreading the operands to the different function parameters
  //       causes a whole lot of issues for the TS checker. We ignore them for now
  //       since this was simply ported from a JavaScript environment and *does* work.
  switch (type) {
    case "[]":
      // @ts-expect-error 2556 2488
      return append(val, ...operands);
    case "[*]":
      // @ts-expect-error 2556
      return multiply(val, ...operands);
    case "[/]":
      // @ts-expect-error 2556
      return divide(val, ...operands);
    case "[->]":
      // @ts-expect-error 2556
      return replace(val, ...operands);
    case "[oct]":
      return octal(val);
    case "[bksp]":
      return backspace(val);
    default:
      throw new Error("Unknown error during execution of instructions!");
  }
};

// BFS to find all reachable numbers with any number of button presses
// Use a Set to track visited states and avoid infinite loops
// Queue stores numbers to process, starting from 0
const reachable = new Set<string>();
const queue = ["0"];
reachable.add("0");

while (queue.length > 0) {
  const current = queue.shift()!;

  for (const button of buttons) {
    // Execute button and get new value
    const result = execute(button, current);

    // Skip if exceeds 4 digits limit
    if (result.length > MAX_DIGITS) continue;

    // Skip if already visited (avoids redundant processing)
    if (reachable.has(result)) continue;

    reachable.add(result);
    queue.push(result);
  }
}

// Sum all unique reachable numbers
let sum = Array.from(reachable).reduce((acc, cur) => acc + parseInt(cur), 0);

const t1 = performance.now();
console.info(`Sum of reachable numbers is ${sum} in ${t1 - t0}ms`);
