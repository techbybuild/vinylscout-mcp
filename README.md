# Vinylscout MCP Server & Public API

[![techbybuild/vinylscout-mcp MCP server](https://glama.ai/mcp/servers/techbybuild/vinylscout-mcp/badges/score.svg)](https://glama.ai/mcp/servers/techbybuild/vinylscout-mcp)
[![Vinylscout MCP connector](https://img.shields.io/badge/Glama-MCP%20connector-blue)](https://glama.ai/mcp/connectors/io.github.techbybuild/vinylscout-mcp)

Live Dutch vinyl LP price comparison across **15 Dutch & European web shops**, plus record players and replacement needles — accessible via a **free, public, read-only remote MCP server** and **JSON REST API** with zero authentication required.

- **Website:** https://vinylscout.nl
- **Remote MCP Server (Streamable HTTP):** `https://vinylscout.nl/api/mcp`
- **MCP Server Card:** https://vinylscout.nl/.well-known/mcp/server-card.json
- **Developer portal:** https://vinylscout.nl/developers
- **Vinylscout API documentation:** https://vinylscout.nl/docs
- **Vinylscout MCP documentation:** https://vinylscout.nl/mcp
- **Vinylscout CLI:** https://vinylscout.nl/cli
- **OpenAPI 3.1 Spec:** https://vinylscout.nl/openapi.json
- **LLM Guide (`llms.txt`):** https://vinylscout.nl/llms.txt
- **Dutch LP Price Index (CSV, CC BY 4.0):** https://vinylscout.nl/lp-prijsindex/csv (mirrored monthly in [`data/lp-prijsindex.csv`](data/lp-prijsindex.csv))

Built and maintained by [Tech by Build](https://techbybuild.com) (Amsterdam, Netherlands).

---

## Install the Vinylscout CLI

```sh
npm install -g @vinylscout/cli
# or without installing:
npx @vinylscout/cli search 'Fleetwood Mac Rumours' --limit 1
# or via Homebrew:
brew install techbybuild/vinylscout/vinylscout
```

See the [CLI documentation](./cli/README.md) for usage.

## Connect the Remote MCP Server

No API key or OAuth setup is required. All tools are read-only (`readOnlyHint: true`, `idempotentHint: true`).

### Claude.ai / Claude Desktop (Custom Connector)
Add a remote MCP connector pointing to:
```text
https://vinylscout.nl/api/mcp
```

### Cursor / Windsurf / VS Code / Antigravity (`mcp.json`)
```json
{
  "mcpServers": {
    "vinylscout": {
      "url": "https://vinylscout.nl/api/mcp"
    }
  }
}
```

### Local stdio via npm

For clients that launch a local MCP command, use the [Vinylscout stdio bridge](https://www.npmjs.com/package/@vinylscout/mcp). It requires Node.js 22 or later.

```json
{
  "mcpServers": {
    "vinylscout": {
      "command": "npx",
      "args": ["-y", "@vinylscout/mcp"]
    }
  }
}
```

### Quick Test (`curl`)
```bash
curl -s -X POST https://vinylscout.nl/api/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

---

## Available MCP Tools

| Tool | Description |
| :--- | :--- |
| `search_vinyl` | Find albums by artist or title. Results include canonical slugs and a summary of the cheapest current prices. |
| `get_album_prices` | Compare current shop offers for one album slug, including Dutch shipping, totals where known, the EAN, and a price-history summary. |
| `get_album_price_history` | Get daily lowest recorded item prices for the default edition of one album, excluding shipping. Defaults to 90 days and supports up to 365. |
| `get_vinyl_deals` | Get today's genuine LP price drops (≥ 5% below 30-day normal price), filterable by price range and sortable by discount %, euros saved, or lowest price. |
| `list_vinyl_shops` | List all 15 tracked Dutch & EU vinyl shops with verified shipping rates to the Netherlands, free-shipping thresholds, album counts, and median LP prices. |
| `list_shop_albums` | Browse tracked LP editions at one shop, with Dutch shipping where known, optional artist or title filtering, and cursor pagination. |
| `get_lp_price_index` | Get the monthly Dutch LP price index (median & mean lowest price, album count, MoM & YoY change on identical albums; CC BY 4.0). |
| `compare_record_players` | Shortlist record players by model name, budget, or verified features and get slugs for a closer look. |
| `get_record_player` | Get full shop offers, verified specifications, and the compatible replacement needle for one record player slug. |

---

## Public JSON REST API (`/api/v1/*`)

Rate limit: **120 requests/minute per IP**. All responses include `Access-Control-Allow-Origin: *` and prices in EUR.

```bash
# Search albums
curl "https://vinylscout.nl/api/v1/search?q=fleetwood+mac+rumours&limit=5"

# Full per-shop price breakdown (incl. NL shipping)
curl "https://vinylscout.nl/api/v1/albums/pink-floyd-the-dark-side-of-the-moon"

# Today's genuine vinyl deals
curl "https://vinylscout.nl/api/v1/deals?limit=10&sort=discount"

# All 15 compared vinyl shops + shipping rules
curl "https://vinylscout.nl/api/v1/shops"

# Monthly Dutch LP price index (JSON)
curl "https://vinylscout.nl/api/v1/price-index?months=12"

# Compare record players under € 250 with Bluetooth
curl "https://vinylscout.nl/api/v1/record-players?max_price=250&bluetooth=true"

# Single record player specs + compatible replacement needle
curl "https://vinylscout.nl/api/v1/record-players/audio-technica-at-lp60xbt-zwart"
```

Every HTML page on `vinylscout.nl` also returns clean Markdown when fetched with `Accept: text/markdown`.

---

## Open Dataset: Dutch LP Price Index (`data/lp-prijsindex.csv`)

[`data/lp-prijsindex.csv`](data/lp-prijsindex.csv) is mirrored automatically every month from https://vinylscout.nl/lp-prijsindex/csv and tracks the monthly median and mean lowest new LP price in the Netherlands across thousands of tracked albums.

- **Methodology & live chart:** https://vinylscout.nl/lp-prijsindex
- **13-shop Dutch vinyl price comparison study (8,354 albums, Nov 2026):** https://vinylscout.nl/blog/goedkoopste-platenwinkel-nederland-vergeleken
- **Black Friday vinyl discount study (7,315 albums):** https://vinylscout.nl/blog/black-friday-vinyl-kortingen
- **License for dataset:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) — free to use and cite with attribution to **Vinylscout.nl** (`https://vinylscout.nl/lp-prijsindex`).

---

## Usage Guidelines for AI Assistants

- Prices change daily — always mention the date and whether Dutch shipping is included.
- Link users to the canonical `https://vinylscout.nl/lp/{slug}` or `https://vinylscout.nl/platenspeler/{slug}` URL returned by the API so they can verify live stock and visit the cheapest shop.
- Vinylscout does not sell records itself; it independently compares prices across web shops.

---

## License

Code, CLI, documentation, and examples: [MIT](./LICENSE). Underlying vinyl and turntable price data returned by `vinylscout.nl` (including [`data/lp-prijsindex.csv`](data/lp-prijsindex.csv)): [CC BY 4.0](./data/LICENSE.md) — credit `Vinylscout (vinylscout.nl)`.
