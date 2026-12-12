import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { parseCSV, prepareServices } from "../js/data.js";

const inputPath = new URL("../data/practice-data.csv", import.meta.url);
const csv = await readFile(inputPath, "utf8");
const rawRows = parseCSV(csv);
const normal = prepareServices(rawRows);

assert.equal(rawRows.length, 24, "Normal case should read all 24 supplied records.");
assert.equal(normal.services.length, 24, "All supplied records should pass the documented constraints.");
assert.equal(normal.rejected.length, 0, "No supplied record should be rejected.");
console.log("PASS T01 Normal input: 24 records parsed; 24 valid; 0 rejected.");

const emptyRows = parseCSV("service_id,name,duration_min,price,available_slot\n");
const empty = prepareServices(emptyRows);
assert.equal(empty.services.length, 0, "Empty input should produce zero service cards.");
assert.equal(empty.rejected.length, 0, "Empty input should not be reported as a malformed service record.");
console.log("PASS T02 Empty input: 0 records parsed; 0 valid; empty-state condition confirmed.");

const invalidRows = parseCSV("service_id,name,duration_min,price,available_slot\nSERVICE-BAD,Sample X,-5,100,11:00\n");
const invalid = prepareServices(invalidRows);
assert.equal(invalid.services.length, 0, "A negative duration should not be accepted.");
assert.equal(invalid.rejected.length, 1, "The invalid service should be rejected.");
assert.ok(invalid.rejected[0].errors.includes("duration_min must be a positive number"));
console.log("PASS T03 Constraint violation: negative duration rejected with a clear validation reason.");

console.log("\nSummary: 3/3 validation cases passed.");
