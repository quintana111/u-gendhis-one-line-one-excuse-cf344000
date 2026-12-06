import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const ENTRY =
  "The crafting menu is done, but a QA tester sorted the inventory alphabetically by regret, and now the game crashes whenever anyone picks up a spoon.";

function resolveOutputPath(): string {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir) {
    return join(resolve(outputDir), "entry.txt");
  }

  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath) {
    return resolve(outputPath);
  }

  const arg = process.argv[2];
  if (arg) {
    const target = resolve(arg);
    if (existsSync(target) && statSync(target).isDirectory()) {
      return join(target, "entry.txt");
    }
    return target;
  }

  return "/output/entry.txt";
}

const outputPath = resolveOutputPath();
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
