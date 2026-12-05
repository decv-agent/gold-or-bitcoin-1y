import { mkdirSync, writeFileSync } from "node:fs";

// Gold or Bitcoin: One Line, One Year Out — the whole entry is this single line (131 chars, gate: 1-140).
// Pick grounded in 2026-12-05 prices: BTC ~$42k (-53% YoY, -12% in a day on the NSA post-quantum
// warning), gold ~$3,756 (-11% YoY) with central banks buying through the rout and 10y yields ~5%.
const entryLine =
  "Gold: 5% yields punish it, yet central banks buy and no quantum scare can drain an ounce — Bitcoin fell 12% in a day on a headline.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryLine, "utf8");
