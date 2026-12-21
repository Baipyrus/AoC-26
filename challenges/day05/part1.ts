import { fetchInput } from "$lib/requests.js";
const t0 = performance.now();

const input = await fetchInput(5);

const buttons = input.trim().split(" ");
const values = new Set<string>();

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

// Brute force all 1-3 button combinations to get all possible values:
for (let length = 1; length < 4; length++) {
  const combinations = buttons.length ** length;

  for (let i = 0; i < combinations; i++) {
    const indices = i.toString(buttons.length).padStart(length, "0");

    let display = "0";
    for (let j = 0; j < indices.length; j++)
      display = execute(buttons[+(indices[j] ?? 0)] ?? "", display);

    values.add(display);
  }
}

// Sum all computed possible values together:
let sum = Array.from(values).reduce((acc, cur) => acc + parseInt(cur), 0);

const t1 = performance.now();
console.info(`Sum of reachable numbers is ${sum} in ${t1 - t0}ms`);
