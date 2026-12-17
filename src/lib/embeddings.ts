import { embed, embedMany } from "ai";
import { google } from "@ai-sdk/google";

const embeddingModel = google.textEmbeddingModel("gemini-embedding-001");

// For ONE question from the user
export async function generateEmbedding(text: string): Promise<number[]> {
  const input = text.replace(/\n/g, " ");
  const { embedding } = await embed({
    model: embeddingModel,
    value: input,
    providerOptions: {
      google: {
        outputDimensionality: 1536,
        taskType: "RETRIEVAL_QUERY",
      },
    },
  });
  return embedding;
}

// For MANY article chunks that we save in the database
export async function generateEmbeddings(texts: string[]): Promise<number[][]> {
  const inputs = texts.map((text) => text.replace(/\n/g, " "));
  const { embeddings } = await embedMany({
    model: embeddingModel,
    values: inputs,
    providerOptions: {
      google: {
        outputDimensionality: 1536,
        taskType: "RETRIEVAL_DOCUMENT", 
      },
    },
  });
  return embeddings;
}