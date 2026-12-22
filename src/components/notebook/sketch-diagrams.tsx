import { useId } from "react";

export function HintLadderSketch() {
  return (
    <svg
      viewBox="0 0 240 96"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="h-24 w-full max-w-[260px] text-foreground"
    >
      {/* Left and right ladder rails */}
      <path
        d="M46 86 C48 64 56 38 64 14"
        strokeWidth="2"
        className="opacity-85"
      />
      <path
        d="M104 86 C106 64 114 38 122 14"
        strokeWidth="2"
        className="opacity-85"
      />

      {/* Three rungs climbing upward */}
      <path d="M47 71 C65 70 86 72 106 70" strokeWidth="1.9" />
      <path d="M53 50 C72 49 92 51 112 49" strokeWidth="1.9" />
      <path d="M59 29 C78 28 98 30 118 28" strokeWidth="1.9" />

      {/* Rung step labels */}
      <text
        x="33"
        y="74"
        fill="var(--ink-soft)"
        stroke="none"
        textAnchor="middle"
        className="font-mono text-[10px] font-medium"
      >
        1
      </text>
      <text
        x="39"
        y="53"
        fill="var(--ink-soft)"
        stroke="none"
        textAnchor="middle"
        className="font-mono text-[10px] font-medium"
      >
        2
      </text>
      <text
        x="45"
        y="32"
        fill="var(--ink-soft)"
        stroke="none"
        textAnchor="middle"
        className="font-mono text-[10px] font-medium"
      >
        3
      </text>

      {/* Curved dashed arrow leading to the solution check */}
      <path
        d="M128 24 C144 16 160 17 171 27"
        stroke="var(--ink-soft)"
        strokeWidth="1.5"
        strokeDasharray="3.5 3.5"
      />
      <path
        d="M163 27 L172 28 L170 19"
        stroke="var(--ink-soft)"
        strokeWidth="1.5"
      />

      {/* Hand-drawn solution circle and check */}
      <path
        d="M189 27 C200 27 208 35 207 47 C206 58 197 65 186 64 C175 63 168 55 169 44 C170 33 179 26 189 27"
        fill="var(--verdict-ok-bg)"
        stroke="var(--verdict-ok)"
        strokeWidth="1.9"
      />
      <path
        d="M179 46 L185 53 L198 39"
        stroke="var(--verdict-ok)"
        strokeWidth="2.4"
      />
      <text
        x="188"
        y="79"
        fill="var(--ink-soft)"
        stroke="none"
        textAnchor="middle"
        className="font-mono text-[9.5px]"
      >
        sol
      </text>
    </svg>
  );
}

export function SegmentTreeSketch() {
  return (
    <svg
      viewBox="0 0 240 96"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="h-24 w-full max-w-[260px] text-foreground"
    >
      {/* Subtle highlighter swipe behind the root interval */}
      <path
        d="M93 18 C110 17 129 18 147 17"
        stroke="var(--highlighter-swipe)"
        strokeWidth="13"
      />

      {/* Branches from root to children */}
      <path
        d="M108 26 C95 31 82 35 72 41"
        stroke="var(--ink-soft)"
        strokeWidth="1.5"
      />
      <path
        d="M132 26 C145 31 158 35 168 41"
        stroke="var(--ink-soft)"
        strokeWidth="1.5"
      />

      {/* Branches from children to leaves */}
      <path
        d="M58 58 C49 62 41 65 36 70"
        stroke="var(--ink-soft)"
        strokeWidth="1.4"
      />
      <path
        d="M74 58 C81 62 87 65 91 70"
        stroke="var(--ink-soft)"
        strokeWidth="1.4"
      />
      <path
        d="M166 58 C159 62 153 65 149 70"
        stroke="var(--ink-soft)"
        strokeWidth="1.4"
      />
      <path
        d="M182 58 C191 62 199 65 204 70"
        stroke="var(--ink-soft)"
        strokeWidth="1.4"
      />

      {/* Root node */}
      <path
        d="M91 10 C110 8 131 8 149 9 C151 15 151 21 149 26 C130 28 111 27 91 26 C89 21 89 15 91 10"
        strokeWidth="1.75"
      />
      <text
        x="120"
        y="21"
        fill="currentColor"
        stroke="none"
        textAnchor="middle"
        className="font-mono text-[9.5px] font-medium"
      >
        [1..4]
      </text>

      {/* Left child */}
      <path
        d="M43 41 C58 39 74 40 89 41 C91 46 91 53 89 58 C74 59 58 59 43 58 C41 53 41 47 43 41"
        fill="var(--card)"
        strokeWidth="1.6"
      />
      <text
        x="66"
        y="53"
        fill="currentColor"
        stroke="none"
        textAnchor="middle"
        className="font-mono text-[9px]"
      >
        [1..2]
      </text>

      {/* Right child */}
      <path
        d="M151 41 C166 40 182 39 197 41 C199 46 199 53 197 58 C182 59 166 59 151 58 C149 53 149 46 151 41"
        fill="var(--card)"
        strokeWidth="1.6"
      />
      <text
        x="174"
        y="53"
        fill="currentColor"
        stroke="none"
        textAnchor="middle"
        className="font-mono text-[9px]"
      >
        [3..4]
      </text>

      {/* Four leaf nodes */}
      <path
        d="M32 68 C39 68 43 73 43 79 C43 85 38 90 31 90 C25 89 21 85 21 79 C21 72 26 68 32 68"
        fill="var(--card)"
        strokeWidth="1.5"
      />
      <text
        x="32"
        y="82.5"
        fill="var(--ink-soft)"
        stroke="none"
        textAnchor="middle"
        className="font-mono text-[9px]"
      >
        1
      </text>

      <path
        d="M94 68 C100 68 105 73 105 79 C104 86 99 90 93 90 C87 89 83 84 83 78 C83 72 88 68 94 68"
        fill="var(--card)"
        strokeWidth="1.5"
      />
      <text
        x="94"
        y="82.5"
        fill="var(--ink-soft)"
        stroke="none"
        textAnchor="middle"
        className="font-mono text-[9px]"
      >
        2
      </text>

      <path
        d="M146 68 C153 68 157 73 157 79 C156 85 152 90 145 90 C139 89 135 84 135 78 C135 72 140 68 146 68"
        fill="var(--card)"
        strokeWidth="1.5"
      />
      <text
        x="146"
        y="82.5"
        fill="var(--ink-soft)"
        stroke="none"
        textAnchor="middle"
        className="font-mono text-[9px]"
      >
        3
      </text>

      <path
        d="M208 68 C215 69 219 73 219 79 C218 85 213 90 207 90 C201 89 197 84 197 78 C197 72 202 68 208 68"
        fill="var(--card)"
        strokeWidth="1.5"
      />
      <text
        x="208"
        y="82.5"
        fill="var(--ink-soft)"
        stroke="none"
        textAnchor="middle"
        className="font-mono text-[9px]"
      >
        4
      </text>
    </svg>
  );
}

