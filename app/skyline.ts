// Render the skyline once per viewport. The two strips tile independently.
type Brush = CanvasRenderingContext2D;
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}
function tower(ctx: Brush, x: number, y: number, w: number, near: boolean, random: () => number) {
  const body = near ? "#141639" : "#534886";
  ctx.fillStyle = body;
  ctx.fillRect(x, y, w, 220);
  ctx.fillRect(x + 3, y - 3, w / 2, 3);
  ctx.fillRect(x + w - 6, y - 9, 1, 10);
  ctx.fillStyle = near ? "#392e62" : "#8062ab";
  ctx.fillRect(x, y, 3, 190);
  ctx.fillStyle = "#ffac96";
  ctx.fillRect(x + w - 6, y - 10, 1, 1);
  for (let j = 5; j < 130; j += 5) {
    for (let i = 5; i < w - 2; i += 4) {
      if (random() < 0.51) continue;
      ctx.fillStyle =
        random() > 0.86 ? "#ffeab0" : random() > 0.66 ? "#ff9a86" : near ? "#423e80" : "#9677bb";
      ctx.fillRect(x + i, y + j, 2, 2);
    }
  }
}
function district(width: number, height: number, near: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!,
    rand = seeded(near ? 232 : 901);
  let x = 0;
  while (x < width) {
    const w = 10 + Math.floor(rand() * (near ? 27 : 15));
    const y = Math.round(height * (0.73 - rand() * (near ? 0.2 : 0.255)));
    tower(ctx, x, y, w, near, rand);
    x += w + Math.floor(rand() * 4);
  }
  return canvas;
}
function clouds(ctx: Brush, w: number, h: number) {
  const rand = seeded(321);
  for (let i = 0; i < w * 0.5; i++) {
    const x = Math.floor(w * rand()),
      y = Math.floor(rand() * h * 0.5);
    ctx.fillStyle = i % 5 ? "#e0bcff88" : "#fffbd5";
    ctx.fillRect(x, y, 1, 1);
    if (i % 19 === 0) {
      ctx.fillRect(x - 1, y, 3, 1);
      ctx.fillRect(x, y - 1, 1, 3);
    }
  }
  for (let i = 0; i < 28; i++) {
    const x = rand() * w,
      y = h * (0.3 + rand() * 0.24);
    ctx.fillStyle = i % 2 ? "#ffac9950" : "#8f67bb66";
    for (let j = 0; j < 10; j++)
      ctx.fillRect(
        Math.floor(x + rand() * 38),
        Math.floor(y + rand() * 6),
        Math.floor(rand() * 24) + 4,
        1,
      );
  }
}
export function scenery(ctx: Brush) {
  const { width: w, height: h } = ctx.canvas;
  const far = district(w, h, false),
    near = district(w, h, true);
  const sky = document.createElement("canvas");
  sky.width = w;
  sky.height = h;
  clouds(sky.getContext("2d")!, w, h);
  const ground = Math.round(h * 0.73);
  return (distance: number) => {
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(sky, 0, 0);
    for (const [layer, speed] of [
      [far, 0.08],
      [near, 0.27],
    ] as const) {
      const x = Math.floor(distance * speed) % w;
      ctx.drawImage(layer, -x, 0);
      ctx.drawImage(layer, w - x, 0);
    }
    ctx.fillStyle = "#0a0b23";
    ctx.fillRect(0, ground, w, h);
    ctx.fillStyle = "#ffc4a2";
    ctx.fillRect(0, ground, w, 1);
    ctx.fillStyle = "#454580";
    ctx.fillRect(0, ground + 1, w, 3);
    for (let i = -Math.floor(distance) % 19; i < w; i += 19) ctx.fillRect(i, ground + 6, 14, 1);
  };
}

const cat = [
  "      W   W ",
  "      WW WW ",
  "      WWWWW ",
  " W    WWWKWW",
  " W    WWWWWW",
  "  W  YYYYYY ",
  "   WWWWWWW  ",
  "   WWWWWWW  ",
  "   WW   WW  ",
];
export function sprite(ctx: Brush, x: number, y: number, frame: number) {
  ctx.fillStyle = "#ffd347";
  ctx.fillRect(x + 1, y + 5, 5, 1);
  ctx.fillRect(x - 1, y + 4 + frame * 2, 3, 1);
  cat.forEach((row, j) =>
    [...row].forEach((v, i) => {
      if (v === " ") return;
      ctx.fillStyle = v === "W" ? "#fffaec" : v === "Y" ? "#ffd347" : "#0b102c";
      ctx.fillRect(x + i + (j === 8 ? frame : 0), y + j, 1, 1);
    }),
  );
}
export function vent(ctx: Brush, x: number, y: number) {
  ctx.fillStyle = "#14132e";
  ctx.fillRect(x, y - 11, 10, 11);
  ctx.fillStyle = "#ff7861";
  ctx.fillRect(x - 1, y - 12, 12, 2);
  ctx.fillRect(x, y - 10, 2, 10);
  ctx.fillStyle = "#8775bc";
  for (let i = 0; i < 3; i++) ctx.fillRect(x + 4, y - 8 + i * 3, 5, 1);
}
