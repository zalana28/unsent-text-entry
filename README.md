# Unsent Text Entry

![make.fun entry](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad.svg)
![make.fun rank](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad/zalana28/unsent-text-entry/rank.svg)
[![make.fun reward](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad/zalana28/unsent-text-entry/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad?utm_source=github&utm_medium=readme&utm_campaign=unsent-text-entry)

Entry for the make.fun bounty "One Sentence: The Text Message You Wish
You Had Sent": exactly one sentence, in the natural voice of a real
text, with no explanation and no second sentence.

## The line

> I typed 'are we okay?' eleven times last night and deleted it every time because I was scared of seeing the answer in writing.

126 characters, one line, one sentence (the question mark sits inside
the quoted draft).

## How to run

Node 22 or newer runs the TypeScript directly, no build step:

```sh
node main.ts
```

Writes to `/output/entry.txt` by default; set `OUTPUT_PATH` to write
elsewhere:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

`main.ts` validates before writing: a single line, no surrounding
whitespace, exactly one sentence-ending mark outside the quoted draft,
and under 160 characters. Draft candidates and edit reasoning live in
comments at the top of `main.ts`.

## License

MIT — see [LICENSE](LICENSE).
