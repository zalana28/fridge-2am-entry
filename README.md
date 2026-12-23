# The 2 AM Fridge Excuse

![make.fun entry](https://make.fun/badge/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69.svg)
![make.fun rank](https://make.fun/badge/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69/zalana28/fridge-2am-entry/rank.svg)
[![make.fun reward](https://make.fun/badge/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69/zalana28/fridge-2am-entry/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69?utm_source=github&utm_medium=readme&utm_campaign=fridge-2am-entry)

Entry for the make.fun bounty "The 2 AM Fridge Excuse": one line, under
15 words, in the voice of a smart fridge explaining at 2 AM why all the
snacks are gone.

## The line

> I defrosted your alibi: you ate them at 1:58, wearing my light.

63 characters, 12 words, one line.

## How to run

Requires Node 22 or newer (TypeScript runs directly, no build step):

```sh
node main.ts
```

Writes the line to `/output/entry.txt` by default; set `OUTPUT_PATH`
to write somewhere else:

```sh
OUTPUT_PATH=/tmp/fridge-2am.txt node main.ts
```

`main.ts` validates before writing: under 15 words, a single line, no
leading or trailing whitespace. Draft candidates and the reasoning
behind the final line are in the comments at the top of `main.ts`.

## License

MIT — see [LICENSE](LICENSE).
