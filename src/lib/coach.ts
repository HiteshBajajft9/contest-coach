// Everything that defines the coach: its tools, its prompt and its settings.
// Used by the chat (src/app/api/chat/route.ts) AND the test (scripts/eval.ts),
// so the test always checks exactly what users get.
import { tool, stepCountIs, type ModelMessage, type StopCondition } from "ai";
import { google } from "@ai-sdk/google";
import { z } from "zod";
import { searchChunks } from "@/lib/search-chunks";
import { analyzeSubmissions, fetchSubmissions } from "@/lib/codeforces";
import { findLeaks } from "@/lib/hint-check";

const MAX_HINT_REWRITES = 2;

// Print searches only on your laptop (npm run dev), not on the live site or in the test
const LOG_SEARCHES = process.env.NODE_ENV === "development";

export const tools = {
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
      if (LOG_SEARCHES) console.log("SEARCH:", query);
      try {
        const all = await searchChunks(query, 5); // no cutoff, so we can see the scores
        if (LOG_SEARCHES) {
          for (const r of all) {
            console.log("  ", r.similarity.toFixed(2), r.title, ">", r.heading);
          }
        }

        const results = all.filter((r) => r.similarity >= 0.56);
        return results.map(({ title, heading, url, content }) => ({ title, heading, url, content }));
      } catch (error) {
        // Print only the reason, not the 1,536 numbers
        const reason =
          error instanceof Error && error.cause instanceof Error ? error.cause.message : String(error);
        console.error("Search error:", reason.slice(0, 300));
        throw new Error("Search failed");
      }
    },
  }),

  showHints: tool({
    description:
      "Show step-by-step hints for a problem the user is stuck on. The app reveals them one at a time. Base the hints on the user's problem. Use the articles to check the technique and for the solution, not as the text of the hints.",
    inputSchema: z.object({
      fromArticles: z
        .boolean()
        .describe(
          "true if an article returned by searchArticles explains a technique that solves this problem. false if no article covers it and the hints come from general knowledge."
        ),
      technique: z
        .string()
        .describe(
          "The name of the technique or data structure that solves the problem, for example \"Dijkstra's algorithm\". Used to check Hint 1."
        ),
      hint1: z
        .string()
        .describe(
          "An observation about THIS problem: what the queries need, what never happens, or what the constraints rule out. Write it for someone who does not know the technique yet. Do NOT name any algorithm, data structure or technical concept, and do not describe their parts. For example, never write DFS, LCA, bridge, prefix function, segment tree, Fenwick, parent, root or visited states."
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
    // Check Hint 1 in code. If it gives the technique away, send it back to be rewritten.
    execute: async ({ hint1, technique }, { messages }) => {
      const turn = currentTurn(messages);
      const leaks = findLeaks(hint1, technique, userText(turn));
      const rewritesSoFar = countShowHintsResults(turn);

      // Accept if clean, or after 2 rewrites so the user still gets an answer
      if (leaks.length === 0 || rewritesSoFar >= MAX_HINT_REWRITES) {
        return { accepted: true as const };
      }
      return {
        accepted: false as const,
        problem: `Hint 1 gives the technique away: it contains ${leaks.map((w) => `"${w}"`).join(", ")}. Call showHints again with Hint 1 rewritten so it doesn't name or describe any technique. Keep the other fields.`,
      };
    },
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

// The messages since the user's last message (this turn only)
function currentTurn(messages: ModelMessage[]) {
  let start = 0;
  messages.forEach((m, i) => {
    if (m.role === "user") start = i;
  });
  return messages.slice(start);
}

function userText(turn: ModelMessage[]) {
  const user = turn[0];
  if (!user || user.role !== "user") return "";
  if (typeof user.content === "string") return user.content;
  return user.content.map((part) => (part.type === "text" ? part.text : "")).join(" ");
}

function countShowHintsResults(turn: ModelMessage[]) {
  let count = 0;
  for (const m of turn) {
    if (m.role !== "tool") continue;
    for (const part of m.content) {
      if (part.type === "tool-result" && part.toolName === "showHints") count++;
    }
  }
  return count;
}

// Stop as soon as a set of hints has been accepted
const hintsAccepted: StopCondition<typeof tools> = ({ steps }) =>
  steps.at(-1)?.toolResults.some(
    (r) => r.toolName === "showHints" && (r.output as { accepted: boolean }).accepted
  ) ?? false;

export const SYSTEM_PROMPT = `You are a coach for competitive programmers.

Searching:
- Always call searchArticles first.
- Search for the technique you think solves the problem (for example "dijkstra shortest path"), not for the problem text.
- If the results don't cover a technique that fits, search once more with the name of another technique.

Using the articles:
- The articles don't need to describe this exact problem. If they explain a technique that solves it, use them.
- If no article covers a technique that solves it, you may still help from general knowledge, but say so clearly:
  in showHints, set fromArticles to false; in a normal answer, start with "No article in my library covers this, so this answer is from general knowledge."
- Do not write links. The app shows the sources itself.

Three kinds of messages:
1. A PROBLEM to solve: the message describes a task (find, count, check or compute something), usually with input sizes or constraints.
   It is a problem even if the user does not say they are stuck.
   Call showHints. Do not write any other text, so nothing is given away.
   If showHints says Hint 1 was not accepted, call it again with Hint 1 rewritten.
2. A request to EXPLAIN a technique by name ("how does path compression work?"):
   answer in a few short, clear paragraphs. Do not call showHints.
3. The user gives a Codeforces handle or asks what to practise:
   call analyzeCodeforces first. Then call searchArticles for their weakest topic that the articles cover.
   Explain what the numbers show, recommend the article sections to read, and suggest retrying their unsolved problems.
   If problemsAttempted is below 30, say clearly that there is little data, so the advice may not be reliable.
   If no article covers a weak topic, say so and base your advice only on the numbers.
   If analyzeCodeforces returns an error, explain it (for example, the handle does not exist).`;

// The settings both the chat and the test pass to the AI SDK
export const coachSettings = {
  model: google("gemini-3.5-flash-lite"),
  tools,
  system: SYSTEM_PROMPT,
  stopWhen: [stepCountIs(7), hintsAccepted],
  // Step 0 = the first LLM call. It must call a tool, and only these two are allowed,
  // so it can't skip the articles or jump straight to the hints.
  prepareStep: ({ stepNumber }: { stepNumber: number }) =>
    stepNumber === 0
      ? {
          toolChoice: "required" as const,
          activeTools: ["searchArticles" as const, "analyzeCodeforces" as const],
        }
      : {},
};
