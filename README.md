# One Line, 2027

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22.18-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Build](https://img.shields.io/badge/build-passing-brightgreen.svg)](https://github.com/nazarakaylaa-jpg/entries-one-line-2027)
[![Entry](https://img.shields.io/badge/entry-114%20chars-blue.svg)](https://github.com/nazarakaylaa-jpg/entries-one-line-2027)

Entry for the [make.fun](https://make.fun) bounty **"One Line, 2027"**
(`u-coral-puffin-64-5894-one-line-2027-20187d89`): one sharp, bold sentence
of at most 200 characters predicting Bitcoin, gold or AI in 2027.

## The entry

> In 2027 Bitcoin passes gold's market cap, and five thousand years of metal lose to twelve words nobody wrote down.

114 characters. Specific (Bitcoin overtakes gold's market cap), bold (a ~10x
move in a year, no hedging), with a twist: five millennia of metal beaten by
a twelve-word seed phrase nobody wrote down.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

`main.ts` is a plain Node 22 TypeScript file: no dependencies, no network,
no input files. It validates the entry (1–200 characters, not whitespace
only) and writes it to `/output/entry.txt`. Two runs produce byte-identical
output.

## License

MIT — see [LICENSE](LICENSE).
