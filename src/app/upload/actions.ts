"use server";

import { PDFParse } from "pdf-parse";
import { chunkContent } from "@/lib/chunking";
import { db } from "@/lib/db-config";
import { documents } from "@/lib/db-schema";
import { generateEmbeddings } from "@/lib/embeddings";

export async function processPdf(formData: FormData) {
  try {
    const file = formData.get("pdf") as File;
    if (!file) {
      throw new Error("No pdf provided");
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const parser = new PDFParse({ data: buffer });
    let text: string;
    try {
      const data = await parser.getText();
      text = data.text;
    } finally {
      await parser.destroy();
    }

    if (!text || text.trim().length === 0) {
      return {
        success: false,
        error: "PDF is empty or contains no text",
      };
    }

    const chunks = await chunkContent(text);
    const embeddings = await generateEmbeddings(chunks);

    const records = chunks.map((chunk, index) => ({
      content: chunk,
      embedding: embeddings[index],
    }));

    await db.insert(documents).values(records);

    return {
      success: true,
      message: `PDF processed and data stored successfully ${records.length} records inserted.`,
    };
  } catch (error) {
    console.error("Error processing PDF:", error);
    console.error("Root cause:", (error as any)?.cause?.sourceError?.cause);
    return {
      success: false,
      error: "Failed to process PDF. Please try again later.",
    };
  }
}
