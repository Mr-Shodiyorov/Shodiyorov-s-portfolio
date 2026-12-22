// Each contour keeps its index and winding from the opening slit to the last
// sheet of paper. Interpolate neighbouring poses instead of crossfading scenes.
const tau = 2 * Math.PI;
const { sin, cos } = Math;
const smooth = (a: number, b: number, v: number) => {
  const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
const box = (v: number) => Math.sign(v) * Math.abs(v) ** 0.19;
const ridges = Array.from({ length: 161 }, (_, i) => {
  const u = (i / 160) * 1.24 - 0.62;
  return [8, 16, 29, 9].map((n) => [sin(n * u), cos(n * u)]);
});
const points = Array.from({ length: 161 }, (_, i) => {
  const u = i / 160,
    a = tau * u;
  return {
    u,
    x: cos(a),
    y: sin(a),
    bx: box(cos(a)),
    by: box(sin(a)),
    s: sin(3 * a),
    c: cos(3 * a),
  };
});

export function contours(root: HTMLElement) {
  const canvas = root.querySelector("canvas")!;
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  let w = 0,
    h = 0,
    frame = 0,
    visible = false,
    clock = 0,
    last = 0,
    lastCue = -1;
  let x = 0,
    y = 0,
    px = 0,
    py = 0,
    energy = 0;
  const film = { cue: 0 };
  // Sample actual RAF intervals, not the deliberately throttled idle draw rate.
  // Fade every second contour out under load without moving the remaining paths.
  let previousTick = 0,
    mean = 16.67,
    detail = 1,
    targetDetail = 1;
  function resolution() {
    const budget = Math.sqrt(1650000 / Math.max(1, w * h));
    const dpr =
      Math.min(1.35, devicePixelRatio, budget) * (targetDetail ? 1 : 0.78);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  const pointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    px = e.clientX / innerWidth - 0.5;
    py = e.clientY / innerHeight - 0.5;
  };
  const reset = () => {
    px = py = 0;
  };
  const impulse = () => {
    energy = 1;
  };
  const resize = new ResizeObserver(([entry]) => {
    w = entry.contentRect.width;
    h = entry.contentRect.height;
    resolution();
  });
  function draw(now: number) {
    frame = 0;
    if (!ctx || !visible || document.hidden) return;
    const t = film.cue;
    if (t < 2 || t >= 54) {
      ctx.clearRect(0, 0, w, h);
      return;
    }
    frame = requestAnimationFrame(draw);
    if (previousTick && now - previousTick < 125) {
      mean += (now - previousTick - mean) * 0.075;
      if (mean > 28 && targetDetail === 1) {
        targetDetail = 0;
        resolution();
      } else if (mean < 18 && targetDetail === 0) {
        targetDetail = 1;
        resolution();
      }
    }
    previousTick = now;
    // Keep idle movement economical, drawing every frame during scrubbing.
    if (t === lastCue && now - last < 31) return;
    const dt = Math.min(50, now - last) * 0.001;
    detail +=
      Math.sign(targetDetail - detail) *
      Math.min(Math.abs(targetDetail - detail), dt * 1.7);
    clock += dt;
    last = now;
    lastCue = t;
    x += (px - x) * dt * 4;
    y += (py - y) * dt * 4;
    energy *= Math.exp(-dt * 2.8);
    ctx.clearRect(0, 0, w, h);
    const slim = w / h < 1.08,
      count = w < 760 ? 30 : 50;
    const size = Math.min(w * (slim ? 0.73 : 0.385), h * (slim ? 0.49 : 0.57));
    const mountain = smooth(10, 20, t);
    const iris = smooth(30, 41, t);
    const tunnel = smooth(52, 61, t);
    const print = smooth(71, 82, t);
    const close = smooth(91, 98, t);
    const alive = smooth(2, 7, t) * (1 - close);
    const zoom = smooth(10, 16, t) - smooth(16, 22, t);
    const focus = smooth(33, 42, t) - smooth(51, 57, t);
    const cx = w * (0.5 + focus * (slim ? 0 : 0.183)),
      cy = h * (0.5 + focus * (slim ? 0.045 : 0));
    const radius = (0.62 + 0.14 * energy + 0.36 * sin(Math.PI * tunnel)) * size;
    const pulse = clock * 0.42 + t * 0.092;
    const aspect = Math.max(0.5, w / h);
    for (let j = 0; j < count; j++) {
      if (!detail && j % 2) continue;
      const v = j / (count - 1),
        q = v - 0.5;
      const wave = sin(pulse + v * 4),
        tilt = q * 1.72 + sin(pulse) * 0.22;
      const roll = cos(tilt),
        pitch = sin(tilt);
      const sizeX = radius * (1 + q * 0.55 + 0.07 * wave);
      const sizeY = radius * (0.68 + 0.33 * cos(tilt * 2 + pulse));
      const bend = sin(pulse + v * 3),
        twist = cos(pulse + v * 3);
      const travel = (j / count + clock * 0.095 + t * 0.013) % 1;
      const lane = 0.14 + 0.78 * travel ** 2 + 0.095 * energy * travel;
      const laneFade = sin(travel * Math.PI) ** 2;
      const paperTilt = 0.24 * energy + 0.26 * sin(pulse + q * 2.7) + q * 0.7;
      const opening = (0.17 + 0.64 * v + 0.24 * zoom) * (1 + 0.04 * wave);
      const depthX = w * x * (0.035 + v * 0.105),
        depthY = h * y * (0.035 + v * 0.105);
      const terrain = mountain > 0 && iris < 1;
      const phase = terrain
        ? [
            pulse * 0.5 + v * 1.7,
            -v * 2 + pulse * 0.6,
            0.5 * pulse + v,
            q * 2,
          ].map((a) => [cos(a), sin(a)])
        : [];
      const ca = cos(paperTilt),
        sa = sin(paperTilt);
      ctx.beginPath();
      for (let i = 0; i < points.length; i += w < 760 || detail === 0 ? 2 : 1) {
        const p = points[i];
        let a = 0,
          b = 0;
        if (mountain < 1) {
          a = w * opening * p.bx;
          b = h * opening * p.by * smooth(2, 12, t);
        }
        if (terrain) {
          const u = p.u * 1.24 - 0.62;
          const k = ridges[i];
          const ridge =
            (k[0][0] * phase[0][0] + k[0][1] * phase[0][1]) * 0.065 +
            (k[1][0] * phase[1][0] + k[1][1] * phase[1][1]) * 0.036 +
            (k[2][0] * phase[2][0] + k[2][1] * phase[2][1]) * 0.017;
          a = mix(a, w * u, mountain);
          b = mix(
            b,
            h *
              (0.035 +
                q * 0.33 +
                ridge * (1.35 + v) +
                0.09 * (k[3][1] * phase[3][0] - k[3][0] * phase[3][1])),
            mountain,
          );
        }
        if (iris > 0 && tunnel < 1) {
          const warp = 1 + 0.13 * (p.s * bend + p.c * twist);
          const left = p.x * sizeX * warp,
            top = p.y * sizeY * warp;
          a = mix(a, left * roll - top * pitch, iris);
          b = mix(b, left * pitch + top * roll, iris);
        }
        if (tunnel > 0 && print < 1) {
          const drift = wave * 0.025;
          a = mix(a, w * lane * (p.bx + drift * p.by), tunnel);
          b = mix(b, h * lane * (p.by - drift * p.bx * aspect), tunnel);
        }
        if (print > 0) {
          const sx = p.x * w * 0.53,
            sy = p.y * h * (0.16 + v * 0.14);
          a = mix(a, sx * ca - sy * sa, print);
          b = mix(b, sx * sa + sy * ca, print);
        }
        ctx.lineTo(cx + a + depthX, cy + b + depthY);
      }
      const edge = 0.3 + 0.7 * sin(Math.PI * v);
      const light = mix(edge, laneFade, tunnel * (1 - print));
      ctx.globalAlpha =
        alive *
        (j % 2 ? detail : 1 + 0.3 * (1 - detail)) *
        light *
        (0.19 + 0.18 * mountain + 0.18 * iris - 0.25 * print + 0.16 * energy);
      ctx.strokeStyle =
        j % 9 === 0 ? "#e3ecff" : j % 4 === 0 ? "#8bb4ff" : "#426ff7";
      ctx.lineWidth = j % 9 === 0 ? 1 : 0.65;
      ctx.stroke();
    }
  }
  function schedule() {
    if (!frame && visible && !document.hidden)
      frame = requestAnimationFrame(draw);
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  observer.observe(canvas);
  resize.observe(canvas);
  root.addEventListener("pointermove", pointer);
  root.addEventListener("pointerleave", reset);
  root.addEventListener("input", impulse);
  root.addEventListener("click", impulse);
  root.addEventListener("rally-hit", impulse);
  document.addEventListener("visibilitychange", schedule);
  return (cue?: number) => {
    if (cue !== undefined) {
      film.cue = cue;
      schedule();
      return;
    }
    cancelAnimationFrame(frame);
    resize.disconnect();
    observer.disconnect();
    root.removeEventListener("pointermove", pointer);
    root.removeEventListener("pointerleave", reset);
    root.removeEventListener("input", impulse);
    root.removeEventListener("click", impulse);
    root.removeEventListener("rally-hit", impulse);
    document.removeEventListener("visibilitychange", schedule);
  };
}
