# @vinylscout/cli

Official CLI for the public [Vinylscout API](https://vinylscout.nl/docs) — read Dutch vinyl LP prices, deals, webshops, the LP price index and turntables from your terminal. Writes JSON to stdout and errors to stderr. No API key is required.

## Install

Requires Node.js 22 or later.

```sh
npm install -g @vinylscout/cli
```

Or run without installing:

```sh
npx @vinylscout/cli search 'Fleetwood Mac Rumours' --limit 1
```

On macOS or Linux you can also install via Homebrew:

```sh
brew install techbybuild/vinylscout/vinylscout
```

## Usage

```sh
vinylscout search 'Fleetwood Mac Rumours' --limit 1
vinylscout deals --max-price 25 --sort saved
vinylscout shops
vinylscout price-index --months 12
vinylscout record-players --max-price 300 --bluetooth true
vinylscout search studio --sandbox
```

Run `vinylscout --help` for all commands and options (including `--cursor` for pagination) or `vinylscout --version` for the installed version.

For testing against a local deployment, set `VINYLSCOUT_BASE_URL` to its origin.

Licensed under the MIT License.