export function TopicBarSketch() {
  return (
    <svg
      viewBox="0 0 240 96"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="h-24 w-full max-w-[260px] text-foreground"
    >
      {/* Axes */}
      <path
        d="M24 14 C23 36 25 56 24 74"
        stroke="var(--ink-soft)"
        strokeWidth="1.4"
      />
      <path
        d="M20 74 C74 73 148 75 222 73.5"
        stroke="var(--ink-soft)"
        strokeWidth="1.5"
      />

      {/* Bar 1: greedy */}
      <path
        d="M36 74 C36 66 36 59 37 52 C44 52 51 51 58 52 C58 59 58 67 58 74"
        fill="var(--muted)"
        strokeWidth="1.5"
      />
      <text
        x="47"
        y="86"
        fill="var(--ink-soft)"
        stroke="none"
        textAnchor="middle"
        className="font-mono text-[8.5px]"
      >
        grd
      </text>

      {/* Bar 2: math */}
      <path
        d="M72 74 C72 63 72 52 73 43 C80 42 87 43 94 43 C94 53 94 64 94 74"
        fill="var(--muted)"
        strokeWidth="1.5"
      />
      <text
        x="83"
        y="86"
        fill="var(--ink-soft)"
        stroke="none"
        textAnchor="middle"
        className="font-mono text-[8.5px]"
      >
        mth
      </text>

      {/* Bar 3: dp (weakest — marked in red pen with diagonal hatching) */}
      <path
        d="M108 74 C108 56 108 39 109 23 C116 22 123 23 130 23 C130 39 130 57 130 74"
        fill="var(--verdict-wa-bg)"
        stroke="none"
      />
      <g stroke="var(--red-pen)" strokeWidth="1.1" opacity="0.7">
        <path d="M109 31 L117 23" />
        <path d="M109 40 L126 23" />
        <path d="M109 49 L129 29" />
        <path d="M109 58 L129 38" />
        <path d="M109 67 L129 47" />
        <path d="M112 73 L129 56" />
        <path d="M121 73 L129 65" />
      </g>
      <path
        d="M108 74 C108 56 108 39 109 23 C116 22 123 23 130 23 C130 39 130 57 130 74"
        stroke="var(--red-pen)"
        strokeWidth="1.9"
      />
      <text
        x="119"
        y="16"
        fill="var(--red-pen-ink)"
        stroke="none"
        textAnchor="middle"
        className="font-mono text-[9px] font-semibold"
      >
        3.4
      </text>
      <text
        x="119"
        y="86"
        fill="var(--red-pen-ink)"
        stroke="none"
        textAnchor="middle"
        className="font-mono text-[8.5px] font-semibold"
      >
        dp
      </text>
      <path
        d="M110 89.5 C116 90.5 122 89 128 90"
        stroke="var(--red-pen)"
        strokeWidth="1.4"
      />

      {/* Bar 4: graphs */}
      <path
        d="M144 74 C144 64 144 55 145 47 C152 47 159 46 166 47 C166 56 166 65 166 74"
        fill="var(--muted)"
        strokeWidth="1.5"
      />
      <text
        x="155"
        y="86"
        fill="var(--ink-soft)"
        stroke="none"
        textAnchor="middle"
        className="font-mono text-[8.5px]"
      >
        grp
      </text>

      {/* Bar 5: trees */}
      <path
        d="M180 74 C180 69 180 64 181 59 C188 59 195 58 202 59 C202 64 202 69 202 74"
        fill="var(--muted)"
        strokeWidth="1.5"
      />
      <text
        x="191"
        y="86"
        fill="var(--ink-soft)"
        stroke="none"
        textAnchor="middle"
        className="font-mono text-[8.5px]"
      >
        tre
      </text>
    </svg>
  );
}

