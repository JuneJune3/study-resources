import { cpSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const dist = "dist";

mkdirSync(join(dist, "uv"), { recursive: true });
mkdirSync(join(dist, "epoxy"), { recursive: true });
mkdirSync(join(dist, "baremux"), { recursive: true });

// Copy UV files
const uvPath = dirname(require.resolve("@titaniumnetwork-dev/ultraviolet/sw.js"));
for (const f of ["sw.js", "uv.bundle.js", "uv.config.js", "uv.handler.js"]) {
  const src = join(uvPath, f);
  if (existsSync(src)) cpSync(src, join(dist, "uv", f));
}

// Copy Epoxy files
const epoxyPath = dirname(require.resolve("@mercuryworkshop/epoxy-transport"));
cpSync(epoxyPath, join(dist, "epoxy"), { recursive: true });

// Copy BareMux files
const bmPath = dirname(require.resolve("@mercuryworkshop/bare-mux/worker.js"));
cpSync(bmPath, join(dist, "baremux"), { recursive: true });

// Copy public folder
cpSync("public", dist, { recursive: true });

console.log("Build complete → dist/");
