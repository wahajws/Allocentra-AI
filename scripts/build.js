const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const src = path.join(root, "investor-platform-poc");
const out = path.join(root, "dist");

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

for (const file of ["index.html", "styles.css", "app.js", "README.md"]) {
  fs.copyFileSync(path.join(src, file), path.join(out, file));
}

console.log("Built Allocentra AI static POC to dist/");

