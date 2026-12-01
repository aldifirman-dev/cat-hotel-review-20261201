// make.fun: Cat Hotel Review: One Line, No Mercy (program/v1) entry.
import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const entry = "I rate food 4/5, bed 2/5 (your pillow vibrates), staff 3/5, service 0/5; the complimentary white noise has a human attached.";

if (entry.length < 1 || entry.length > 159 || entry.trim().length === 0) {
  throw new Error("Entry must contain 1 to 159 non-whitespace characters.");
}

const outputDirectory = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
const outputPath = join(outputDirectory, "entry.txt");

await mkdir(outputDirectory, { recursive: true });
await writeFile(outputPath, entry, { encoding: "utf8" });
