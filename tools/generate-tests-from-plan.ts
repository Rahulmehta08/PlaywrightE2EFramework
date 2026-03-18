import fs from "fs";
import path from "path";

const planPath = path.resolve(__dirname, "..", "tests", "test-plan.csv");
const outputDir = path.resolve(__dirname, "..", "tests", "generated");

function parseCsv(csv: string) {
  const lines = csv.trim().split(/\r?\n/);
  const headers = lines[0].split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const values = line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map((v) => v.trim().replace(/^"|"$/g, ""));
    const entry: Record<string, string> = {};
    headers.forEach((header, idx) => {
      entry[header] = values[idx] ?? "";
    });
    return entry;
  });
}

function toFileName(id: string, title: string) {
  const safe = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${id.toLowerCase().replace(/[^a-z0-9]/g, "-")}-${safe}.spec.ts`;
}

function generateTest(entry: Record<string, string>, filePath: string) {
  const testName = `${entry.id} - ${entry.title}`;
  const area = entry.area || "General";
  const type = entry.type || "regression";
  const preconditions = entry.preconditions || "";
  const steps = entry.steps || "";
  const expected = entry.expected || "";

  const comment = `/**
 * TEST CASE: ${testName}
 * Area: ${area}
 * Type: ${type}
 * Preconditions: ${preconditions}
 * Steps:
 *   ${steps.split(";").map((s) => s.trim()).join("\n *   ")}
 * Expected:
 *   ${expected.split(";").map((s) => s.trim()).join("\n *   ")}
 */`;

  const fixturesPath = path.resolve(__dirname, "..", "fixtures", "fixtures");
  let relativeFixtures = path.relative(path.dirname(filePath), fixturesPath);
  if (!relativeFixtures.startsWith(".")) {
    relativeFixtures = `./${relativeFixtures}`;
  }
  relativeFixtures = relativeFixtures.replace(/\\/g, "/");

  const content = `${comment}

import test, { expect } from "${relativeFixtures}";

// TODO: Implement test steps described above.

test("${testName}", async ({ page, request, loggedInPage }) => {
  // Setup / Precondition

  // Steps

  // Assertions
});
`;
  return content;
}

function main() {
  if (!fs.existsSync(planPath)) {
    throw new Error(`Test plan not found: ${planPath}`);
  }

  const csv = fs.readFileSync(planPath, "utf-8");
  const entries = parseCsv(csv);

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  for (const entry of entries) {
    const filename = toFileName(entry.id, entry.title);
    const filePath = path.join(outputDir, filename);
    const content = generateTest(entry, filePath);
    fs.writeFileSync(filePath, content, "utf-8");
    console.log(`Generated: ${path.relative(process.cwd(), filePath)}`);
  }
}

main();
