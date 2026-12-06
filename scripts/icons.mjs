import fs from "node:fs";
export const ICONS = {
  window: `
............
............
..########..
.#.#.######.
.##########.
.#oooooooo#.
.#oooooooo#.
.#oooooooo#.
.#oooooooo#.
..########..
............
............`,
  robot: `
............
.....##.....
..########..
.#oooooooo#.
.#o##oo##o#.
##o##oo##o##
##oooooooo##
.#oo####oo#.
.#oooooooo#.
..########..
............
............`,
  pencil: `
............
........##..
.......#oo#.
......####..
.....#oo#...
....#oo#....
...#oo#.....
..#oo#......
..#o#.......
..##........
.#..........
............`,
  envelope: `
............
............
............
..########..
.##oooooo##.
.#o#oooo#o#.
.#oo#oo#oo#.
.#ooo##ooo#.
.#oooooooo#.
..########..
............
............`,
};
// "#" is the primary tone, "o" the secondary tone (the body)
export const SECONDARY_OPACITY = 0.4;

// one rect per horizontal run of cells of the given kind
export function iconPath(art, kind = "#") {
  const rows = art.trim().split("\n");
  let d = "";
  rows.forEach((r, y) => {
    for (let x = 0; x < r.length; ) {
      if (r[x] !== kind) { x++; continue; }
      let e = x; while (r[e] === kind) e++;
      d += `M${x} ${y}h${e - x}v1h-${e - x}z`;
      x = e;
    }
  });
  return d;
}
export const iconSvg = (art) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" width="48" height="48" fill="currentColor" shape-rendering="crispEdges"><path opacity="${SECONDARY_OPACITY}" d="${iconPath(art, "o")}"/><path d="${iconPath(art)}"/></svg>\n`;
