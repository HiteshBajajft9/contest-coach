// One chunk = one section of an article
export type Chunk = { title: string; heading: string; content: string };

const MAX_CHARS = 2000;

export function chunkByHeading(markdown: string): Chunk[] {
  // STEP 1: Articles start with a settings block between two "---" lines.
  // It isn't real content, so remove it.
  const text = markdown.replace(/^---\s*\n[\s\S]*?\n---\s*\n/, "");

  // STEP 2: Variables that remember where we are while reading.
  let title = "";               // article name, e.g. "Disjoint Set Union"
  let heading = "Introduction"; // section we are inside right now
  let lines: string[] = [];     // the "bucket": lines of the current section
  let inCode = false;           // are we inside a ``` code block?
  const chunks: Chunk[] = [];   // final answer

  // STEP 3: Empty the bucket into chunks.
  // We call this every time a section ends.
  function save() {
    const section = lines.join("\n").trim(); // join the lines into one text
    lines = [];                              // empty the bucket
    if (!section) return;                    // nothing inside, so skip

    // Usually gives 1 piece. Gives more if the section is too long.
    for (const content of splitLong(section)) {
      chunks.push({ title, heading, content });
    }
  }

  // STEP 4: Read the article one line at a time.
  for (const line of text.split(/\r?\n/)) {
    // ``` starts or ends a code block, so flip true <-> false
    if (line.trim().startsWith("```")) inCode = !inCode;

    // Is this line a heading? (#, ## or ###, then a space, then text)
    // match[1] = the # symbols, match[2] = the heading text
    // Inside code we never check, because a # there is not a heading.
    const match = inCode ? null : line.match(/^(#{1,3})\s+(.+)$/);

    // CASE A: normal line -> put it in the bucket, go to the next line
    if (!match) {
      lines.push(line);
      continue;
    }

    // CASE B: heading -> the old section is finished, so save it FIRST,
    // while `heading` still holds the old section's name
    save();

    // Some headings end with "{ #anchor }" or contain an <a> tag. Remove both.
    const name = match[2]
      .replace(/\s*\{[^{}]*\}\s*$/, "")
      .replace(/<\/?a[^>]*>/g, "")
      .trim();

    if (match[1] === "#") title = name; // one #   -> article title
    else heading = name;                // ## / ### -> new section name
  }

  // STEP 5: No heading comes after the last section, so save it ourselves.
  save();

  return chunks;
}

// Cuts a long section into pieces of about MAX_CHARS.
// It cuts only between paragraphs, never inside a code block.
function splitLong(section: string): string[] {
  const parts: string[] = []; // finished pieces
  let current = "";           // the piece we are filling now
  let inCode = false;

  // A blank line separates paragraphs, so split on blank lines
  for (const block of section.split(/\n\s*\n/)) {
    // Would adding this paragraph make the piece too long?
    // If yes, and we are not inside code, finish this piece.
    if (!inCode && current && current.length + block.length > MAX_CHARS) {
      parts.push(current);
      current = "";
    }

    // Add the paragraph (with a blank line before it, unless it's the first)
    current += (current ? "\n\n" : "") + block;

    // Count the ``` lines in this paragraph.
    // Odd count = a code block opened or closed here, so flip inCode.
    // Even count = it opened AND closed here, so nothing changes.
    const fences = block.match(/^\s*```/gm)?.length ?? 0;
    if (fences % 2 === 1) inCode = !inCode;
  }

  if (current) parts.push(current); // the last piece
  return parts;
}

// Put the title and heading in front, so the embedding knows the topic.
// Example: "Disjoint Set Union > Path compression\n\n...text..."
export function toEmbeddingText(c: Chunk): string {
  return `${c.title} > ${c.heading}\n\n${c.content}`;
}
