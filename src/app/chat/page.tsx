"use client";

import type { ChatMessage } from "@/app/api/chat/route";

import { useState, Fragment } from "react";

import { useChat } from "@ai-sdk/react";
import { HintCard } from "@/components/hint-card";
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
import "katex/dist/katex.min.css";
import "streamdown/styles.css";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";

export default function RAGChatBot() {
    const [input, setInput] = useState("");
    const { messages, sendMessage, status } = useChat<ChatMessage>();

    const handleSubmit = (message: PromptInputMessage) => {
        if (message.text) {
            sendMessage({ text: message.text });
            setInput("");
        }
        else return;
    };

    return <>
        <div className="max-w-3xl mx-auto p-6 relative size-full h-[calc(100vh-4rem)]">
            <div className="flex flex-col h-full gap-4">
                <Conversation className="flex-1">
                    <ConversationContent>
                        {
                            messages.map((message) => (
                                <div key={message.id}>
                                    {message.parts.map((part, index) => {
                                    switch (part.type) {
                                        case "tool-analyzeCodeforces": {
                                            if (part.state !== "output-available") return null;
                                            return <CodeforcesCard key={`${message.id}-${index}`} {...part.output} />;
                                        }
                                        case "tool-showHints": {
                                        // Wait until all 4 fields have arrived
                                        if (part.state !== "input-available" && part.state !== "output-available") return null;

                                        // Wait until the answer has finished: only then do we know if hints are coming
                                        const isLatest = message.id === messages.at(-1)?.id;
                                        if (isLatest && (status === "submitted" || status === "streaming")) return null;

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
                                            <p key={`${message.id}-${index}`} className="text-sm text-red-600">
                                                Search failed. Please try again.
                                            </p>
                                            );
                                        }
                                        if (part.state !== "output-available") return null;

                                        // In hint mode, the HintCard shows the sources after the solution
                                        if (message.parts.some((p) => p.type === "tool-showHints")) return null;

                                        return (
                                            <div key={`${message.id}-${index}`} className="mb-2 text-sm">
                                            {part.output.length > 0 && <p>Sections searched:</p>}
                                            {part.output.length === 0 && <p>No matching sections found.</p>}
                                            {part.output.map((source, n) => (
                                                <a key={n} href={source.url} target="_blank" rel="noreferrer" className="block underline">
                                                {source.title} &gt; {source.heading}
                                                </a>
                                            ))}
                                            </div>
                                        );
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
                                </div>
                            ))
                        }
                        {(status === "submitted" || status === "streaming") && (
                        <div className="text-sm text-muted-foreground">Thinking...</div>
                        )}
                    </ConversationContent>
                    <ConversationScrollButton />
                </Conversation>
                <PromptInput onSubmit={handleSubmit} className="flex flex-col gap-2">
                    <PromptInputBody>
                        <PromptInputTextarea placeholder="Type your message..." value={input} onChange={(e) => setInput(e.target.value)} />
                    </PromptInputBody>
                    <PromptInputFooter>
                        <PromptInputTools>
                            {/* Add any additional tools or buttons here */}
                        </PromptInputTools>
                        <PromptInputSubmit>Send</PromptInputSubmit>
                    </PromptInputFooter>
                </PromptInput>
            </div>
        </div>
    </>
}