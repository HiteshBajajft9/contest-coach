import { streamText, UIMessage, convertToModelMessages, UIDataTypes, InferUITools } from "ai";
import { coachSettings, tools } from "@/lib/coach";

export const maxDuration = 60; // answers can take up to a minute

export type ChatTools = InferUITools<typeof tools>;
export type ChatMessage = UIMessage<never, UIDataTypes, ChatTools>;

export async function POST(req: Request) {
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
