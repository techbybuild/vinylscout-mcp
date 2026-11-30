# `@vinylscout/mcp`

Zero-dependency Model Context Protocol (MCP) stdio bridge for [Vinylscout](https://vinylscout.nl). Search for vinyl LPs at shops that deliver to the Netherlands, compare prices including Dutch shipping, and look up turntable specifications and compatible replacement needles.

- No API key or sign-up required
- Seven read-only tools
- Node.js 22 or later for the stdio bridge

## Connect over Streamable HTTP

Clients that support remote MCP can connect directly to `https://vinylscout.nl/api/mcp`.

```sh
claude mcp add --transport http vinylscout https://vinylscout.nl/api/mcp
```

## Connect over stdio

For clients that launch a local MCP command, add this configuration.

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

## Read-only tools

| Tool | Description |
| :--- | :--- |
| `search_vinyl` | Search vinyl LPs sold in the Netherlands by artist and/or title, returning today's lowest prices (excl. and incl. NL shipping) and canonical slugs. |
| `get_album_prices` | Get full per-shop prices (plate price, NL shipping cost, total price), EAN, and price history summary for one album slug. |
| `get_vinyl_deals` | Get today's genuine LP price drops (≥ 5% below 30-day normal price), filterable by price range and sortable by discount %, euros saved, or lowest price. |
| `list_vinyl_shops` | List all 15 tracked Dutch & EU vinyl shops with verified shipping rates to the Netherlands, free-shipping thresholds, album counts, and median LP prices. |
| `get_lp_price_index` | Get the monthly Dutch LP price index (median & mean lowest price, album count, MoM & YoY change on identical albums; CC BY 4.0). |
| `compare_record_players` | Filter and compare record players (Coolblue, bol.com, Conrad) by budget, Bluetooth, built-in preamp, automatic operation, built-in speakers, or USB. |
| `get_record_player` | Get verified specs, per-shop live prices, and the compatible replacement needle for one record player slug. |

For terminal queries and scripts, use [`@vinylscout/cli`](https://www.npmjs.com/package/@vinylscout/cli).

## Links & open data

- [MCP setup and documentation](https://vinylscout.nl/mcp)
- [MCP server card](https://vinylscout.nl/.well-known/mcp/server-card.json)
- [Dutch LP Price Index](https://vinylscout.nl/lp-prijsindex) and [CSV download](https://vinylscout.nl/lp-prijsindex/csv)

## License

The package code is MIT. Vinyl and turntable price data from Vinylscout is available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit [Vinylscout (vinylscout.nl)](https://vinylscout.nl) when reusing the data.
