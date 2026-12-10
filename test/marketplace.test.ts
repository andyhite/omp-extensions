import { expect, test } from "bun:test";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dir, "..");
const pluginsDir = join(root, "plugins");
const catalog = await Bun.file(join(root, ".omp-plugin/marketplace.json")).json();
const entries: { name: string; source: unknown }[] = catalog.plugins;
const dirs = readdirSync(pluginsDir, { withFileTypes: true })
	.filter((d) => d.isDirectory())
	.map((d) => d.name);

// omp's naming rule for marketplace and plugin names.
const NAME = /^[A-Za-z0-9]([A-Za-z0-9.-]{0,62}[A-Za-z0-9])?$/;

test("catalog has the fields omp requires", () => {
	expect(catalog.name).toMatch(NAME);
	expect(catalog.owner?.name).toBeString();
	expect(catalog.metadata?.pluginRoot).toBe("./plugins");
	expect(entries).toBeArray();
});

test("every catalog entry is a bare-name source with a package under plugins/", async () => {
	for (const { name, source } of entries) {
		expect(name).toMatch(NAME);
		expect(source, `${name}: source`).toBe(name);
		const pkg = await Bun.file(join(pluginsDir, name, "package.json")).json();
		expect(pkg.name, `${name}: package.json name`).toBe(name);
		const exts: string[] = pkg.omp?.extensions ?? [];
		expect(exts.length, `${name}: omp.extensions`).toBeGreaterThan(0);
		for (const ext of exts) {
			expect(existsSync(join(pluginsDir, name, ext)), `${name}: ${ext} exists`).toBe(true);
		}
	}
});

test("catalog names are unique and every plugin directory is listed", () => {
	const names = entries.map((e) => e.name.toLowerCase());
	expect(new Set(names).size).toBe(names.length);
	expect(dirs.toSorted()).toEqual(entries.map((e) => e.name).toSorted());
});
