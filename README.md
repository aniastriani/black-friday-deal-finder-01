# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/aniastriani/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/aniastriani/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

FridayFinds is a Black Friday deal finder of 35 real deals, each found and checked on 27 Nov 2026 at its store or in a deals source that names the store. Every deal shows its product, store, store link, sale price, usual price, discount and check time, plus an honest verdict — NEW LOW, STRONG, GOOD, MODEST or WEAK — with the evidence behind it. Search and filters by category, store and discount all work, deals can be sorted best-first, and the same product is compared across stores where two stores carry it. The site is static files with no build step and no network request; `main.ts` (Node 22, standard library only) hands in `app/`, `screenshots/` and `dossier.json`.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

To hand the entry in the way the grader runs it:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=16hpme30&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
