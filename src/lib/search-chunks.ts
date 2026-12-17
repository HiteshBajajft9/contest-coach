import { cosineDistance, sql } from "drizzle-orm";
import { db } from "./db-config";
import { chunks } from "./db-schema";
import { generateEmbedding } from "./embeddings";

// Returns the chunks closest in meaning to the question, best match first.
// minSimilarity removes weak matches. 0 = keep everything (used by the test).
export async function searchChunks(
  question: string,
  limit = 5,
  minSimilarity = 0
) {
  // 1. Turn the question into 1536 numbers, using the same model as the chunks
  const embedding = await generateEmbedding(question);

  // 2. Distance: 0 = same meaning, bigger = more different
  const distance = cosineDistance(chunks.embedding, embedding);

  // 3. Smallest distance first. We select title, heading and url too,
  //    so the app can show where the answer came from.
  const results = await db
    .select({
      id: chunks.id,
      title: chunks.title,
      heading: chunks.heading,
      url: chunks.url,
      content: chunks.content,
      similarity: sql<number>`1 - (${distance})`,
    })
    .from(chunks)
    .orderBy(distance)
    .limit(limit);

  // 4. Drop the matches that are too weak
  return results.filter((r) => r.similarity >= minSimilarity);
}
