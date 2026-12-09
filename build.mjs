import { cpSync, mkdirSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";

mkdirSync(join(dist, "uv"), { recursive: true });
mkdirSync(join(dist, "epoxy"), { recursive: true });
mkdirSync(join(dist, "baremux"), { recursive: true });

// Copy UV files - look directly in the package directory
const uvBase = join("node_modules", "@titaniumnetwork-dev", "ultraviolet", "dist");
const uvAlt = join("node_modules", "@titaniumnetwork-dev", "ultraviolet", "lib");
const uvRoot = existsSync(uvBase) ? uvBase : existsSync(uvAlt) ? uvAlt : join("node_modules", "@titaniumnetwork-dev", "ultraviolet");

for (const f of ["sw.js", "uv.bundle.js", "uv.config.js", "uv.handler.js", "uv.sw.js", "uv.client.js"]) {
  // Check dist/, lib/, and package root
  for (const dir of [uvBase, uvAlt, join("node_modules", "@titaniumnetwork-dev", "ultraviolet")]) {
    const src = join(dir, f);
    if (existsSync(src)) {
      cpSync(src, join(dist, "uv", f));
      console.log(`  UV: ${f} from ${dir}`);
      break;
    }
  }
}

// Copy Epoxy files
const epoxyBase = join("node_modules", "@mercuryworkshop", "epoxy-transport", "dist");
const epoxyAlt = join("node_modules", "@mercuryworkshop", "epoxy-transport");
const epoxyDir = existsSync(epoxyBase) ? epoxyBase : epoxyAlt;
if (existsSync(epoxyDir)) {
  cpSync(epoxyDir, join(dist, "epoxy"), { recursive: true });
  console.log(`  Epoxy: copied from ${epoxyDir}`);
}

// Copy BareMux files
const bmBase = join("node_modules", "@mercuryworkshop", "bare-mux", "dist");
const bmAlt = join("node_modules", "@mercuryworkshop", "bare-mux");
const bmDir = existsSync(bmBase) ? bmBase : bmAlt;
if (existsSync(bmDir)) {
  cpSync(bmDir, join(dist, "baremux"), { recursive: true });
  console.log(`  BareMux: copied from ${bmDir}`);
}

// Copy public folder
cpSync("public", dist, { recursive: true });

console.log("Build complete → dist/");
