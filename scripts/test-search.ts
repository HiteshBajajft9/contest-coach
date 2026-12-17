// Checks the search alone, without the LLM.
// Run: npx tsx scripts/test-search.ts
import { searchChunks } from "../src/lib/search-chunks";

// A question, and the article that should come up for it
const TESTS = [
  { q: "How does path compression work?", expect: "disjoint_set_union" },
  { q: "Check if two people are in the same group", expect: "disjoint_set_union" },
  { q: "Sum of a range when values keep changing", expect: "segment_tree" },
  { q: "Add a value to every element in a range", expect: "segment_tree" },
  { q: "Shortest path when no edge is negative", expect: "dijkstra" },
  { q: "Detect a negative cycle", expect: "bellman_ford" },
  { q: "Connect all cities with minimum total cost", expect: "mst_kruskal" },
  { q: "Order tasks so that dependencies come first", expect: "topological-sort" },
  { q: "Find all primes up to n", expect: "sieve-of-eratosthenes" },
  { q: "Compute a^n mod m quickly", expect: "binary-exp" },
  { q: "Minimum of a range when the array never changes", expect: "sparse-table" },
];

// Nothing in our articles answers these, so their scores should be low
const UNRELATED = [
  "How do I cook biryani?",
  "Centre a div in CSS",
  "Who won the cricket match?",
];

async function main() {
  let inTop5 = 0;
  let inFirst = 0;

  for (const { q, expect } of TESTS) {
    const results = await searchChunks(q, 5);

    // 1 = the right article came first, 0 = it is not in the top 5
    const position = results.findIndex((r) => r.url.includes(expect)) + 1;
    if (position > 0) inTop5++;
    if (position === 1) inFirst++;

    console.log(`\n${position ? `#${position}` : "MISSING"}  ${q}`);
    for (const r of results) {
      console.log(`  ${r.similarity.toFixed(2)}  ${r.title} > ${r.heading}`);
    }
  }

  console.log("\nUnrelated questions:");
  for (const q of UNRELATED) {
    const [best] = await searchChunks(q, 1);
    console.log(`  ${best.similarity.toFixed(2)}  ${q}  (${best.title})`);
  }

  console.log(`\nRight article in top 5: ${inTop5} of ${TESTS.length}`);
  console.log(`Right article first:    ${inFirst} of ${TESTS.length}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
