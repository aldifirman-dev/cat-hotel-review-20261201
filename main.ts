// make.fun Cat Hotel Review: One Line, No Mercy — entry
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const entry =
  "I rate food 4/5, bed 2/5 (your pillow vibrates), staff 3/5, service 0/5; the complimentary white noise has a human attached.";

if (entry.length < 1 || entry.length > 159 || entry.trim().length === 0) {
  throw new Error("The entry must be 1 to 159 characters long and cannot be blank.");
}

const outputDirectory = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
await mkdir(outputDirectory, { recursive: true });
await writeFile(resolve(outputDirectory, "entry.txt"), entry, "utf8");
