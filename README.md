# Agent Cost Steroid

![Agent Cost Steroid](assets/hero.svg)

**Most agent requests don't need your most expensive model.**

> Proof: route tasks to the cheapest good-enough model and model token, cost and budget impact before you change production routing.
> **Try it: open `index.html`, load the sample traffic, compare the bill.**

## Problem
Sending every agent request to the biggest model is simple — and quietly expensive. Most requests are easy; only some need the premium model.

## Result
A local-first cost router in one HTML file. Paste a typical prompt to estimate input tokens, set expected output tokens, daily volume, quality floor, latency ceiling, context need and per-request budget, then get models ranked by cheapest, fastest, highest quality or a balanced value score — with monthly projection and savings versus the priciest eligible model. Models are fully editable and persist in `localStorage`; export/import JSON to share a price book.

## Try it
1. Open `index.html` in any modern browser (no server, no account).
2. Paste a real prompt, set your daily volume, and switch strategies.
3. Replace the example models with your providers' current prices and your own quality ratings.

## Honest limits
Seed prices are illustrative examples, not live provider pricing — always check the provider's current price page. Token estimation is a chars/words heuristic, not a real tokenizer. Quality scores are yours to assign from your own evals (pair this with Agent Eval Steroid).

## Tests
```bash
node tests/test.js
```

## Privacy
No network calls, no CDN, no tracking. Everything stays in your browser.
