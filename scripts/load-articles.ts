// Reads cp-algorithms articles, cuts them into chunks and saves them.
// Run: npx tsx scripts/load-articles.ts
// Articles that are already saved are skipped.
// To load everything again: npx tsx scripts/load-articles.ts --force
import { readFileSync } from "node:fs";
import { eq } from "drizzle-orm";
import { chunkByHeading, toEmbeddingText } from "../src/lib/chunk-by-heading";
import { db } from "../src/lib/db-config";
import { chunks } from "../src/lib/db-schema";
import { generateEmbeddings } from "../src/lib/embeddings";

const ARTICLES = [
  "data_structures/disjoint_set_union",
  "data_structures/segment_tree",
  "graph/dijkstra",
  "data_structures/fenwick",
  "data_structures/sparse-table",
  "data_structures/sqrt_decomposition",
  "graph/breadth-first-search",
  "graph/depth-first-search",
  "graph/bellman_ford",
  "graph/all-pair-shortest-path-floyd-warshall",
  "graph/mst_kruskal",
  "graph/topological-sort",
  "graph/lca_binary_lifting",
  "graph/bridge-searching",
  "string/prefix-function",
  "string/z-function",
  "string/string-hashing",
  "algebra/binary-exp",
  "algebra/sieve-of-eratosthenes",
  "num_methods/binary_search",
];

const FORCE = process.argv.includes("--force");
const WAIT_SECONDS = 60; // Gemini's free limit resets every minute
const MAX_TRIES = 5;

async function isLoaded(url: string) {
  const rows = await db
    .select({ id: chunks.id })
    .from(chunks)
    .where(eq(chunks.url, url))
    .limit(1);
  return rows.length > 0;
}

async function loadArticle(path: string) {
  const markdown = readFileSync(`cp-algorithms/src/${path}.md`, "utf8");
  const url = `https://cp-algorithms.com/${path}.html`;

  // Already saved? Then don't spend quota on it again.
  if (!FORCE && (await isLoaded(url))) {
    console.log(`${path}: already loaded, skipped`);
    return;
  }

  // 1. Cut into chunks. Skip the "Problems" lists, they are mostly links.
  const pieces = chunkByHeading(markdown).filter(
    (c) => !/problems/i.test(c.heading)
  );

  // 2. One embedding per chunk, in the same order
  const embeddings = await generateEmbeddings(pieces.map(toEmbeddingText));

  // 3. Put each chunk together with its embedding
  const rows = pieces.map((c, i) => ({ ...c, url, embedding: embeddings[i] }));

  // 4. Delete the old chunks and insert the new ones in one go.
  //    If the insert fails, the delete is cancelled too.
  await db.batch([
    db.delete(chunks).where(eq(chunks.url, url)),
    db.insert(chunks).values(rows),
  ]);

  console.log(`${path}: ${rows.length} chunks`);
}

// Tries an article. If we hit the per-minute limit, wait and try again.
async function loadWithRetry(path: string) {
  for (let attempt = 1; ; attempt++) {
    try {
      await loadArticle(path);
      return;
    } catch (error) {
      const hitLimit = String(error).includes("quota");
      if (!hitLimit || attempt === MAX_TRIES) throw error;

      console.log(`${path}: limit reached, waiting ${WAIT_SECONDS}s...`);
      await new Promise((done) => setTimeout(done, WAIT_SECONDS * 1000));
    }
  }
}

async function main() {
  for (const path of ARTICLES) {
    await loadWithRetry(path);
  }
  console.log("Done");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
