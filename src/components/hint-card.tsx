"use client";

import { useState } from "react";
import { MessageResponse } from "@/components/ai-elements/message";

type Source = { title: string; heading: string; url: string };

type Props = {
  hint1: string;
  hint2: string;
  hint3: string;
  solution: string;
  sources: Source[];
};

// Shows Hint 1 first. Each click reveals one more level.
export function HintCard({ hint1, hint2, hint3, solution, sources }: Props) {
  // How many levels are visible: 1 = only Hint 1, 4 = everything
  const [shown, setShown] = useState(1);

  const levels = [
    { label: "Hint 1", text: hint1 },
    { label: "Hint 2", text: hint2 },
    { label: "Hint 3", text: hint3 },
    { label: "Solution", text: solution },
  ];

  return (
    <div className="my-3 space-y-3 rounded-lg border p-4">
      {levels.slice(0, shown).map((level) => (
        <div key={level.label}>
          <p className="font-semibold">{level.label}</p>
          <MessageResponse>{level.text}</MessageResponse>
        </div>
      ))}

      {/* Sources would give the answer away, so show them only with the solution */}
      {shown === levels.length && sources.length > 0 && (
        <div className="text-sm">
          <p>Sources:</p>
          {sources.map((source) => (
            <a
              key={source.url + source.heading}
              href={source.url}
              target="_blank"
              rel="noreferrer"
              className="block underline"
            >
              {source.title} &gt; {source.heading}
            </a>
          ))}
        </div>
      )}

      {shown < levels.length && (
        <button
          type="button"
          onClick={() => setShown(shown + 1)}
          className="rounded-md border px-3 py-1 text-sm hover:bg-muted"
        >
          {shown === 3 ? "Show solution" : "Next hint"}
        </button>
      )}
    </div>
  );
}
