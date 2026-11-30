# `@vinylscout/mcp`

Zero-dependency Model Context Protocol (MCP) stdio bridge for [Vinylscout](https://vinylscout.nl). Search for vinyl LPs at shops that deliver to the Netherlands, compare prices including Dutch shipping, and look up turntable specifications and compatible replacement needles.

- No API key or sign-up required
- Read-only tools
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

Use `search_vinyl` to find an album, `get_album_price_history` for daily historical prices excluding shipping, or `list_shop_albums` to browse the LPs tracked at one shop.

See the [live MCP documentation](https://vinylscout.nl/mcp#tools) for the full tool list and setup examples.

For terminal queries and scripts, use [`@vinylscout/cli`](https://www.npmjs.com/package/@vinylscout/cli).

## Links & open data

- [MCP setup and documentation](https://vinylscout.nl/mcp)
- [MCP server card](https://vinylscout.nl/.well-known/mcp/server-card.json)
- [Dutch LP Price Index](https://vinylscout.nl/lp-prijsindex) and [CSV download](https://vinylscout.nl/lp-prijsindex/csv)

## License

The package code is MIT. Vinyl and turntable price data from Vinylscout is available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit [Vinylscout (vinylscout.nl)](https://vinylscout.nl) when reusing the data.
