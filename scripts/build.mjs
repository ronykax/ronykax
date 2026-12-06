// Builds the README images. Text is converted to paths, because GitHub
// does not load web fonts inside images.
import fs from "node:fs";
import opentype from "opentype.js";
import { ICONS, SECONDARY_OPACITY, iconPath, iconSvg } from "./icons.mjs";

const root = new URL("..", import.meta.url).pathname;
const font = opentype.loadSync(`${root}scripts/GeistPixel.ttf`);

// Geist Pixel draws on a 38-unit grid (1000 units per em). Sizes are given
// in px per font cell, so every pixel of the font lands on the screen grid.
const CELL_UNITS = 38;
const BIG = 4; // px per cell: headline
const ICON = 6; // px per cell: icons (12-cell canvas, 72px)
const SMALL = 2; // px per cell: labels
const GAP = 3 * ICON; // between an icon's live area and its label

const THEMES = {
  light: { fg: "#1f2328", muted: "#59636e" },
  dark: { fg: "#f0f6fc", muted: "#9198a1" },
};

// one hue per icon: a darker shade on light backgrounds, a lighter one on dark
const COLORS = {
  window: { light: "#2563eb", dark: "#60a5fa" }, // blue
  robot: { light: "#ea580c", dark: "#fb923c" }, // orange
  nib: { light: "#db2777", dark: "#f472b6" }, // pink
  envelope: { light: "#16a34a", dark: "#4ade80" }, // green
};

const fontSize = (cell) => (1000 * cell) / CELL_UNITS;
const textWidth = (str, cell) => font.getAdvanceWidth(str, fontSize(cell), { kerning: false });
const text = (str, x, baseline, cell, fill) =>
  `<path fill="${fill}" d="${font.getPath(str, x, baseline, fontSize(cell), { kerning: false }).toPathData(2)}"/>`;
const icon = (name, x, y, cell, mode) => {
  const fill = COLORS[name][mode];
  return `<g fill="${fill}" transform="translate(${x} ${y}) scale(${cell})">` +
    `<path opacity="${SECONDARY_OPACITY}" d="${iconPath(ICONS[name], "o")}"/><path d="${iconPath(ICONS[name])}"/></g>`;
};
const svg = (w, h, body, label) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>\n`;

// cap height is 19 cells, x-height 14, descender 6
const HEADLINE = "heyo";

const header = (t) => {
  const headBase = 19 * BIG;
  const rowTop = headBase + 8 * BIG; // baseline to icon live area: 38px
  const iconSize = 12 * ICON;
  const labelBase = rowTop + iconSize / 2 + 7 * SMALL; // x-height centered on the icon
  let x = 0; // left edge of the current icon's live area
  let row = "";
  for (const [name, label] of [["window", "apps"], ["robot", "agents"], ["nib", "design"]]) {
    row += icon(name, x - ICON, rowTop, ICON, t.mode); // icons keep one free cell on each side
    x += 10 * ICON + GAP;
    row += text(label, x - 2 * SMALL, labelBase, SMALL, t.muted);
    x += Math.ceil(textWidth(label, SMALL)) + 8 * ICON;
  }
  const width = Math.max(x - 8 * ICON, Math.ceil(textWidth(HEADLINE, BIG)));
  return svg(width, rowTop + iconSize,
    text(HEADLINE, -2 * BIG, headBase, BIG, t.fg) +
    row,
    `${HEADLINE}. apps, agents, design.`);
};

// GitHub leaves no space between the two images. The top padding makes the
// gap between the icon row and the email row match the gap under the headline.
const EMAIL_PAD = 14;

const email = (t) => {
  const iconSize = 12 * ICON;
  const base = EMAIL_PAD + iconSize / 2 + 7 * SMALL;
  const label = "biz@ronykax.com";
  const x = 10 * ICON + GAP;
  return svg(x + Math.ceil(textWidth(label, SMALL)), EMAIL_PAD + iconSize,
    icon("envelope", -ICON, EMAIL_PAD, ICON, t.mode) + text(label, x - 2 * SMALL, base, SMALL, t.fg),
    "email biz@ronykax.com");
};

for (const [mode, colors] of Object.entries(THEMES)) {
  const t = { ...colors, mode };
  fs.writeFileSync(`${root}assets/header-${mode}.svg`, header(t));
  fs.writeFileSync(`${root}assets/email-${mode}.svg`, email(t));
}
for (const [name, art] of Object.entries(ICONS)) fs.writeFileSync(`${root}icons/${name}.svg`, iconSvg(art));
console.log("built assets/ and icons/");

// GitHub and browsers cache images for a few minutes. A version query that
// changes with the image contents makes them load the new images at once.
import { createHash } from "node:crypto";
const version = createHash("sha1")
  .update(fs.readdirSync(`${root}assets`).sort().map((f) => fs.readFileSync(`${root}assets/${f}`)).join(""))
  .digest("hex").slice(0, 7);
const readme = `${root}README.md`;
fs.writeFileSync(readme, fs.readFileSync(readme, "utf8").replace(/\.svg(\?v=[0-9a-f]+)?"/g, `.svg?v=${version}"`));
