// 10 by 8 pixel pictures. # is gold, o is purple, w is white, g is green, r is red.
const COLORS = { "#": "#ffcd4a", o: "#9d78f0", w: "#f3eeff", g: "#5fc98e", r: "#ff7d6e" };
const ART = {
  platformer: ["...##.....", "...##.....", "..####....", "...##...w.", "..#..#....", ".......ooo", "oooo...ooo", "oooo......"],
  "top-down-shooter": ["....##....", "....##....", "...####...", "..######..", "..##..##..", "..........", ".w..r..w..", "...rrr...."],
  "survivors-like": ["r..r..r..r", "..........", "r...##...r", "...####...", "r...##...r", "...#..#...", "..........", "r..r..r..r"],
  roguelike: ["oooooooooo", "o..o.....o", "o#.o..r..o", "o..oo.oooo", "o......o.o", "oooo.....o", "o.....w..o", "oooooooooo"],
  "turn-based-rpg": [".......ww.", "......ww..", ".....ww...", "#...ww....", ".#.ww.....", "..##......", ".##.#.....", "##........"],
  tactics: ["oo..oo..oo", "oo.#oo..oo", "..oo##oo..", "..oo..oo..", "oo..oo.roo", "oo..oo..oo", "..oo..oo..", "..oo..oo.."],
  "tower-defense": [".#.##.##..", ".#######..", "..#####...", "..##o##...", "..#####.r.", "..#####...", ".#######.r", ".#######.."],
  rts: ["#.........", "####......", "######..##", "####....#.", "#......###", "#..o....#.", "#.ooo..#.#", "#..o......"],
  idle: ["...####...", "..######..", ".###ww###.", ".##w####..", ".###ww###.", ".####w##..", "..#ww###..", "...####..."],
  "card-game": [".oooo.....", ".ooww####.", ".oow#ww##.", ".oooo####.", ".oooo####.", ".ooo####..", "....##w#..", "....####.."],
  "puzzle-match-3": ["##.oo.rr..", "##.oo.rr..", "..........", "oo.##.gg..", "oo.##.gg..", "..........", "rr.##.oo..", "rr.##.oo.."],
  "city-builder-factory": ["...##.....", "...##..oo.", ".####..oo.", ".#w##.ooo.", ".####.owo.", ".#w##.ooo.", ".####.owo.", "gggggggggg"],
  "voxel-survival": ["gggggggg..", "gggggggg..", "g#gg#ggg..", "########..", "##o#####..", "#####o##..", "#o######..", "########.."],
  "visual-novel": [".########.", "##########", "##w##w##w#", "##########", ".########.", "..###.....", "..##......", "..#......."],
  fps: ["....##....", "....##....", "..........", "##..rr..##", "##..rr..##", "..........", "....##....", "....##...."],
  racing: ["..........", "...####...", "..#ww#w#..", ".########.", "##########", "##########", ".oo....oo.", ".oo....oo."],
  fighting: [".##....rr.", ".##....rr.", "..........", "####..rrrr", "####wwrrrr", ".##....rr.", ".##....rr.", "#..#..r..r"],
  "online-multiplayer": ["###....ooo", "#w#....owo", "###....ooo", "..#....o..", "...w..w...", "....ww....", "...gggg...", "...gggg..."],
};

export function icon(name) {
  const rows = ART[name];
  if (!rows) throw new Error(`tools/icons.mjs: no picture for ${name}`);
  let rects = "";
  rows.forEach((row, y) => {
    if (row.length !== 10) throw new Error(`tools/icons.mjs: row ${y} of ${name} is not 10 wide`);
    for (const { 0: run, index } of row.matchAll(/(.)\1*/g))
      if (run[0] !== ".") rects += `<rect x="${index}" y="${y}" width="${run.length}" height="1" fill="${COLORS[run[0]]}"/>`;
  });
  return `<svg class="icon" viewBox="0 0 10 8" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
}
