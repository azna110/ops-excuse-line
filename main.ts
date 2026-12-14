import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — the elevator stopped at all 14 floors to talk about its divorce, and apparently I'm its emergency contact.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
