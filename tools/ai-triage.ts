import fs from "fs";
import path from "path";
import OpenAI from "openai";

async function main() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is required for AI triage");
  }

  const reportPath = path.resolve("playwright-report", "json", "results.json");
  if (!fs.existsSync(reportPath)) {
    console.log("No Playwright report found at", reportPath);
    process.exit(0);
  }

  const report = JSON.parse(fs.readFileSync(reportPath, "utf-8"));
  const failure = report.suites
    .flatMap((s: any) => s.tests)
    .find((t: any) => t.status === "failed");

  if (!failure) {
    console.log("No failed tests found.");
    return;
  }

  const prompt = `You are an expert Playwright automation engineer.

The failing test is: ${failure.title}

Error message:
${failure.error.message}

Stack trace:
${failure.error.stack}

Provide a concise root cause analysis and a concrete suggestion to fix the test.
`;

  const client = new OpenAI({ apiKey });
  const response = await client.responses.create({
    model: "gpt-4.1-mini",
    input: prompt,
  });

  console.log("--- AI Failure Triage ---\n");
  console.log(response.output[0].content[0].text);
}

main().catch((err) => {
  console.error("AI triage failed:", err);
  process.exit(1);
});
