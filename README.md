# VexloreBot

Telegram bot for multi-chain token and wallet analysis. Paste a Solana contract address, EVM address, Tron address, or `.sol` / `.sns` name and receive a structured report covering original vs vamp status, bundle detection, holder distribution, developer history, and narrative signals.

**Live bot:** [@VexloreBOT](https://t.me/VexloreBOT)

## Architecture

- Entry point: `index.js` (single large CommonJS module using grammY).
- Image generation via `@napi-rs/canvas`.
- Optional HTTP server (Express) for health or callbacks.
- External data sources: Solana Tracker, Pump.fun, Dexscreener, GeckoTerminal, Blockscout, GitHub API, X/Twitter API, SNS resolvers.
- Persistence: optional volume mount (`DATA_DIR` or Railway volume).

## Limitations

- Monolithic entry point; modularization is ongoing.
- Rate limits and data quality depend on third-party APIs.
- Educational / research tool. Not financial advice. No guarantees of accuracy.
- AI features (`/ask`) require optional API keys.
- Core free checks may be incomplete without keys.

## Quick start

```bash
git clone https://github.com/robinnnn0101-ship-it/VexloreBot.git
cd VexloreBot
npm install
export BOT_TOKEN="your_telegram_bot_token"
node index.js
```

Set additional environment variables as needed (see below).

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `BOT_TOKEN` | Yes | Telegram bot token |
| `SOLANA_TRACKER_KEY` | Recommended | Solana Tracker API key |
| `X_BEARER` | Optional | X (Twitter) Bearer token |
| `GITHUB_TOKEN` | Optional | GitHub token for repo scans |
| `XAI_API_KEY` / `GROK_API_KEY` | Optional | xAI key for `/ask` |
| `OPENAI_API_KEY` | Optional | OpenAI key |
| `DATA_DIR` | Optional | Persistent storage path |

## Commands (selected)

- Paste CA or address: full scan
- `/vamp <CA>`: original vs vampire check
- `/bundle <CA>`: launch clusters
- `/wallet <address>`: holder strength + trade history
- `/compare CA1 CA2`: side-by-side
- `/ask <question>`: AI query (keys required)

Full list available via `/help` in the bot.

## Development

- Tests: `npm test` (currently minimal; expand in `tests/`).
- CI: GitHub Actions on push/PR.
- Contributions: see `CONTRIBUTING.md`.
- Security: see `SECURITY.md`.

## Disclaimer

Research and educational use only. Always verify data independently. No warranty.
