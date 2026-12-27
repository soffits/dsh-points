# Changelog

## 0.1.3

- Runs on DSH 0.4 as well: `engines.dsh` now ends below 0.5.0 (it ended below 0.4.0, which made DSH 0.4 refuse the plugin). Checked on 0.4.0-rc.1.

## 0.1.2

- Runs on DeepSeek Harness 0.3 as well as 0.2: the supported range now ends below 0.4.0 instead of 0.3.0. Nothing else changed.

## 0.1.1

- On a phone the dialog's two buttons share the width of the dialog, so a longer label stays on one line.

## 0.1.0

- First release: the `points` Host service (`ticketFor`, `use`) other plugins call at the moment of an action, and `ctx.points.offer()` in the Web UI, a DSH dialog with the price, the person's points and what is left after, which buys through the configured ledger command. English and French.
