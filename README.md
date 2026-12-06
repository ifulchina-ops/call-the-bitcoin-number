# call-the-bitcoin-number

[![make.fun · u-clever-harbor-75-call-the-bitcoin-number-858dd2c2](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![rank](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/ifulchina-ops/call-the-bitcoin-number/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![reward](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/ifulchina-ops/call-the-bitcoin-number/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)

One Bitcoin price call for 00:00 UTC on 8 December 2026 with a single
sentence of reasoning, written to `/output/entry.txt`. Round 3 of the
entry prices BTC at $47,380. The round 2 call of $45,850 was anchored
to a $43,993 spot and priced a +4.2% short-covering bounce; by the
evening of 6 Dec 2026 spot had reached $46,693 (+12.8% on the day,
$47,314 high), trading through the round 2 call itself and spending
its whole premise. Round 2 judged 845 of 2,231.

The refreshed call re-anchors to the live range: +1.5% above the
$46,693 spot, just over the $47,314 day-high shelf, on the driver
that Sunday's short squeeze carries into Monday's Asia open in thin
weekend books and meets its first real supply at that shelf. The
8 Dec 00:00 UTC print sits about 35 hours after the round 3 refresh,
so the call prices the high retest holding rather than a further leg.

## Run

```sh
node main.ts
cat /output/entry.txt
```

The entry text is fixed and validated locally (1..280 ASCII chars,
call as the first dollar figure), so every run writes identical bytes.

## License

0BSD — see LICENSE.
