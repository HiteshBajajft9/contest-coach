import { index, pgTable, serial, text, vector } from "drizzle-orm/pg-core";

// From tutorial 1 (PDF uploads). Keep it for now.
export const documents = pgTable(
  "documents",
  {
    id: serial("id").primaryKey(),
    content: text("content").notNull(),
    embedding: vector("embedding", { dimensions: 1536 }), // text-embedding-3-small
  },
  (table) => [
    index("embeddingIndex").using(
      "hnsw",
      table.embedding.op("vector_cosine_ops")
    ),
  ]
);

// NEW: one row = one section of a cp-algorithms article
export const chunks = pgTable(
  "chunks",
  {
    id: serial("id").primaryKey(),
    title: text("title").notNull(), // "Disjoint Set Union"
    heading: text("heading").notNull(), // "Path compression optimization"
    url: text("url").notNull(), // link we show as the source
    content: text("content").notNull(),
    embedding: vector("embedding", { dimensions: 1536 }).notNull(),
  },
  (table) => [
    // makes the vector search fast
    index("chunks_embedding_idx").using(
      "hnsw",
      table.embedding.op("vector_cosine_ops")
    ),
    // makes "delete all chunks of this article" fast
    index("chunks_url_idx").on(table.url),
  ]
);

export type InsertDocument = typeof documents.$inferInsert;
export type SelectDocument = typeof documents.$inferSelect;
export type InsertChunk = typeof chunks.$inferInsert;
export type SelectChunk = typeof chunks.$inferSelect;
