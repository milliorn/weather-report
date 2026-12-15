import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import manifest from "../app/manifest.ts";

test("favicon manifest sizes match the embedded ICO frames", () => {
  const icon = manifest().icons.find(({ src }) => src === "./favicon.ico");
  assert.ok(icon);
  const ico = readFileSync(new URL("../public/favicon.ico", import.meta.url));
  const sizes = Array.from({ length: ico.readUInt16LE(4) }, (_, index) => {
    const offset = 6 + index * 16;
    return `${ico[offset] || 256}x${ico[offset + 1] || 256}`;
  });
  assert.deepEqual(icon.sizes.split(/\s+/).sort(), sizes.sort());
});

test("the regular favicon and Apple touch icon allow general use", () => {
  for (const src of ["./favicon.ico", "./apple-touch-icon.png"]) {
    const icon = manifest().icons.find((entry) => entry.src === src);
    assert.ok(icon, src);
    assert.equal(icon.purpose ?? "any", "any", src);
  }
});
