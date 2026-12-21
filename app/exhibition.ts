import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// All cues are in frames 0–100. CSS sticky supplies the runway, so no
// spacers, wheel handlers or changes to the page's own scrolling are needed.
export function exhibition(root: HTMLElement, change: (i: number) => void) {
  gsap.registerPlugin(ScrollTrigger);
  const stage = root.querySelector<HTMLElement>(".film-stage")!;
  const camera = root.querySelector<HTMLElement>(".camera")!;
  const panels = Array.from(root.querySelectorAll<HTMLElement>(".plane"));
  const get = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));
  let ctx: gsap.Context | undefined,
    previous = -2,
    frame = 0,
    initialTop = 0;
  const pointer = matchMedia("(hover:hover) and (pointer:fine)");
  const x = gsap.quickTo(camera, "rotationY", {
    duration: 0.72,
    ease: "power3.out",
  });
  const y = gsap.quickTo(camera, "rotationX", {
    duration: 0.72,
    ease: "power3.out",
  });
  const lean = gsap.quickTo(camera, "rotation", {
    duration: 0.35,
    ease: "power2.out",
  });
  const relax = gsap.delayedCall(0.08, () => lean(0)).pause();
  function move(e: PointerEvent) {
    if (!pointer.matches || e.pointerType !== "mouse") return;
    const dx = e.clientX / innerWidth - 0.5,
      dy = e.clientY / innerHeight - 0.5;
    x(dx * 6);
    y(-dy * 5);
  }
  function rest() {
    x(0);
    y(0);
  }
  function compose() {
    ctx?.revert();
    const w = stage.clientWidth,
      h = stage.clientHeight;
    const slim = w / h < 1.08;
    initialTop = root.getBoundingClientRect().top + scrollY;
    ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: root,
          start: "top 38%",
          end: "bottom bottom",
          scrub: 0.28,
          onUpdate(self) {
            lean(gsap.utils.clamp(-3, 3, self.getVelocity() * 0.0007));
            relax.restart(true);
          },
        },
        onUpdate() {
          const t = tl.time();
          const current =
            t < 15 || t > 96 ? -1 : t < 36 ? 0 : t < 57 ? 1 : t < 78 ? 2 : 3;
          if (previous !== current) {
            previous = current;
            change(current);
          }
        },
      });
      // Registration line, aperture and type moving through the focal plane.
      tl.fromTo(
        ".film-rule",
        { scaleX: 0 },
        { scaleX: 1, duration: 3.8, ease: "power2.out" },
        0,
      )
        .to(".film-rule", { autoAlpha: 0, duration: 1 }, 4.5)
        .fromTo(
          ".aperture",
          { clipPath: "inset(50% 0% 50% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 6.7 },
          3,
        )
        .from(
          ".film-title b",
          {
            z: (i) => (i % 2 ? -570 : 360),
            rotationY: (i) => (i % 2 ? 65 : -60),
            yPercent: (i) => (i % 2 ? 90 : -75),
            duration: 5,
            stagger: { amount: 1.2, from: "center" },
          },
          4,
        )
        .fromTo(
          ".rosette",
          { rotation: -130, scale: 0 },
          { rotation: 35, scale: 1, duration: 5 },
          6,
        )
        .to(".film-title", { scale: 1.1, duration: 5 }, 8)
        .to(
          ".film-title b",
          {
            z: (i) => (i % 3 === 1 ? -420 : 500),
            xPercent: (i) => (i % 2 ? 48 : -48),
            rotationY: (i) => (i % 2 ? 87 : -87),
            scaleX: 0.15,
            autoAlpha: 0,
            stagger: { amount: 1.3, from: "center" },
            duration: 5,
          },
          12,
        )
        .to(
          ".rosette",
          { rotation: 180, scale: 0.04, autoAlpha: 0, duration: 4 },
          12,
        )
        .from(".registration", { autoAlpha: 0, y: -18, duration: 3 }, 15)
        .fromTo(
          ".registration i",
          { scaleX: 0 },
          { scaleX: 1, duration: 80, ease: "none" },
          15,
        )
        .to(".registration", { autoAlpha: 0, duration: 3 }, 93);

      // Distinct directions for the four pairs of title layers.
      const cues = [15, 35, 56, 76, 94];
      for (let i = 0; i < 4; i++) {
        const wall = ".wall-" + i;
        const title = wall + " h3 ";
        const start = cues[i],
          end = cues[i + 1];
        const words = get(title + "span," + title + "em");
        tl.fromTo(
          words,
          {
            xPercent: (n) => (i === 1 ? (n ? 85 : -90) : 0),
            yPercent: (n) => (i === 1 ? 0 : n ? 95 : -90),
            rotationX: i === 2 ? 85 : 0,
            clipPath: "inset(0% 0% 100% 0%)",
          },
          {
            xPercent: 0,
            yPercent: 0,
            rotationX: 0,
            clipPath: "inset(-25% -25% -25% -25%)",
            duration: 4,
            stagger: 0.55,
          },
          start,
        )
          .fromTo(
            wall + " .caption",
            { autoAlpha: 0, y: 20 },
            { autoAlpha: 1, y: 0, duration: 3 },
            start + 1.2,
          )
          .to(
            words,
            {
              yPercent: (n) => (n ? 65 : -65),
              rotationX: i === 1 ? 80 : 0,
              clipPath: "inset(51% 0% 51% 0%)",
              duration: 3.4,
              stagger: 0.35,
            },
            end - 2.7,
          )
          .to(
            wall + " .caption",
            { y: -14, autoAlpha: 0, duration: 2 },
            end - 2,
          );
      }

      const desktop = Math.min(w * (slim ? 0.85 : 0.47), h * 0.8);
      const tablet = Math.min(desktop * 0.74, h * 0.44);
      const phone = Math.min(w * 0.42, h * 0.236);
      const mech = Math.min(
        w * (slim ? 0.73 : 0.385),
        h * (slim ? 0.49 : 0.57),
      );
      const mx = slim ? 0 : w * 0.183,
        my = slim ? h * 0.045 : 0;
      const courtW = Math.min(w * (slim ? 0.91 : 0.53), h * 1.05),
        courtH = Math.min(
          h * (slim ? 0.384 : 0.46),
          courtW * (slim ? 0.87 : 0.55),
        );
      const pose = (width: number, height: number, x: number, y: number) => ({
        width,
        height,
        x: x - width / 2,
        y: y - height / 2,
      });
      const parts = [
        pose(
          mech * 0.78,
          mech * 0.205,
          mx - mech * (slim ? 0.19 : 0.54),
          my + mech * (slim ? 0.47 : 0.42),
        ),
        pose(mech * 0.38, mech * 0.38, mx, my),
        pose(
          mech * 0.235,
          mech * 0.39,
          mx + mech * (slim ? 0.43 : 0.48),
          my - mech * (slim ? 0.155 : 0.25),
        ),
      ];
      const gauge = (width: number, height: number) => ({
        width: width + 36,
        height: height + 36,
        xPercent: -50,
        yPercent: -50,
      });
      tl.fromTo(
        ".gauge",
        { ...gauge(desktop, h * 0.395), autoAlpha: 0, scale: 1.18 },
        { autoAlpha: 1, scale: 1, duration: 3 },
        19,
      )
        .to(".gauge", { ...gauge(tablet, h * 0.418), duration: 3 }, 23)
        .to(".gauge", { ...gauge(phone, h * 0.425), duration: 3 }, 28)
        .to(".gauge", { scale: 1.4, autoAlpha: 0, duration: 2.5 }, 32);
      panels.forEach((el, i) => {
        const side = i - 1;
        const browser = (width: number, height: number) =>
          pose(width / 3 + 0.45, height, (side * width) / 3, h * 0.034);
        const aligned = { rotationX: 0, rotationY: 0, rotation: 0, z: 0 };
        const bar = side
          ? pose(
              courtW * 0.013,
              courtH * 0.22,
              side * courtW * 0.46,
              side * courtH * 0.15,
            )
          : pose(courtW * 0.024, courtW * 0.024, courtW * 0.22, -courtH * 0.26);
        tl.fromTo(
          el,
          {
            ...browser(desktop, h * 0.395),
            rotationY: side * 88,
            rotation: side * 16,
            rotationX: 55,
            z: -430,
            autoAlpha: 0,
          },
          {
            ...browser(desktop, h * 0.395),
            x: side * w * 0.31 - desktop / 6,
            y: h * (-0.22 + side * 0.095),
            z: side * 90,
            rotationX: side * 18,
            rotationY: side * -32,
            rotation: side * 8,
            autoAlpha: 1,
            duration: 3.8,
          },
          13 + i * 0.35,
        )
          .to(
            el,
            { ...browser(desktop, h * 0.395), ...aligned, duration: 4.5 },
            17.5,
          )
          .to(el, { ...browser(tablet, h * 0.418), duration: 3 }, 23)
          .to(el, { ...browser(phone, h * 0.425), duration: 3 }, 28)
          .to(
            el,
            {
              x: side * w * 0.285 - phone / 6,
              y: h * (-0.23 - side * 0.125),
              z: side * 125,
              rotationY: side * 70,
              rotationX: 65,
              rotation: side * 22,
              duration: 4,
            },
            32,
          )
          .to(
            el,
            {
              ...parts[i],
              ...aligned,
              z: 14,
              rotation: i === 0 ? -7 : i === 2 ? 12 : 0,
              duration: 5,
            },
            36,
          )
          .to(
            el,
            {
              ...bar,
              ...aligned,
              rotation: -90,
              x: bar.y + bar.height / 2 - bar.width / 2,
              y: -(bar.x + bar.width / 2) - bar.height / 2,
              duration: 6.6,
            },
            52.4,
          );
      });
      tl.to(".pane", { autoAlpha: 0, rotationY: 90, duration: 2.5 }, 34.6)
        .fromTo(
          ".part",
          { autoAlpha: 0, rotationX: -75 },
          { autoAlpha: 1, rotationX: 0, duration: 3 },
          36,
        )
        .fromTo(
          ".mechanism",
          {
            width: mech,
            height: mech,
            x: -mech / 2,
            y: -mech / 2,
            scale: 0.05,
            rotation: -110,
            autoAlpha: 0,
          },
          {
            x: mx - mech / 2,
            y: my - mech / 2,
            rotation: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 7.7,
          },
          33.3,
        )
        .to(".mechanism", { rotation: 88, duration: 12, ease: "none" }, 41)
        .to(
          ".mechanism",
          {
            x: -mech / 2,
            y: -mech / 2,
            scale: 1.28,
            rotation: 170,
            duration: 4,
          },
          52,
        )
        .to(".mechanism", { scale: 0.45, autoAlpha: 0, duration: 3 }, 56)
        .to(".instrument", { rotation: 90, rotationX: 0, duration: 7 }, 52)
        .to(".rig", { rotationX: 48, scale: 0.8, duration: 3 }, 52)
        .to(".rig", { rotationX: 0, scale: 1, duration: 4 }, 55)
        .to(".part", { autoAlpha: 0, duration: 1.6 }, 55)
        .fromTo(
          ".plane",
          { backgroundColor: "rgba(235,238,246,0)" },
          { backgroundColor: "#ebeeef", duration: 1.8 },
          54.6,
        )
        .to(".plane", { autoAlpha: 0, duration: 1 }, 59)
        .fromTo(
          ".arena",
          {
            width: courtW,
            height: courtH,
            scaleY: 0.02,
            rotationX: 65,
            rotation: -28,
            autoAlpha: 0,
          },
          { scaleY: 1, rotationX: 0, rotation: 0, autoAlpha: 1, duration: 4 },
          55,
        )
        .from(".court > *", { autoAlpha: 0, duration: 1.6 }, 58.5)
        .to(".arena", { autoAlpha: 0, duration: 1.5 }, 72);

      // Twelve court tiles turn edge-on, then hand off to the accordion folds.
      const pleats = get(".pleat");
      const prints = get(".print");
      const target = prints.map((el) => ({
        x: el.offsetLeft - w / 2,
        y: el.offsetTop - h / 2,
        width: el.offsetWidth,
        height: el.offsetHeight,
      }));
      get(".fragments i").forEach((el, i) => {
        const col = Math.floor(i / 4),
          row = i % 4,
          p = target[col];
        const lag = (row + col) * 0.22;
        tl.fromTo(
          el,
          {
            width: courtW / 3 + 1,
            height: courtH / 4 + 1,
            x: ((col - 1.5) * courtW) / 3,
            y: ((row - 2) * courtH) / 4,
            autoAlpha: 0,
          },
          { autoAlpha: 1, duration: 1 },
          71.6,
        )
          .to(
            el,
            {
              backgroundColor:
                col === 0 ? "#eceae1" : col === 1 ? "#345af6" : "#a9bad3",
              z: i % 2 ? 200 : -210,
              rotationY: i % 2 ? 70 : -80,
              rotationX: i * 21,
              x: (col - 1) * w * 0.36 - courtW / 6,
              y: (row - 2) * h * 0.21,
              duration: 3.5,
            },
            73 + lag,
          )
          .to(
            el,
            {
              z: 0,
              x: p.x,
              y: p.y + (row * p.height) / 4,
              width: p.width,
              height: p.height / 4,
              rotationY: 0,
              rotationX: row % 2 ? 75 : -75,
              duration: 4,
            },
            76.5 + lag,
          )
          .to(el, { autoAlpha: 0, duration: 1.2 }, 80 + lag)
          .fromTo(
            pleats[i],
            { rotationX: row % 2 ? 80 : -80, autoAlpha: 0 },
            { rotationX: 0, autoAlpha: 1, duration: 3.5 },
            79.5 + lag,
          );
      });
      tl.from(".purchase", { autoAlpha: 0, y: 30, duration: 3 }, 81)
        .to(".purchase", { autoAlpha: 0, y: 18, duration: 2 }, 92)
        .to(
          ".print",
          {
            x: (i) => -target[i].x - target[i].width / 2,
            rotationY: (i) => (i - 1) * 72,
            scale: 0.65,
            duration: 3.8,
          },
          92,
        )
        .to(
          ".aperture",
          { clipPath: "inset(49.95% 0% 49.95% 0%)", duration: 3.6 },
          94,
        )
        .to(".film-rule", { autoAlpha: 1, duration: 1 }, 96.6)
        .to(
          ".film-rule",
          { y: -h * 0.14, rotation: -3, autoAlpha: 0, duration: 2.4 },
          97.6,
        )
        .fromTo(
          stage,
          { clipPath: "inset(0% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 65% 0%)", duration: 3 },
          97,
        );
    }, root);
  }
  compose();
  const refresh = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(compose);
  };
  const size = new ResizeObserver(() => {
    const next = root.getBoundingClientRect().top + scrollY;
    if (Math.abs(next - initialTop) > 1) {
      initialTop = next;
      ScrollTrigger.refresh();
    }
  });
  size.observe(document.body);
  let width = stage.clientWidth,
    height = stage.clientHeight;
  const resize = new ResizeObserver(() => {
    if (width === stage.clientWidth && height === stage.clientHeight) return;
    width = stage.clientWidth;
    height = stage.clientHeight;
    refresh();
  });
  resize.observe(stage);
  const visibility = new IntersectionObserver(([entry]) => {
    root.dataset.live = String(entry.isIntersecting);
  });
  visibility.observe(stage);
  stage.addEventListener("pointermove", move);
  stage.addEventListener("pointerleave", rest);
  return () => {
    ctx?.revert();
    size.disconnect();
    resize.disconnect();
    visibility.disconnect();
    cancelAnimationFrame(frame);
    stage.removeEventListener("pointermove", move);
    stage.removeEventListener("pointerleave", rest);
    relax.kill();
    gsap.killTweensOf(camera);
  };
}
