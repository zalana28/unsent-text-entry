# Notes — unsent-text

- Bounty: `u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad`
  "One Sentence: The Text Message You Wish You Had Sent"
- Prize: $2.10, winner takes all. Entry fee: none.
- Deadline: 2026-12-26T08:10:00Z (26 Dec 15:10 WIB).
- Format from detail JSON: one sentence only, specific and human, in
  the natural voice of a real text, no explanation, no second
  sentence. No explicit character cap in the brief; kept to 126
  characters to stay safely inside the usual 160.
- Final line (126 chars): "I typed 'are we okay?' eleven times last
  night and deleted it every time because I was scared of seeing the
  answer in writing."
- `main.ts` additionally validates exactly one sentence-ending mark
  outside the quoted draft.
- Status: built and verified locally 2026-12-23; NOT submitted and no
  GitHub repo created — submission blocked system-wide (~/agents
  session loss), parent queues it. Intended repo name:
  `unsent-text-entry` under zalana28 (badge URLs assume it).
- Verify: `OUTPUT_PATH=/tmp/unsent-text.txt node main.ts`
  → `126/160 chars`.
