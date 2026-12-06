import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_TEXT =
  "The crafting menu is done, but a QA tester sorted the inventory alphabetically by regret, and now the game crashes whenever anyone picks up a spoon.";

// Resolved from import.meta.url so the script works when the grader runs
// `node /bot/main.ts` from a different cwd with the repo read-only.
const scriptDir = dirname(fileURLToPath(import.meta.url));

function isInsideRepo(candidate: string): boolean {
  const target = resolve(candidate);
  return target === scriptDir || target.startsWith(scriptDir + sep);
}

function isDirectory(target: string): boolean {
  try {
    return existsSync(target) && statSync(target).isDirectory();
  } catch {
    return false;
  }
}

function resolveOutputPath(): string {
  // MAKEFUN_OUTPUT_DIR is a directory: join entry.txt inside it.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir) {
    const candidate = join(resolve(outputDir), "entry.txt");
    if (!isInsideRepo(candidate)) return candidate;
  }

  // OUTPUT_PATH is a file path, used as given.
  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath) {
    const candidate = resolve(outputPath);
    if (!isInsideRepo(candidate)) return candidate;
  }

  // argv[2]: a directory gets entry.txt joined; a file is used directly.
  // Relative paths resolve against process.cwd(), never the script dir.
  const arg = process.argv[2];
  if (arg) {
    const target = resolve(arg);
    const candidate = isDirectory(target) ? join(target, "entry.txt") : target;
    if (!isInsideRepo(candidate)) return candidate;
  }

  return "/output/entry.txt";
}

const outputPath = resolveOutputPath();
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY_TEXT, "utf8");
