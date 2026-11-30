#!/usr/bin/env node
import { parseArgs } from "node:util";

const VERSION = "1.0.1";
const USER_AGENT = `@vinylscout/cli/${VERSION}`;

const HELP = `Usage: vinylscout <command> [argument] [options]

  search <query> [--limit N] [--cursor TOKEN]
  album <slug>
  deals [--min-price EUR] [--max-price EUR] [--sort discount|price|saved] [--limit N] [--cursor TOKEN]
  shops [--limit N] [--cursor TOKEN]
  price-index [--months N] [--limit N] [--cursor TOKEN]
  record-players [--q QUERY] [--max-price EUR] [--limit N] [--cursor TOKEN]
                 [--bluetooth true|false] [--preamp true|false] [--automatic true|false]
                 [--speakers true|false] [--usb true|false]
  record-player <slug>

Options:
  -h, --help     Show this help message
  -v, --version  Show the CLI version
  --sandbox      Fetch fixed test data (search and album only)

Successful commands write JSON to stdout. Errors go to stderr and exit with a nonzero status.
Documentation: https://vinylscout.nl/cli`;

const COMMANDS = {
	album: { argument: "slug", path: "albums" },
	deals: {
		options: ["min-price", "max-price", "sort", "limit", "cursor"],
		path: "deals",
	},
	"price-index": { options: ["months", "limit", "cursor"], path: "price-index" },
	"record-player": { argument: "slug", path: "record-players" },
	"record-players": {
		options: [
			"q",
			"max-price",
			"limit",
			"cursor",
			"bluetooth",
			"preamp",
			"automatic",
			"speakers",
			"usb",
		],
		path: "record-players",
	},
	search: { argument: "query", options: ["limit", "cursor"], path: "search" },
	shops: { options: ["limit", "cursor"], path: "shops" },
};

function formatError(error) {
	const message = error instanceof Error ? error.message : String(error);
	const cause = error instanceof Error ? error.cause : undefined;
	const detail =
		cause instanceof Error
			? cause.message ||
				cause.code ||
				(Array.isArray(cause.errors) ? cause.errors[0]?.message : "") ||
				""
			: typeof cause === "string"
				? cause
				: "";
	return detail && !message.includes(detail)
		? `${message} (${detail})`
		: message;
}

async function run([command, ...args]) {
	if (
		!command ||
		command === "--help" ||
		command === "-h" ||
		command === "help"
	) {
		console.log(HELP);
		return;
	}
	if (command === "--version" || command === "-v" || command === "-V") {
		console.log(VERSION);
		return;
	}
	const sep = args.indexOf("--");
	const flagArgs = sep === -1 ? args : args.slice(0, sep);
	if (flagArgs.includes("--help") || flagArgs.includes("-h")) {
		console.log(HELP);
		return;
	}
	if (!Object.hasOwn(COMMANDS, command))
		throw new Error(`Unknown command "${command}". Run vinylscout --help.`);
	const { argument, options = [], path } = COMMANDS[command];
	const { positionals, values } = parseArgs({
		allowPositionals: true,
		args,
		options: {
			...Object.fromEntries(options.map((name) => [name, { type: "string" }])),
			sandbox: { type: "boolean" },
		},
	});
	const { sandbox, ...queryOptions } = values;
	const queryValue = argument === "query" ? positionals.join(" ").trim() : "";
	if (
		(argument === "query" && !queryValue) ||
		(argument === "slug" && (positionals.length !== 1 || !positionals[0]?.trim())) ||
		(!argument && positionals.length !== 0)
	) {
		throw new Error(
			`Usage: vinylscout ${command}${argument ? ` <${argument}>` : ""}`,
		);
	}
	if (sandbox && command !== "search" && command !== "album") {
		throw new Error("The sandbox supports search and album.");
	}

	const suffix =
		argument === "slug" ? `/${encodeURIComponent(positionals[0])}` : "";
	if (argument === "slug" && !/^[a-z0-9-]+$/i.test(positionals[0])) {
		throw new Error("A slug can contain only letters, numbers and hyphens.");
	}
	const url = new URL(
		`/api/${sandbox ? "sandbox/" : ""}v1/${path}${suffix}`,
		process.env.VINYLSCOUT_BASE_URL || "https://vinylscout.nl",
	);
	if (argument === "query") url.searchParams.set("q", queryValue);
	for (const [name, value] of Object.entries(queryOptions)) {
		url.searchParams.set(name.replaceAll("-", "_"), value);
	}

	const response = await fetch(url, {
		headers: { Accept: "application/json", "User-Agent": USER_AGENT },
		signal: AbortSignal.timeout(15_000),
	});
	const data = await response.json().catch(() => null);
	if (!response.ok) {
		const code = data?.code ? ` ${data.code}` : "";
		const reason = typeof data?.error === "string" ? `: ${data.error}` : "";
		const retry = response.headers.get("Retry-After");
		throw new Error(
			`HTTP ${response.status}${code}${reason}${retry ? ` Retry-After: ${retry}` : ""}`,
		);
	}
	if (data === null)
		throw new Error("The API returned an invalid JSON response.");
	console.log(JSON.stringify(data, null, 2));
}

try {
	await run(process.argv.slice(2));
} catch (error) {
	console.error(`vinylscout: ${formatError(error)}`);
	process.exitCode = 1;
}
