# Contest Coach 🧠⚔️

You're 40 minutes into a contest. Your solution is getting TLE. You don't want the answer, you want a *nudge*.

Contest Coach is that nudge. Paste a problem and it gives you **hints one at a time**: a small push first, then the technique, then the steps, and the full solution only if you ask for it. It's like having a friend who's solved 2,000 problems but has the self-control not to just tell you.

**Try it:** [contest-coach-vert.vercel.app](https://contest-coach-vert.vercel.app)

![Contest Coach: get unstuck without spoiling the problem](docs/hero.png)

## A quick note before you use it 🙏

This whole thing runs on a **free Gemini API key**. Every question you ask costs my daily quota a little bit, so please have some mercy.

Just in case someone decides to stress test it at 3 am, [Arcjet](https://arcjet.com) is guarding the door:
- **5 messages a minute** per person (each answer takes 10–20 seconds anyway, so you'll rarely notice)
- **50 messages a day** per person
- **500 messages a day** for everyone combined

If you see *"You've reached the message limit"*, that's not a bug. That's me protecting my wallet. Come back tomorrow. ☕

## What it can do

- **💡 Hints, not answers.** Hint 1 → Hint 2 → Hint 3 → solution, revealed one click at a time. Hint 1 never names the technique, because "use a segment tree" is not a hint, it's a spoiler.
- **📚 Grounded in real articles.** It searches 164 [cp-algorithms](https://cp-algorithms.com) articles, and every answer links to the sections it used. The links stay hidden until you open the solution, so they don't spoil anything either.
- **🤷 Honest when it doesn't know.** If none of the articles cover your problem, it still helps, but tells you the hints are from general knowledge so you can double-check them.
- **📖 Explains topics.** Ask "how does path compression work?" and get a normal explanation.
- **📊 Roasts your Codeforces history (gently).** Give it a handle and it finds the topics where you need the most wrong tries per problem, then suggests articles and your unsolved problems to retry.

![Hints, topics and Codeforces analysis](docs/features.png)

## How it works

```mermaid
flowchart LR
  Q[Your message] --> A[LLM agent]
  A -->|searchArticles| S[(Neon Postgres<br/>pgvector)]
  S -->|closest sections| A
  A -->|analyzeCodeforces| CF[Codeforces API]
  A -->|showHints| C{Does Hint 1<br/>spoil it?}
  C -->|yes, rewrite it| A
  C -->|no| UI[Hint card]
```

1. **Chunking.** Articles are split at their headings, so each chunk is one idea, and code blocks are never cut in half. The article title and heading are added to every chunk before embedding, so a section called "Path compression" still knows it belongs to "Disjoint Set Union". That's 1,330 chunks in total.
2. **Search.** Questions and chunks are embedded with `gemini-embedding-001` and compared with cosine similarity in Postgres (pgvector, HNSW index). Weak matches below 0.56 are thrown out.
3. **An agent with tools.** The LLM can call `searchArticles`, `showHints` and `analyzeCodeforces`. Its first step is forced to use a tool, so it can't just wing it.
4. **Structured hints.** `showHints` uses a Zod schema, so the hints always come back as separate fields the page can reveal one by one.
5. **The spoiler check.** Hint 1 is checked *in code* for the technique's name and about 70 other giveaways (DFS, LCA, DP, sieve…). If it finds one, Hint 1 goes back to the LLM to be rewritten. Words you already used are allowed, so "my BFS gets WA" can still get a hint about why BFS fails.

## Does it actually work? 📏

I didn't want to just say "it works", so I wrote **55 contest-style problems**: 45 that the articles cover and 10 they don't. A script runs the real coach on all of them and scores the answers, and I read every failure by hand.

| Version | Right technique | Hint 1 spoiled it | No-article problems handled honestly |
|---|---|---|---|
| First attempt, 20 articles | 65% | 19% | 8/10 refused |
| Clearer prompt | 90% | 13% | 0/10 (confidently answered everything 😅) |
| All 164 articles + "general knowledge" labels | 96% | 11% | 8/10 |
| **Spoiler check in code** | **96%** | **2%** | **9/10** |

Things I learned the hard way:
- **One number can lie to you.** The first 65% looked like the coach didn't know enough. It turned out it was right every single time it gave hints. It just didn't *give* hints for 14 problems, because it thought they were "please explain" questions.
- **Asking nicely isn't enough.** Telling the LLM "never write DFS in Hint 1" cut spoilers from 19% to 11%. Checking it in code cut them to 2%.
- **Strict vs helpful is a real trade-off.** "Only answer from the articles" made it refuse problems it could solve. Loosening that made it answer *everything*. Labelling general-knowledge answers was the middle ground.

### Known quirks
- **Vector search doesn't understand "not".** "Shortest path when no edge is negative" looks a lot like "negative edges" to an embedding, so it finds Bellman-Ford before Dijkstra. The agent usually fixes this by searching again with the right name. Usually.
- **The "from the articles" label is the model's own claim**, and it's occasionally overconfident.
- **Runs vary a little.** A 1–2 problem difference between runs is noise, not progress.
- **The test set is small and I wrote it**, so take the numbers as a sanity check, not a benchmark.
- **The sign-in page says "Development mode".** Clerk's production setup wants a domain I own, and this student budget currently owns zero domains. Sign-in works fine, it's just honest about it.

## Built with

Next.js · TypeScript · Vercel AI SDK · Google Gemini (free tier, hence the begging above) · Neon Postgres + pgvector · Drizzle ORM · Clerk · Arcjet · Tailwind CSS · shadcn/ui · Vercel

## Where things live

```
src/lib/coach.ts             the coach: tools, prompt and settings
src/lib/hint-check.ts        the spoiler check for Hint 1
src/lib/chunk-by-heading.ts  splits articles at their headings
src/lib/search-chunks.ts     vector search
src/lib/codeforces.ts        reads and analyses Codeforces submissions
src/lib/arcjet.ts            the rate limits
src/app/api/chat/route.ts    the chat API
src/components/hint-card.tsx the hint card
scripts/load-articles.ts     chunks, embeds and saves all the articles
scripts/eval.ts              runs the 55-problem test
scripts/eval-problems.ts     the test problems
```

## Run it yourself

1. Clone and install:
   ```bash
   git clone https://github.com/HiteshBajajft9/contest-coach.git
   cd contest-coach
   npm install
   ```
2. Create `.env.local` with `DATABASE_URL` (Neon), `GOOGLE_GENERATIVE_AI_API_KEY`, `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` and `ARCJET_KEY`.
3. Turn on pgvector in Neon (`CREATE EXTENSION vector;`) and create the tables with `npx drizzle-kit migrate`.
4. Grab the articles and load them:
   ```bash
   git clone --depth 1 https://github.com/cp-algorithms/cp-algorithms.git
   npx tsx scripts/load-articles.ts
   ```
   The free Gemini tier allows about 1,000 embeddings a day, so this may take two days. If it stops, just run it again and it carries on where it left off.
5. `npm run dev`, and you're coaching. To run the test: `npx tsx scripts/eval.ts`.

## Credits

All the algorithm knowledge comes from the wonderful people at [cp-algorithms](https://cp-algorithms.com), licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Every answer links back to the sections it used, and the articles themselves aren't included in this repo. Go give them a star. ⭐
