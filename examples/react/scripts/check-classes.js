// Checks that the Tailwind classes are written in their canonical form, like the
// Tailwind extension of the editor does. With `--fix`, it rewrites them.

import { globSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// It is not a stable API, so an update of Tailwind can change it.
import { __unstable__loadDesignSystem } from "@tailwindcss/node";

const root = join(import.meta.dirname, "..");
const styles = join(root, "styles");
const fix = process.argv.includes("--fix");

const system = await __unstable__loadDesignSystem(
  readFileSync(join(styles, "tailwind.css"), "utf8"),
  { base: styles },
);

function isClass(word) {
  return system.candidatesToCss([word])[0] !== null;
}

/** The text with its classes in canonical form. Any other word stays the same. */
function canonicalize(text) {
  const words = text.split(" ");
  const classes = words.filter(isClass);
  const canonical = system.canonicalizeCandidates(classes, {
    collapse: true,
    rem: 16,
  });
  const removed = classes.filter((item) => !canonical.includes(item));
  if (removed.length === 0) {
    return text;
  }
  const added = canonical.filter((item) => !classes.includes(item));
  // The new classes take the place of the first one that is removed.
  const index = words.indexOf(removed[0]);
  const result = words.filter((word) => !removed.includes(word));
  result.splice(index, 0, ...added);
  return result.join(" ");
}

let count = 0;

for (const file of globSync("src/**/*.{ts,tsx}", { cwd: root })) {
  const path = join(root, file);
  const code = readFileSync(path, "utf8");
  const lines = code.split("\n").map((line, index) => {
    return line.replace(/"([^"]*)"/g, (match, text) => {
      const result = canonicalize(text);
      if (result === text) {
        return match;
      }
      count += 1;
      if (!fix) {
        console.error(`${file}:${index + 1}\n  - ${text}\n  + ${result}\n`);
      }
      return `"${result}"`;
    });
  });
  if (fix) {
    const fixed = lines.join("\n");
    if (fixed !== code) {
      writeFileSync(path, fixed);
    }
  }
}

if (fix) {
  console.log(`Fixed the classes of ${count} strings.`);
} else if (count > 0) {
  console.error(
    `${count} strings have classes that are not canonical. Run \`pnpm lint:fix\`.`,
  );
  process.exitCode = 1;
} else {
  console.log("All the Tailwind classes are canonical.");
}
