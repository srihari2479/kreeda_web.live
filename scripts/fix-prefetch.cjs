/**
 * Next 16 static export writes prefetch payloads as `__next.page/__PAGE__.txt`
 * but the browser asks for `__next.page.__PAGE__.txt`. Copy them to the flat name.
 */
const fs = require("fs");
const path = require("path");

function flatten(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) copyNested(full, dir, entry.name);
    else flatten(full);
  }
}

function copyNested(from, target, prefix) {
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const full = path.join(from, entry.name);
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) copyNested(full, target, name);
    else fs.copyFileSync(full, path.join(target, name));
  }
}

flatten(path.join(__dirname, "..", "out"));
