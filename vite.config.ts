import { defineConfig, type Plugin } from "vite";
import solidPlugin from "vite-plugin-solid";

function pelikirjaBundleGuard(): Plugin {
  return {
    name: "pelikirja-bundle-guard",
    generateBundle(_options, bundle) {
      const chunks = new Map<
        string,
        { isEntry: boolean; imports: string[]; modules: string[] }
      >();

      for (const [fileName, output] of Object.entries(bundle)) {
        if (output.type !== "chunk") continue;
        const normalizedModules = Object.keys(output.modules).map((id) =>
          id.replace(/\\/g, "/")
        );
        for (const modId of normalizedModules) {
          if (modId.includes("node_modules/zod/")) {
            this.error(
              `Forbidden runtime import of zod detected in bundle chunk "${fileName}": ${modId}`
            );
          }
        }
        chunks.set(fileName, {
          isEntry: output.isEntry,
          imports: output.imports,
          modules: normalizedModules,
        });
      }

      const staticReachable = new Set<string>();
      const queue: string[] = [];
      for (const [fileName, chunk] of chunks.entries()) {
        if (chunk.isEntry) {
          staticReachable.add(fileName);
          queue.push(fileName);
        }
      }

      while (queue.length > 0) {
        const currentName = queue.shift()!;
        const chunk = chunks.get(currentName);
        if (!chunk) continue;
        for (const imp of chunk.imports) {
          if (!staticReachable.has(imp)) {
            staticReachable.add(imp);
            queue.push(imp);
          }
        }
      }

      const forbiddenEntryPatterns = [
        "src/data/drills/",
        "DrillLibraryView",
        "DrillDetailView",
      ];

      for (const fileName of staticReachable) {
        const chunk = chunks.get(fileName);
        if (!chunk) continue;
        for (const modId of chunk.modules) {
          for (const pattern of forbiddenEntryPatterns) {
            if (modId.includes(pattern)) {
              this.error(
                `Drill Library module "${modId}" leaked into player entry static graph via chunk "${fileName}"`
              );
            }
          }
        }
      }
    },
  };
}

export default defineConfig({
  base: "/pelikirja/",
  plugins: [solidPlugin(), pelikirjaBundleGuard()],
});
