import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outPath = path.join(rootDir, "src", "data", "drills", "catalog.json");

const server = await createServer({
  root: rootDir,
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "silent",
});

try {
  const { DRILLS } = await server.ssrLoadModule("/src/data/drills/index.ts");
  const { projectDrillCatalog } = await server.ssrLoadModule(
    "/src/schema/drill.ts"
  );
  const catalog = projectDrillCatalog(DRILLS);
  const json = `${JSON.stringify(catalog, null, 2)}\n`;
  await writeFile(outPath, json, "utf8");
  console.log(`Synced ${catalog.length} drills to src/data/drills/catalog.json`);
} finally {
  await server.close();
}
