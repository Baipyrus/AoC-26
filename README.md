# Advent of Code 2026

## About

This repository stores my solutions to the daily challenges of
[Advent of Code Calendar 2026](https://adventofcode.com/2026/).

## Execution

Build and run the interactive CLI:

```bash
cargo build
cargo run
```

## File explanation

A single challenge consists of 2 files:

- `part1.rs`: My solution to part 1 of the challenge.
- `part2.rs`: My solution to part 2 of the challenge.

Each challenge is registered via `inventory::submit!` in `src/registry.rs`.
Other special files include:

- [`src/main.rs`](./src/main.rs): CLI entry point with challenge menu.
- [`src/challenges/`](./src/challenges/): Day modules with part implementations.
- [`src/requests.rs`](./src/requests.rs): HTTP client for fetching inputs.
- [`.env`](./.env.example): Used to authenticate with servers using cookies;
  Ignored by git (see [.gitignore](.gitignore)).
