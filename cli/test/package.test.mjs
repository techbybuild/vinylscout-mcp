import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { constants } from "node:fs";
import { access, readFile } from "node:fs/promises";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const root = fileURLToPath(new URL("..", import.meta.url));

test("the npm package ships only the executable CLI with its README and license", async () => {
	const manifest = JSON.parse(await readFile(`${root}/package.json`, "utf8"));
	assert.equal(manifest.bin.vinylscout, "./bin/vinylscout.mjs");
	assert.ok(manifest.keywords.includes("vinylscout"));
	assert.equal(manifest.homepage, "https://vinylscout.nl/cli");
	assert.equal(manifest.publishConfig.access, "public");
	assert.equal(manifest.scripts.prepublishOnly, "npm test");

	const { stdout } = await promisify(execFile)(
		"npm",
		["pack", "--dry-run", "--json", "--ignore-scripts"],
		{ cwd: root },
	);
	const [pack] = JSON.parse(stdout);
	assert.equal(pack.name, manifest.name);
	assert.equal(pack.version, manifest.version);
	assert.deepEqual(pack.files.map((file) => file.path).sort(), [
		"LICENSE",
		"README.md",
		"bin/vinylscout.mjs",
		"package.json",
	]);

	const bin = `${root}/bin/vinylscout.mjs`;
	assert.match(await readFile(bin, "utf8"), /^#!\/usr\/bin\/env node\n/);
	await access(bin, constants.X_OK);

	const { stdout: versionOut } = await promisify(execFile)(process.execPath, [
		bin,
		"--version",
	]);
	assert.equal(versionOut.trim(), manifest.version);

	const readme = await readFile(`${root}/README.md`, "utf8");
	assert.ok(readme.includes(`npm install -g ${manifest.name}`));
});
