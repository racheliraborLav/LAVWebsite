// Runs after `next build` (see "postbuild" in package.json).
//
// The static export writes each page's prefetch data as a nested path, for example
//   out/blog/__next.blog/__PAGE__.txt
// but the browser asks for a flat file name:
//   out/blog/__next.blog.__PAGE__.txt
// A static host such as GitHub Pages answers those requests with 404, so links lose their prefetch.
// This copies every nested file to the flat name the browser asks for. It changes nothing else.

import { copyFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
let copied = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      if (name.startsWith("__next.")) flatten(dir, path);
      else walk(path);
    }
  }
}

// Copy files inside a "__next.<segment>" folder (possibly nested) to "__next.<segment>.<...>.<file>" beside it.
function flatten(parent, folder) {
  for (const name of readdirSync(folder)) {
    const path = join(folder, name);
    if (statSync(path).isDirectory()) {
      flatten(parent, path);
    } else {
      const flat = join(parent, relative(parent, path).split(sep).join("."));
      if (!existsSync(flat)) {
        copyFileSync(path, flat);
        copied++;
      }
    }
  }
}

if (existsSync(OUT)) {
  walk(OUT);
  console.log(`flatten-prefetch: copied ${copied} prefetch file(s)`);
}
