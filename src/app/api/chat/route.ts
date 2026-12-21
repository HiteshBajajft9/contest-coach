import { streamText, UIMessage, convertToModelMessages, UIDataTypes, InferUITools, tool, stepCountIs, hasToolCall } from "ai";
import { google } from "@ai-sdk/google";
import { z } from "zod";
import { searchChunks } from "@/lib/search-chunks";
import { analyzeSubmissions, fetchSubmissions } from "@/lib/codeforces";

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
      const all = await searchChunks(query, 5); // no cutoff, so we can see the scores
      console.log("SEARCH:", query);
      for (const r of all) {
        console.log("  ", r.similarity.toFixed(2), r.title, ">", r.heading);
      }

      const results = all.filter((r) => r.similarity >= 0.56);
      return results.map(({ title, heading, url, content }) => ({ title, heading, url, content }));
    } catch (error) {
      console.error("Search error:", error);
      throw new Error("Search failed");
    }
  },
    // execute: async ({ query }) => {
    //   try {
    //     // Best 5 chunks, but only those scoring 0.56 or more
    //     const results = await searchChunks(query, 5, 0.56);

    //     // The LLM reads these. The page uses title, heading and url for links.
    //     return results.map(({ title, heading, url, content }) => ({
    //       title,
    //       heading,
    //       url,
    //       content,
    //     }));
    //   } catch (error) {
    //     console.error("Search error:", error);
    //     throw new Error("Search failed");
    //   }
    // },
  }),
  showHints: tool({
    description:
      "Show step-by-step hints for a problem the user is stuck on. The app reveals them one at a time. Base the hints on the user's problem. Use the articles to check the technique and for the solution, not as the text of the hints.",
    inputSchema: z.object({
      hint1: z
        .string()
        .describe(
          "An observation about THIS problem: what the queries need, what never happens, or what the constraints rule out. Write it for someone who does not know the technique yet. Must NOT name or describe the algorithm or data structure, or its parts (such as trees, parents or roots)."
        ),
      hint2: z
        .string()
        .describe(
          "Name the technique or data structure and explain why it fits this problem. No code, no full steps."
        ),
      hint3: z
        .string()
        .describe("The main steps and the tricky part to get right. Still no code."),
      solution: z
        .string()
        .describe(
          "Full explanation in markdown: idea, steps, time complexity, and C++ code from the articles if available."
        ),
    }),
    // Nothing to run on the server: the page does the showing.
    execute: async () => "The hints are shown to the user.",
  }),
  analyzeCodeforces: tool({
    description:
      "Analyse a user's recent Codeforces submissions to find their weakest topics. Use when the user gives a Codeforces handle or asks what to practise.",
    inputSchema: z.object({
      handle: z.string().describe("The user's Codeforces handle"),
    }),
    execute: async ({ handle }) => {
      try {
        const submissions = await fetchSubmissions(handle);
        return { handle, ...analyzeSubmissions(submissions) };
      } catch (error) {
        // Return the problem instead of throwing, so the LLM can explain it
        return {
          handle,
          error: error instanceof Error ? error.message : "Could not reach Codeforces.",
        };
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
- Do not write links. The app shows the sources itself.

Two kinds of messages:
1. The user describes a PROBLEM they are trying to solve (input, constraints, a task, "I'm stuck", "TLE"):
   call showHints. Do not write any other text, so nothing is given away.
2. The user asks to EXPLAIN a topic ("how does path compression work?"):
   answer normally in a few clear paragraphs. Do not call showHints.
3. The user gives a Codeforces handle or asks what to practise:
   call analyzeCodeforces first. Then call searchArticles for their weakest topic that the articles cover.
   Explain what the numbers show, recommend the article sections to read, and suggest retrying their unsolved problems.
   If no article covers a weak topic, say so and base your advice only on the numbers.
   If analyzeCodeforces returns an error, explain it (for example, the handle does not exist).`;

export async function POST(req: Request) {
  try {
    const { messages }: { messages: ChatMessage[] } = await req.json();

    const result = streamText({
      model: google("gemini-3.5-flash-lite"),
      messages: await convertToModelMessages(messages),
      tools,
      system: SYSTEM_PROMPT,
      stopWhen: [stepCountIs(5), hasToolCall("showHints")],

      prepareStep: ({ stepNumber }) =>
        stepNumber === 0
          ? { toolChoice: "required", activeTools: ["searchArticles", "analyzeCodeforces"] }
          : {},
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("Error streaming chat completion:", error);
    return new Response("Failed to stream chat completion", { status: 500 });
  }
}
