import { streamText, UIMessage, convertToModelMessages, UIDataTypes, InferUITools } from "ai";
import { auth } from "@clerk/nextjs/server";
import { aj } from "@/lib/arcjet";
import { coachSettings, tools } from "@/lib/coach";

export const maxDuration = 60; // answers can take up to a minute

export type ChatTools = InferUITools<typeof tools>;
export type ChatMessage = UIMessage<never, UIDataTypes, ChatTools>;

export async function POST(req: Request) {
  // Check again here, not only in proxy.ts: every request uses the Gemini quota
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });

  // Rate limits: per user, and for the whole site
  const decision = await aj.protect(req, { userId, app: "contest-coach" });
  if (decision.isDenied()) {
    return new Response(
      "You've reached the message limit for now. Please try again later.",
      { status: 429 }
    );
  }

  try {
    const { messages }: { messages: ChatMessage[] } = await req.json();

    const result = streamText({
      ...coachSettings, // model, tools, prompt, stop rules: all from src/lib/coach.ts
      messages: await convertToModelMessages(messages),
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("Error streaming chat completion:", error);
    return new Response("Failed to stream chat completion", { status: 500 });
  }
}
