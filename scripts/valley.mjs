// Pixel landscape for the landing page. Regenerate with node scripts/valley.mjs.
import { writeFileSync } from "node:fs";

for (const night of [false, true]) {
  let seed = 156;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const pick = (a, b) => Math.floor(a + rand() * (b - a)),
    W = 480,
    H = 210,
    grid = Array.from({ length: H }, () => Array(W).fill(""));
  function rect(x, y, w, h, c) {
    for (let j = Math.max(0, Math.floor(y)); j < Math.min(H, Math.floor(y + h)); j++)
      for (let i = Math.max(0, Math.floor(x)); i < Math.min(W, Math.floor(x + w)); i++)
        grid[j][i] = c;
  }
  function disk(x, y, r, s, c) {
    for (let j = -s; j <= s; j++) {
      const dx = Math.round(r * Math.sqrt(1 - (j * j) / s / s));
      rect(x - dx, y + j, 2 * dx + 1, 1, c);
    }
  }
  const [cloud, edge, sun, m1, m2, m3, m4, deep, shore, water, glint, shadow, grass, leaf, tip] =
    night
      ? [
          "383044",
          "473344",
          "ffd692",
          "594156",
          "774657",
          "733c40",
          "422e3d",
          "191625",
          "201b2b",
          "3c3044",
          "bd7561",
          "282438",
          "634040",
          "a85b38",
          "ff9956",
        ]
      : [
          "ffebd2",
          "ffdab2",
          "ff9947",
          "ffd8ac",
          "ffbd81",
          "eb8b53",
          "ab5639",
          "382425",
          "542e27",
          "ffd39a",
          "fff5ca",
          "ed9455",
          "a64f26",
          "e0782c",
          "ffb834",
        ];
  if (night)
    for (let n = 0; n < 100; n++)
      rect(pick(237, 479), pick(1, 136), 1, 1, rand() > 0.72 ? "fff2c5" : "927974");
  disk(311, 94, 32, 32, sun);
  for (const [x, y, r] of [
    [239, 74, 20],
    [420, 59, 28],
    [357, 41, 11],
    [267, 98, 24],
    [401, 93, 19],
    [459, 27, 12],
    [31, 132, 20],
    [330, 109, 28],
  ]) {
    for (let j = 0; j < 9; j++) {
      const a = pick(-r, r),
        b = pick(2, 9);
      rect(x + a, y - b, b * 2, b, cloud);
    }
    rect(x - r - 8, y - 2, 2 * r + 19, 2, cloud);
    rect(x - r + 2, y, 2 * r, 1, edge);
    rect(x - r - 5, y + 4, r, 1, edge);
  }
  function terrain(pts, x) {
    let b = 1;
    while (pts[b][0] < x) b++;
    const [a, c] = pts[b - 1],
      [d, f] = pts[b];
    return Math.round(c + ((f - c) * (x - a)) / (d - a));
  }
  function pine(x, y, h, c) {
    rect(x, y - h, 1, h, c);
    for (let j = 2; j < h * 0.86; j++) {
      const w = Math.floor(j * 0.21 + rand() * 1.8 - (j % 5) * 0.24);
      rect(x - w, y - h + j, w * 2 + 1, 1, c);
    }
  }
  function ridge(pts, c, trees) {
    let v = 0;
    for (let x = 0; x < W; x++) {
      v = v * 0.88 + rand() * 1.4 - 0.7;
      const y = terrain(pts, x) + Math.round(v);
      rect(x, y, 1, H, c);
      if (trees && rand() > 0.62) pine(x, y + 1, pick(3, trees), c);
    }
  }
  ridge(
    [
      [0, 148],
      [134, 167],
      [208, 143],
      [242, 113],
      [260, 118],
      [295, 93],
      [314, 110],
      [346, 97],
      [380, 119],
      [421, 84],
      [438, 92],
      [480, 66],
    ],
    m1,
  );
  ridge(
    [
      [0, 147],
      [145, 159],
      [219, 136],
      [248, 128],
      [266, 112],
      [309, 136],
      [365, 101],
      [385, 115],
      [445, 92],
      [480, 84],
    ],
    m2,
    6,
  );
  ridge(
    [
      [0, 150],
      [112, 162],
      [213, 141],
      [238, 137],
      [251, 131],
      [290, 148],
      [323, 135],
      [339, 126],
      [380, 125],
      [435, 104],
      [480, 100],
    ],
    m3,
    9,
  );
  ridge(
    [
      [0, 150],
      [123, 170],
      [225, 146],
      [271, 152],
      [305, 167],
      [366, 137],
      [408, 146],
      [470, 103],
      [480, 106],
    ],
    m4,
    12,
  );
  for (let y = 151; y < H; y++) {
    rect(0, y, W, 1, water);
    for (let x = 0; x < W; x++) {
      const rx = Math.max(0, Math.min(479, x + pick(-5, 6))),
        col = grid[150 - Math.floor((y - 151) * 0.56)][rx];
      if (col === m4 || col === m3) rect(x, y, 1, 1, rand() < 0.13 ? water : shadow);
    }
    for (let j = 0; j < 9; j++) rect(pick(0, W), y, pick(2, 20), 1, rand() > 0.64 ? glint : water);
    rect(308 + pick(-14, 6), y, pick(6, 33), 1, glint);
  }
  for (const [x, y] of [
    [279, 51, 1],
    [290, 45, 1],
    [295, 56, 1],
    [395, 70, 1],
    [404, 64, 1],
    [247, 100, 1],
  ]) {
    rect(x - 3, y, 2, 1, m4);
    rect(x - 1, y + 1, 2, 1, m4);
    rect(x + 1, y, 1, 1, m4);
    rect(x + 2, y - 1, 2, 1, m4);
  }
  for (const x of [0, 6, 17, 35, 45, 62, 451, 461, 473, 482])
    pine(x, x < 100 ? 190 : 167, x < 100 ? pick(26, 55) : pick(57, 103), shore);
  for (const x of [4, 26, 466, 479]) pine(x, 187, x < 80 ? pick(35, 61) : pick(80, 118), deep);
  const bank = [
    [0, 168],
    [61, 178],
    [90, 193],
    [145, 201],
    [188, 214],
    [242, 214],
    [280, 205],
    [310, 202],
    [329, 193],
    [331, 185],
    [356, 173],
    [393, 170],
    [420, 163],
    [446, 162],
    [480, 141],
  ];
  for (let x = 0; x < W; x++) {
    const y = terrain(bank, x) + pick(-1, 2);
    rect(x, y, 1, 80, deep);
    rect(x, y, 1, pick(3, 15), shore);
    rect(x, y, 1, pick(1, 5), grass);
    for (let n = 0; n < 4; n++)
      rect(x, y + pick(1, 25), pick(1, 6), 1, rand() > 0.4 ? shore : grass);
    if (x < 329 || x > 421) {
      const h = pick(1, 9);
      rect(x, y - h, 1, h, leaf);
      if (rand() < 0.24) rect(x, y - h - 2, 2, 2, tip);
    }
  }
  for (const x of [12, 38, 59, 74, 98, 316, 424, 432, 454, 469]) {
    const y = terrain(bank, x),
      h = pick(10, 23);
    rect(x, y - h, 1, h, shore);
    rect(x - 1, y - h - 6, 2, 7, grass);
    for (let n = 0; n < 9; n++) rect(x + n, y - n * 1.4, 2, 2, leaf);
  }
  function capy(x, y, s) {
    const outline = "462526",
      light = "ffd074",
      fur = "ff8a31",
      rust = "d3541e",
      chest = "993d22",
      nose = "6e3627";
    const stamp = (a, b, w, h, c) => rect(x + a * s, y + b * s, w * s, h * s, c);
    const shape = (c, rows) => {
      for (const r of rows) stamp(...r, c);
    };
    shape(outline, [
      [2, 6, 3, 9],
      [4, 3, 13, 14],
      [7, 2, 9, 2],
      [13, 1, 3, 4],
      [15, 2, 2, 3],
      [16, 5, 3, 16],
      [18, 8, 6, 14],
      [22, 9, 4, 13],
      [25, 11, 3, 11],
      [27, 14, 3, 8],
      [29, 16, 2, 5],
      [28, 21, 2, 2],
      [9, 16, 8, 7],
      [7, 20, 3, 3],
      [0, 8, 3, 6],
      [1, 13, 6, 2],
      [5, 15, 6, 2],
      [8, 16, 4, 2],
      [13, 19, 16, 4],
    ]);
    shape(fur, [
      [3, 7, 14, 8],
      [5, 4, 11, 12],
      [7, 3, 7, 2],
      [16, 6, 2, 13],
      [15, 9, 8, 10],
      [20, 10, 5, 11],
      [23, 12, 4, 9],
      [24, 15, 5, 6],
      [26, 17, 4, 3],
      [10, 13, 7, 8],
      [8, 21, 20, 1],
      [2, 9, 4, 5],
    ]);
    shape(light, [
      [5, 4, 4, 1],
      [7, 3, 6, 1],
      [3, 7, 2, 1],
      [9, 15, 2, 2],
      [10, 17, 2, 3],
      [18, 9, 4, 1],
      [22, 10, 2, 1],
      [24, 12, 2, 1],
    ]);
    shape(rust, [
      [14, 2, 1, 2],
      [15, 3, 1, 2],
      [15, 8, 2, 4],
      [13, 11, 4, 3],
      [12, 13, 5, 5],
      [16, 16, 4, 5],
      [20, 19, 9, 3],
      [27, 15, 2, 4],
      [25, 17, 3, 2],
      [22, 16, 3, 1],
      [28, 17, 2, 3],
      [8, 21, 9, 1],
      [6, 14, 8, 2],
    ]);
    shape(chest, [
      [13, 15, 3, 3],
      [13, 18, 2, 4],
      [18, 20, 2, 2],
      [20, 21, 9, 1],
      [26, 20, 3, 1],
      [25, 13, 1, 1],
      [15, 4, 1, 1],
    ]);
    shape(nose, [
      [1, 9, 5, 5],
      [3, 8, 4, 5],
      [5, 10, 3, 4],
      [5, 14, 5, 1],
    ]);
    shape(outline, [
      [1, 8, 3, 2],
      [2, 12, 3, 1],
      [5, 11, 1, 1],
      [8, 8, 3, 1],
      [10, 7, 1, 1],
      [15, 19, 1, 3],
      [21, 20, 1, 2],
      [22, 19, 3, 1],
    ]);
  }
  capy(366, 126, 2);
  capy(334, 159, 1);
  rect(384, 119, 3, 12, deep);
  rect(381, 119, 6, 3, "627444");
  rect(379, 117, 5, 3, "86974a");
  disk(385, 125, 6, 5, "de4d11");
  disk(384, 124, 5, 4, "ff7306");
  rect(381, 122, 3, 2, "ffcc53");
  for (const x of [348, 367, 402, 413, 429]) {
    const y = terrain(bank, x);
    for (let j = 0; j < 8; j++)
      rect(x + pick(-5, 5), y - pick(1, 5), 1, pick(3, 7), rand() < 0.6 ? leaf : grass);
  }
  const paths = {};
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; ) {
      const c = grid[y][x];
      let j = x + 1;
      while (j < W && grid[y][j] === c) j++;
      if (c) paths[c] = `${paths[c] || ""}M${x} ${y}h${j - x}v1H${x}Z`;
      x = j;
    }
  writeFileSync(
    `public/valley-${night ? "night" : "day"}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 210" shape-rendering="crispEdges">${Object.entries(
      paths,
    )
      .map(([c, d]) => `<path fill="#${c}" d="${d}"/>`)
      .join("")}</svg>`,
  );
}
