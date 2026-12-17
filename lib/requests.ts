import "dotenv/config";

const YEAR = "2026";
// NOTE: Starting 2025, all calendars only contained 12 days
//       to lower the load on servers and developers.
const MAX_DAYS = 12;

export async function cookieFetch(url: string, init: RequestInit = {}) {
  const request = new Request(url, {
    method: "GET",
    headers: {
      "Content-Type": "text/plain",
    },
  });

  const headers = new Headers(init.headers);
  headers.set("Cookie", `session=${process.env["session"] ?? ""}`);
  init.headers = headers;

  return await fetch(request, init);
}

export async function fetchInput(day: number) {
  if (day < 1 || day > MAX_DAYS) throw new Error("Invalid AoC challenge day!");

  const response = await cookieFetch(
    `https://adventofcode.com/${YEAR}/day/${day}/input`,
  );
  const input = await response.text();

  return input.trim();
}
