import { streamText, UIMessage, convertToModelMessages, UIDataTypes, InferUITools, tool, stepCountIs } from "ai";
import { google } from "@ai-sdk/google";
import { z } from "zod";
import { searchChunks } from "@/lib/search-chunks";

const tools = {
  searchArticles: tool({
    description: "Search the algorithm articles for relevant sections",
    inputSchema: z.object({
      query: z
        .string()
        .describe(
          "What to search for. If you recognise the algorithm or data structure, include its name."
        ),
    }),
    execute: async ({ query }) => {
      try {
        // Best 5 chunks, but only those scoring 0.56 or more
        const results = await searchChunks(query, 5, 0.56);

        // The LLM reads these. The page uses title, heading and url for links.
        return results.map(({ title, heading, url, content }) => ({
          title,
          heading,
          url,
          content,
        }));
      } catch (error) {
        console.error("Search error:", error);
        throw new Error("Search failed");
      }
    },
  }),
};

export type ChatTools = InferUITools<typeof tools>;
export type ChatMessage = UIMessage<never, UIDataTypes, ChatTools>;

const SYSTEM_PROMPT = `You are a coach for competitive programmers.

- Always call searchArticles before answering a question about algorithms or data structures.
- Answer only from the sections it returns.
- The sections may be about a similar but different topic. Check that they really answer the question.
- If it returns nothing, or nothing that answers the question, say you don't have an article on that. Do not answer from your own knowledge.
- Keep answers short and clear.
- Do not write links. The app shows the sources itself.`;

export async function POST(req: Request) {
  try {
    const { messages }: { messages: ChatMessage[] } = await req.json();

    const result = streamText({
      model: google("gemini-3.5-flash-lite"),
      messages: await convertToModelMessages(messages),
      tools,
      system: SYSTEM_PROMPT,
      stopWhen: stepCountIs(3),
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("Error streaming chat completion:", error);
    return new Response("Failed to stream chat completion", { status: 500 });
  }
}
