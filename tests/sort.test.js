import assert from "node:assert/strict";
import { sort } from "../src/sort.js";

function test(name, fn) {
  try {
    fn();
    console.log(`✓ ${name}`);
  } catch (err) {
    console.error(`✗ ${name}`);
    throw err;
  }
}

// STANDARD: neither bulky nor heavy
test("standard small and light", () => {
  assert.equal(sort(10, 10, 10, 1), "STANDARD");
});

// SPECIAL: bulky only by volume
test("special bulky by volume (exact threshold)", () => {
  // 100 * 100 * 100 = 1,000,000
  assert.equal(sort(100, 100, 100, 10), "SPECIAL");
});

// SPECIAL: bulky only by dimension threshold
test("special bulky by single dimension >= 150", () => {
  assert.equal(sort(150, 10, 10, 5), "SPECIAL");
  assert.equal(sort(10, 150, 10, 5), "SPECIAL");
  assert.equal(sort(10, 10, 150, 5), "SPECIAL");
});

// SPECIAL: heavy only
test("special heavy (mass >= 20)", () => {
  assert.equal(sort(10, 10, 10, 20), "SPECIAL");
});

// REJECTED: both bulky and heavy
test("rejected when bulky and heavy", () => {
  assert.equal(sort(150, 150, 1, 25), "REJECTED");
});

// Boundary checks around thresholds
test("boundary: just below thresholds remains standard if not crossing others", () => {
  assert.equal(sort(149.9, 149.9, 149.9, 19.99), "STANDARD");
});

test("boundary: volume just below 1,000,000", () => {
  assert.equal(sort(100, 100, 99.9999, 1), "STANDARD");
});

test("boundary: mass just below 20", () => {
  assert.equal(sort(10, 10, 10, 19.9999), "STANDARD");
});

// Mixed cases
test("bulky by volume but light", () => {
  assert.equal(sort(200, 50, 100, 5), "SPECIAL");
});

test("heavy but compact", () => {
  assert.equal(sort(10, 10, 10, 50), "SPECIAL");
});

console.log("All tests passed.");


