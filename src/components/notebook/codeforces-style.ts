export type VerdictStyle = {
  label: string;
  className: string;
};

/**
 * Maps a Codeforces problem or user rating to its AA-safe notebook rank color token.
 */
export function getRankColorClass(rating?: number): string {
  if (typeof rating !== "number" || !Number.isFinite(rating)) {
    return "text-muted-foreground";
  }
  if (rating < 1200) return "text-cf-newbie";
  if (rating < 1400) return "text-cf-pupil";
  if (rating < 1600) return "text-cf-specialist";
  if (rating < 1900) return "text-cf-expert";
  if (rating < 2100) return "text-cf-cm";
  if (rating < 2400) return "text-cf-master";
  return "text-cf-gm";
}

/**
 * Maps a Codeforces verdict string (full API name or short code) to a short label
 * and AA-safe notebook verdict token classes.
 */
export function getVerdictStyle(verdict: string): VerdictStyle {
  const normalized = verdict.trim().toUpperCase();

  switch (normalized) {
    case "OK":
    case "ACCEPTED":
    case "AC":
      return {
        label: "OK",
        className: "border-verdict-ok/45 bg-verdict-ok-bg text-verdict-ok",
      };
    case "WRONG_ANSWER":
    case "WA":
      return {
        label: "WA",
        className: "border-verdict-wa/45 bg-verdict-wa-bg text-verdict-wa",
      };
    case "TIME_LIMIT_EXCEEDED":
    case "TLE":
      return {
        label: "TLE",
        className: "border-verdict-tle/45 bg-verdict-tle-bg text-verdict-tle",
      };
    case "MEMORY_LIMIT_EXCEEDED":
    case "MLE":
      return {
        label: "MLE",
        className: "border-verdict-tle/45 bg-verdict-tle-bg text-verdict-tle",
      };
    case "IDLENESS_LIMIT_EXCEEDED":
    case "ILE":
      return {
        label: "ILE",
        className: "border-verdict-tle/45 bg-verdict-tle-bg text-verdict-tle",
      };
    case "RUNTIME_ERROR":
    case "RE":
    case "RTE":
      return {
        label: "RE",
        className: "border-verdict-wa/45 bg-verdict-wa-bg text-verdict-wa",
      };
    case "COMPILATION_ERROR":
    case "CE":
      return {
        label: "CE",
        className: "border-border bg-muted text-muted-foreground",
      };
    default:
      return {
        label: normalized.replaceAll("_", " ") || verdict,
        className: "border-border bg-muted/70 text-foreground",
      };
  }
}
