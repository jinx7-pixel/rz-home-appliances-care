import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, readFile, readdir, stat } from "node:fs/promises";

const root = new URL("../../", import.meta.url);
for (const path of [
  "artifacts/rz-home-appliances-care/dist/public/index.html",
  "artifacts/mockup-sandbox/dist/index.html",
  "artifacts/api-server/dist/index.mjs",
  "artifacts/api-server/dist/pino-worker.mjs",
  "artifacts/api-server/dist/thread-stream-worker.mjs",
  "artifacts/api-server/dist/pino-pretty.mjs",
]) {
  assert.ok(
    (await stat(new URL(path, root))).size > 0,
    `Missing/empty build output: ${path}`,
  );
}
const assets = await readdir(
  new URL("artifacts/rz-home-appliances-care/dist/public/assets/", root),
);
assert.ok(
  assets.some((name) => name.endsWith(".js")) &&
    assets.some((name) => name.endsWith(".css")),
);
// A returning visitor only gets a changed ARC file when its link changes with it.
const site = new URL("artifacts/rz-home-appliances-care/dist/public/", root);
const page = await readFile(new URL("index.html", site), "utf8");
for (const file of ["arc/arc.js", "arc/arc.css"]) {
  const print = createHash("sha256")
    .update(await readFile(new URL(file, site)))
    .digest("hex")
    .slice(0, 10);
  assert.ok(page.includes(`${file}?v=${print}"`), `Link without its fingerprint: ${file}`);
}
await access(
  new URL("artifacts/api-server/node_modules/nodemailer/package.json", root),
);
console.log(
  "Frontend, mockup, API, logging workers and external Nodemailer dependency verified.",
);
