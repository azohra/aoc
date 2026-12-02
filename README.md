# aoc

[Advent of Code](https://adventofcode.com) solutions in Deno, one folder per
day: `<year>/<day>/main.ts`.

## Run a day

Put your puzzle input in `<year>/<day>/input.txt` (gitignored), then:

```sh
mise run day 2024/1
```

`deno task run 2024/1` does the same without mise.

## Check

```sh
mise run check
```

Runs `deno fmt --check`, `deno lint` and `deno check`, as CI does.
