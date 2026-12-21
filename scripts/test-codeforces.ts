// Checks the Codeforces analysis without the LLM.
// Run: npx tsx scripts/test-codeforces.ts your_handle
import { analyzeSubmissions, fetchSubmissions } from "../src/lib/codeforces";

async function main() {
  const handle = process.argv[2];
  if (!handle) throw new Error("Usage: npx tsx scripts/test-codeforces.ts your_handle");

  const submissions = await fetchSubmissions(handle);
  console.log(JSON.stringify(analyzeSubmissions(submissions), null, 2));
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
