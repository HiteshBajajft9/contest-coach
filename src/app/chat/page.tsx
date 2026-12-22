"use client";

import type { ChatMessage } from "@/app/api/chat/route";

import { useState, Fragment } from "react";

import { useChat } from "@ai-sdk/react";
import { BookOpenIcon, ChartColumnIcon, LightbulbIcon } from "lucide-react";
import { HintCard, SourceChips } from "@/components/hint-card";
import { CodeforcesCard } from "@/components/codeforces-card";

import {
  PromptInput,
  PromptInputBody,
  type PromptInputMessage,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputTools,
} from "@/components/ai-elements/prompt-input";
import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import { Shimmer } from "@/components/ai-elements/shimmer";
import "katex/dist/katex.min.css";
import "streamdown/styles.css";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";

// Shown before the first message: one example for each thing the coach can do
const EXAMPLES = [
  {
    icon: LightbulbIcon,
    label: "Get hints for a problem",
    prompt:
      "I'm stuck: given an array of n ≤ 2·10^5 integers, find the length of the longest strictly increasing subsequence. Can you give me hints?",
  },
  {
    icon: BookOpenIcon,
    label: "Learn a topic",
    prompt: "How does lazy propagation in a segment tree work?",
  },
  {
    icon: ChartColumnIcon,
    label: "Analyse a Codeforces handle",
    prompt: "What should I practise? My Codeforces handle is tourist",
  },
];

function hasVisibleContent(message: ChatMessage) {
  return message.parts.some(
    (p) =>
      (p.type === "text" && p.text.trim() !== "") ||
      (p.type === "tool-showHints" && p.state === "output-available" && p.output.accepted) ||
      (p.type === "tool-analyzeCodeforces" && p.state === "output-available"),
  );
}

