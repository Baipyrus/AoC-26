# Advent of Code 2026

## About

This repository stores my solutions to the daily challenges of
[Advent of Code Calendar 2026](https://adventofcode.com/2026/).

## Execution

Any of the scripts can be executed directly using [NodeJS](https://nodejs.org/en/download/).

**Example:**

```bash
cd challenges/day01/
npx tsx part1.ts
```

## File explanation

A single challenge consists of 2 files:

- `Part1.ts`: My solution to part 1 of the challenge.
- `Part2.ts`: My solution to part 2 of the challenge.

Each file pulls its own input directly from the AoC servers.
Other special files include:

- [`template.ts`](./template.js): A template file to use when initializing
  a new challenge.
- [`requests.ts`](./lib/requests.ts) Handle fetch request logic and basic cookie
  authentication or gets challenge text input outright.
- [`.env`](./.env.example): Used to authenticate with servers using cookies;
  Ignored by git (see [.gitignore](.gitignore)).
