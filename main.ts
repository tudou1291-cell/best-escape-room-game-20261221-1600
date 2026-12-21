import { copyFileSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
mkdirSync(join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
copyFileSync(join(root, "game", "index.html"), join(out, "game", "index.html"));
const shots = readdirSync(join(root, "screenshots")).filter((f) => /\.(png|jpe?g)$/i.test(f)).sort();
for (const s of shots) copyFileSync(join(root, "screenshots", s), join(out, "screenshots", s));
const dossier = {
  title: "The Black Lake House",
  summary: "Single-file Chinese point-and-click escape room: five rooms (study, library, laboratory, hall, front door), eight chained puzzles, inventory, objective bar, clue notebook, contextual hints, timer, scoring and S/A/B rating, rain ambience and WebAudio effects. Touch and keyboard, no network or dependencies.",
  play: "game/index.html",
  screenshots: shots.map((s) => "screenshots/" + s),
  controls: "Click/tap hotspots and inventory items; arrow keys switch rooms, Esc exits close-ups, H for a hint.",
};
writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2));
console.log("Black Lake House dossier written to", out);
