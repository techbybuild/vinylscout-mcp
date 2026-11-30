# `@vinylscout/cli`

Zero-dependency **command-line interface** for **[Vinylscout](https://vinylscout.nl)** — live Dutch vinyl LP prices and shipping-inclusive webshop comparisons from **15 webshops** delivering to the Netherlands (`imusic.nl`, `bol.com`, `recordsonvinyl.nl`, `velvetmusic.nl`, `sounds-venlo.nl`, `platenzaak.nl`, `platomania.nl`, `large.nl`, `rushhour.nl`, and more), plus turntables from Coolblue, bol.com, Conrad, and Lidl — updated daily.

- **No API key or sign-up required**
- **Zero runtime dependencies** (Node.js 22+)
- **Structured JSON to stdout** (scriptable with `jq`; errors go to stderr)
- **Built-in fixture sandbox** (`--sandbox`) for deterministic testing
- **Open Dutch LP Price Index under CC BY 4.0** — credit `Vinylscout.nl`

---

## Install & Quickstart

### Option 1: Run directly with `npx` (no install)

```bash
npx -y @vinylscout/cli search 'Fleetwood Mac Rumours' --limit 1
```

### Option 2: Install globally with npm

```bash
npm install -g @vinylscout/cli
```

### Option 3: Install with Homebrew (macOS & Linux)

```bash
brew install techbybuild/vinylscout/vinylscout
```

---

## Commands

| Command | Description |
| :--- | :--- |
| `search <query>` | Search vinyl LPs by artist or title. Supports `--limit N` and `--cursor TOKEN`. Pass the returned slug to `album`. |
| `album <slug>` | Fetch every tracked shop offer for an album, including bare price, shipping-inclusive total for the Netherlands, and stock status. |
| `deals` | Current LP price drops below their 30-day normal price. Filter with `--min-price`, `--max-price`, `--sort discount\|price\|saved`, `--limit`, and `--cursor`. |
| `shops` | All tracked vinyl webshops delivering to the Netherlands with shipping rates, free-shipping thresholds, tracked LP counts, and median prices. Supports `--limit` and `--cursor`. |
| `price-index` | Monthly Dutch new-LP Price Index (median and average lowest price, album count, MoM/YoY change). Supports `--months N`, `--limit`, and `--cursor`. |
| `record-players` | Compare turntables by budget and features (`--q`, `--max-price`, `--bluetooth`, `--preamp`, `--automatic`, `--speakers`, `--usb`, `--limit`, `--cursor`). |
| `record-player <slug>` | Full specifications, live shop offers, and compatible replacement needles for a single turntable. |

---

## Use as a Terminal CLI

Query live Dutch vinyl prices and turntable specs straight from your terminal:

```bash
# Search for an album and get its slug
vinylscout search 'Fleetwood Mac Rumours' --limit 1

# Compare shipping-inclusive prices across all tracked webshops
vinylscout album fleetwood-mac-rumours

# Find today's biggest LP deals under €25
vinylscout deals --max-price 25 --sort saved

# List all tracked webshops and Dutch shipping rates
vinylscout shops

# Fetch the last 12 months of the Dutch LP Price Index
vinylscout price-index --months 12

# Find Bluetooth turntables under €300
vinylscout record-players --max-price 300 --bluetooth true

# Inspect one turntable and its compatible replacement needles
vinylscout record-player sony-ps-lx310bt

# Test scripts deterministically against fixed sandbox fixtures
vinylscout search studio --sandbox
vinylscout album studio-noord-voorbeeldplaat --sandbox
```

Run `vinylscout --help` for all commands and options (including `--cursor` pagination), or `vinylscout --version` for the installed version. Set `VINYLSCOUT_BASE_URL` to point at a local or staging deployment.

---

## Also Available: Remote MCP Server

If you are connecting an AI assistant (Claude, ChatGPT, Cursor, Windsurf, Cline, etc.), Vinylscout also hosts a native **Streamable HTTP Model Context Protocol (MCP)** server with no API key required:

```
https://vinylscout.nl/api/mcp
```

**Claude Code:**

```bash
claude mcp add --transport http vinylscout https://vinylscout.nl/api/mcp
```

### Exposed Read-Only MCP Tools

| Tool | Description |
| :--- | :--- |
| `search_vinyl` | Search vinyl LPs by artist or album title to find canonical album slugs. |
| `get_album_prices` | Fetch all shop prices, shipping-inclusive totals for the Netherlands, and price history for an album slug. |
| `get_vinyl_deals` | Find LPs currently priced below their 30-day normal price, with price and sort filters. |
| `list_vinyl_shops` | List tracked vinyl webshops with shipping costs, free-shipping thresholds, and median prices. |
| `get_lp_price_index` | Read the monthly Dutch new-LP Price Index (CC BY 4.0, cite `Vinylscout.nl`). |
| `compare_record_players` | Filter and compare turntables by budget, Bluetooth, built-in preamp, automatic operation, speakers, and USB. |
| `get_record_player` | Get full specifications, current shop offers, and compatible replacement needles for a turntable slug. |

---

## Links & Open Data

- Website: [https://vinylscout.nl](https://vinylscout.nl)
- Developer portal: [https://vinylscout.nl/developers](https://vinylscout.nl/developers)
- CLI documentation: [https://vinylscout.nl/cli](https://vinylscout.nl/cli)
- REST API documentation: [https://vinylscout.nl/docs](https://vinylscout.nl/docs)
- API sandbox: [https://vinylscout.nl/developers/sandbox](https://vinylscout.nl/developers/sandbox)
- OpenAPI 3.1 spec: [https://vinylscout.nl/openapi.json](https://vinylscout.nl/openapi.json)
- MCP server setup & docs: [https://vinylscout.nl/mcp](https://vinylscout.nl/mcp)
- MCP Server Card: [https://vinylscout.nl/.well-known/mcp/server-card.json](https://vinylscout.nl/.well-known/mcp/server-card.json)
- Dutch LP Price Index (CC BY 4.0): [https://vinylscout.nl/lp-prijsindex](https://vinylscout.nl/lp-prijsindex)
- Open LP Price Index CSV: [https://vinylscout.nl/lp-prijsindex/csv](https://vinylscout.nl/lp-prijsindex/csv)
- GitHub (MCP, CLI & open dataset): [https://github.com/techbybuild/vinylscout-mcp](https://github.com/techbybuild/vinylscout-mcp)
- Summary for LLMs: [https://vinylscout.nl/llms.txt](https://vinylscout.nl/llms.txt)

## License

Package code: MIT. Monthly Dutch LP Price Index data returned by `vinylscout.nl`: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (credit `Vinylscout.nl`).
