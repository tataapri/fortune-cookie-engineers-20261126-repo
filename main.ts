import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "You will spend a week finding the bug you fix in five minutes, then call the week 'research'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
