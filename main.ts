// Call the Bitcoin number — entry program.
//
// Writes one Bitcoin price call to /output/entry.txt: a definite price
// for 00:00 UTC on 8 December 2026 plus one sentence of reasoning.
// The call is a fixed string: the number and its drivers (the 5 December
// low, $1.25B of ETF outflows, the expected 9 December Fed hike) are baked
// in, so the program is deterministic and needs no input or network.
// Node 22, zero dependencies, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin $43,480 at 00:00 UTC 8 December 2026 — Dip buyers defend the low printed on 5 December while $1.25 billion of spot ETF outflows over two days and the expected 9 December Fed rate hike cap any rebound, pinning price near where it stands.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