export default function RAGChatBot() {
    const [input, setInput] = useState("");
    const { messages, sendMessage, status, stop, error } = useChat<ChatMessage>();

    const handleSubmit = (message: PromptInputMessage) => {
        if (message.text) {
            sendMessage({ text: message.text });
            setInput("");
        }
        else return;
    };

    const isBusy = status === "submitted" || status === "streaming";

    return (
        <div className="relative mx-auto flex h-[calc(100dvh-3.5rem)] w-full max-w-3xl flex-col gap-3 px-3 pb-3 sm:px-6 sm:pb-6">
            {messages.length === 0 ? (
                // my-auto (not justify-center) keeps the top reachable when this has to scroll on small screens
                <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
                <div className="my-auto flex flex-col items-center gap-5 py-6 text-center sm:gap-6 sm:py-8">
                    <div className="space-y-2">
                        <h1 className="font-heading text-[2rem] leading-[1.08] font-normal tracking-[-0.01em] text-foreground sm:text-[2.75rem]">What are you working on?</h1>
                        <p className="mx-auto max-w-md text-sm text-muted-foreground sm:text-base">
                            Paste a problem for step-by-step hints, ask about an algorithm, or share your Codeforces handle for practice advice.
                        </p>
                    </div>
                    <div className="grid w-full gap-2.5 sm:grid-cols-3 sm:gap-3">
                        {EXAMPLES.map(({ icon: Icon, label, prompt }) => (
                            <button
                                key={label}
                                type="button"
                                onClick={() => sendMessage({ text: prompt })}
                                className="paper-shadow group flex flex-col gap-1.5 rounded-sm border border-border border-t-2 border-t-red-pen/65 bg-card p-3 text-left text-sm transition-colors hover:border-foreground/40 hover:bg-accent/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:gap-2 sm:p-4"
                            >
                                <span className="flex items-center gap-2 font-sans font-semibold text-foreground">
                                    <Icon aria-hidden="true" className="size-4 shrink-0 text-ink-soft group-hover:text-foreground" />
                                    {label}
                                </span>
                                <span className="line-clamp-2 text-muted-foreground sm:line-clamp-3">{prompt}</span>
                            </button>
                        ))}
                    </div>
                </div>
                </div>
            ) : (
                <Conversation className="flex-1">
                    <ConversationContent className="gap-6 px-0 py-4 sm:px-1">
                        {
                            messages.map((message) => (
                                <div key={message.id} className="flex flex-col gap-3">
                                    {message.parts.map((part, index) => {
                                    switch (part.type) {
                                        case "tool-analyzeCodeforces": {
                                            if (part.state !== "output-available") return null;
                                            return <CodeforcesCard key={`${message.id}-${index}`} {...part.output} />;
                                        }
                                        case "tool-showHints": {
                                        // Show only the hints that passed the Hint 1 check
                                        if (part.state !== "output-available" || !part.output.accepted) return null;

                                        // Collect the links from every search in this message, without repeats
                                        const sources = message.parts
                                            .flatMap((p) =>
                                            p.type === "tool-searchArticles" && p.state === "output-available" ? p.output : []
                                            )
                                            .filter((s, n, all) => all.findIndex((x) => x.url === s.url && x.heading === s.heading) === n);

                                        return <HintCard key={`${message.id}-${index}`} {...part.input} sources={sources} />;
                                        }
                                        case "tool-searchArticles": {
                                        if (part.state === "output-error") {
                                            return (
                                            <p key={`${message.id}-${index}`} className="text-sm text-destructive">
                                                Search failed. Please try again.
                                            </p>
                                            );
                                        }
                                        // Successful searches are shown below the answer, after this loop
                                        return null;
                                        }
                                        case "text":
                                        return (
                                            <Fragment key={`${message.id}-${index}`}>
                                            <Message from={message.role}>
                                                <MessageContent>
                                                    {message.role === "assistant" ? (
                                                        <MessageResponse
                                                            isAnimating={
                                                                status === "streaming" &&
                                                                message.id === messages.at(-1)?.id
                                                            }
                                                        >
                                                            {part.text}
                                                        </MessageResponse>
                                                    ) : (
                                                        <div className="whitespace-pre-wrap">{part.text}</div>
                                                    )}
                                                </MessageContent>
                                            </Message>
                                            </Fragment>
                                        );
                                        default:
                                        return null;
                                    }
                                    })}

                                    {/* The sections that were searched, shown after the answer text */}
                                    {message.parts.map((part, index) => {
                                        if (part.type !== "tool-searchArticles" || part.state !== "output-available") return null;
                                        // Wait until the answer has finished: only then do we know if hints are coming
                                        if (message.id === messages.at(-1)?.id && isBusy) return null;

                                        // In hint mode, the HintCard shows the sources after the solution
                                        if (message.parts.some((p) => p.type === "tool-showHints")) return null;

                                        if (part.output.length === 0) {
                                            return (
                                            <p key={`${message.id}-${index}`} className="text-xs text-muted-foreground">
                                                No matching sections found.
                                            </p>
                                            );
                                        }
                                        return <SourceChips key={`${message.id}-${index}`} label="Sections searched" sources={part.output} />;
                                    })}
                                    {/* An empty reply (like #52): tell the user instead of showing nothing */}
                                    {message.role === "assistant" &&
                                    !hasVisibleContent(message) &&
                                    !(message.id === messages.at(-1)?.id && isBusy) && (
                                        <p className="text-sm text-muted-foreground">Something went wrong. Please ask again.</p>
                                    )}
                                </div>
                            ))
                        }
                        {isBusy && <Shimmer className="text-sm">Thinking…</Shimmer>}
                    </ConversationContent>
                    <ConversationScrollButton />
                </Conversation>
            )}
            {error && <p className="text-sm text-destructive">{error.message}</p>}
            <PromptInput onSubmit={handleSubmit} className="shrink-0">
                <PromptInputBody>
                    <PromptInputTextarea
                        placeholder="Paste a problem, ask about a topic, or share your Codeforces handle…"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                </PromptInputBody>
                <PromptInputFooter>
                    <PromptInputTools>
                        <span className="px-2 text-xs text-muted-foreground max-sm:hidden">Enter to send, Shift+Enter for a new line</span>
                    </PromptInputTools>
                    <PromptInputSubmit status={status} onStop={stop} disabled={!isBusy && !input.trim()} />
                </PromptInputFooter>
            </PromptInput>
        </div>
    );
}
