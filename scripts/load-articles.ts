// Reads every cp-algorithms article, cuts it into chunks and saves them.
// Run: npx tsx scripts/load-articles.ts
// Articles that are already saved are skipped.
// To load everything again: npx tsx scripts/load-articles.ts --force
import { readdirSync, readFileSync, statSync } from "node:fs";
import { eq } from "drizzle-orm";
import { chunkByHeading, toEmbeddingText } from "../src/lib/chunk-by-heading";
import { db } from "../src/lib/db-config";
import { chunks } from "../src/lib/db-schema";
import { generateEmbeddings } from "../src/lib/embeddings";

const SOURCE = "cp-algorithms/src";
const FORCE = process.argv.includes("--force");
const WAIT_SECONDS = 60; // Gemini's free limit resets every minute
const MAX_TRIES = 5;

// Every article: the .md files inside the topic folders, like "graph/dijkstra".
// Files directly in src/ (index.md, contrib.md, tags.md...) are site pages, not articles.
function findArticles(): string[] {
  const paths: string[] = [];
  for (const folder of readdirSync(SOURCE).sort()) {
    if (!statSync(`${SOURCE}/${folder}`).isDirectory()) continue;
    for (const file of readdirSync(`${SOURCE}/${folder}`).sort()) {
      if (file.endsWith(".md")) paths.push(`${folder}/${file.replace(/\.md$/, "")}`);
    }
  }
  return paths;
}

async function isLoaded(url: string) {
  const rows = await db
    .select({ id: chunks.id })
    .from(chunks)
    .where(eq(chunks.url, url))
    .limit(1);
  return rows.length > 0;
}

// Returns what happened, so main() can count it
async function loadArticle(path: string): Promise<"loaded" | "skipped" | "empty"> {
  const markdown = readFileSync(`${SOURCE}/${path}.md`, "utf8");
  const url = `https://cp-algorithms.com/${path}.html`;

  // Already saved? Then don't spend quota on it again.
  if (!FORCE && (await isLoaded(url))) return "skipped";

  // 1. Cut into chunks. Skip the "Problems" lists, they are mostly links.
  const pieces = chunkByHeading(markdown).filter((c) => !/problems/i.test(c.heading));
  if (pieces.length === 0) return "empty";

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

  console.log(`  ${path}: ${rows.length} chunks`);
  return "loaded";
}

// Tries an article. If we hit the per-minute limit, wait and try again.
async function loadWithRetry(path: string) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await loadArticle(path);
    } catch (error) {
      if (String(error).includes("per day")) throw new Error("Daily Gemini limit reached. Run this again tomorrow; it will continue where it stopped.");
      const hitLimit = String(error).includes("quota");
      if (!hitLimit || attempt === MAX_TRIES) throw error;

      console.log(`  ${path}: limit reached, waiting ${WAIT_SECONDS}s...`);
      await new Promise((done) => setTimeout(done, WAIT_SECONDS * 1000));
    }
  }
}

async function main() {
  const articles = findArticles();
  console.log(`Found ${articles.length} articles`);

  const count = { loaded: 0, skipped: 0, empty: 0 };
  for (const [i, path] of articles.entries()) {
    if (i % 20 === 0) console.log(`[${i + 1}/${articles.length}]`);
    count[await loadWithRetry(path)]++;
  }

  console.log(`Done: ${count.loaded} loaded, ${count.skipped} already there, ${count.empty} empty`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});