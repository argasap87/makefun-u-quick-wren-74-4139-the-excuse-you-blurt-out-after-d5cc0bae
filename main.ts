import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY = "Wait, why did `prisma migrate reset --force` inherit the `--prod` DATABASE_URL from my local `.env` instead of localhost?!";
const MAX_LENGTH = 140;

if (ENTRY.length > MAX_LENGTH) {
  throw new Error(`Entry is ${ENTRY.length} chars, exceeds the ${MAX_LENGTH}-char limit.`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY);