export function FlowArrow({
  direction = "right",
  className,
}: {
  direction?: "right" | "down";
  className?: string;
}) {
  if (direction === "down") {
    return (
      <svg
        viewBox="0 0 36 44"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        className={className ?? "h-10 w-8 text-ink-soft"}
      >
        <path d="M18 3 C16 14 20 25 18 37" strokeWidth="1.8" />
        <path
          d="M11 30 C14 33 16 36 18 39 C20 36 22 32 25 29"
          strokeWidth="1.8"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 56 30"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className ?? "h-7 w-12 text-ink-soft"}
    >
      <path d="M3 16 C17 11 33 18 50 14" strokeWidth="1.8" />
      <path d="M41 8 C45 10 49 12 52 14 C48 17 45 20 42 23" strokeWidth="1.8" />
    </svg>
  );
}

export function HandDrawnProgressBar({
  value,
  className,
  fillVar = "--verdict-ok",
  bgVar = "--verdict-ok-bg",
}: {
  value: number;
  className?: string;
  fillVar?: string;
  bgVar?: string;
}) {
  const clipId = useId();
  const clamped = Math.max(
    0,
    Math.min(100, Number.isFinite(value) ? value : 0),
  );
  const innerWidth = 176;
  const fillWidth = Math.round((clamped / 100) * innerWidth);
  const rightX = 4 + fillWidth;

  return (
    <svg
      viewBox="0 0 184 18"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className ?? "h-4 w-full"}
    >
      {/* Background paper track */}
      <path
        d="M3 4 C45 2.5 135 2.8 180 4 C181.5 7 181.5 11.5 180 14.5 C135 16 46 15.8 3.5 14.5 C2 11 2 7 3 4"
        fill="var(--muted)"
        stroke="none"
      />

      {/* Filled portion with subtle marker tint and diagonal pen strokes */}
      {clamped > 0 && (
        <g>
          <clipPath id={clipId}>
            <rect x="3" y="3" width={fillWidth} height="12" rx="1.5" />
          </clipPath>
          <rect
            x="3"
            y="3"
            width={fillWidth}
            height="12"
            rx="1.5"
            fill={`var(${bgVar})`}
          />
          <g
            clipPath={`url(#${clipId})`}
            stroke={`var(${fillVar})`}
            strokeWidth="2.1"
            opacity="0.72"
          >
            {Array.from({ length: 24 }, (_, idx) => {
              const x = idx * 8;
              return <path key={x} d={`M${x - 4} 16 L${x + 6} 2`} />;
            })}
          </g>
          {clamped < 100 && (
            <path
              d={`M${rightX} 3.5 C${rightX + 0.8} 7.5 ${rightX - 0.5} 11 ${rightX} 14.5`}
              stroke={`var(${fillVar})`}
              strokeWidth="1.6"
            />
          )}
        </g>
      )}

      {/* Hand-drawn outer border */}
      <path
        d="M3.5 4.2 C48 2.6 134 2.7 180 4.1 C181.6 7.4 181.4 11.2 179.8 14.4 C135 16 47 15.8 3.4 14.3 C1.9 11.1 2.1 7.3 3.5 4.2"
        stroke="currentColor"
        strokeWidth="1.45"
        className="text-foreground/75"
      />
    </svg>
  );
}

export function RedPenCircle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 44"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={
        className ??
        "pointer-events-none absolute -inset-x-2 -inset-y-1.5 h-[calc(100%+12px)] w-[calc(100%+16px)] text-red-pen"
      }
    >
      <path
        d="M14 7 C37 2 79 3 93 12 C100 18 98 30 85 36 C65 43 24 42 10 33 C1 26 2 14 14 8 C26 2 52 3 72 5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
