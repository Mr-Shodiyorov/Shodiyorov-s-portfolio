import { contours } from "./Contours";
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
  const render = contours(root);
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
          scrub: 0.78,
          onUpdate(self) {
            lean(gsap.utils.clamp(-3, 3, self.getVelocity() * 0.0007));
            relax.restart(true);
          },
        },
        onUpdate() {
          const t = tl.time();
          render(t);
          const current =
            t < 15 || t > 96 ? -1 : t < 37 ? 0 : t < 57 ? 1 : t < 78 ? 2 : 3;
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
        { scaleX: 1, duration: 2.6, ease: "power2.out" },
        0,
      )
        .to(".film-rule", { autoAlpha: 0, duration: 1 }, 2.8)
        .fromTo(
          ".aperture",
          { clipPath: "inset(50% 0% 50% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 4.4 },
          1.2,
        )
        .from(
          ".film-title b",
          {
            z: (i) => (i % 2 ? -570 : 360),
            rotationY: (i) => (i % 2 ? 65 : -60),
            yPercent: (i) => (i % 2 ? 90 : -75),
            duration: 3.6,
            ease: "power3.out",
            stagger: { amount: 1.45, from: "center" },
          },
          1.4,
        )
        .fromTo(
          ".rosette",
          { rotation: -130, scale: 0 },
          { rotation: 35, scale: 1, duration: 3.4, ease: "back.out(1.4)" },
          2.8,
        )
        .to(
          ".film-title",
          { scale: 1.055, duration: 4.8, ease: "sine.inOut" },
          5,
        )
        .to(".film-title", { scale: 0.93, rotation: -2, duration: 1.8 }, 9.8)
        .to(
          ".film-title",
          { scale: 1.55, rotation: 4, duration: 5.5, ease: "power2.in" },
          11.6,
        )
        .to(
          ".film-title b",
          {
            z: (i) => (i % 3 === 1 ? -420 : 500),
            xPercent: (i) => (i % 2 ? 48 : -48),
            rotationY: (i) => (i % 2 ? 87 : -87),
            scaleX: 0.6,
            autoAlpha: 0,
            stagger: { amount: 1.3, from: "center" },
            duration: 5,
          },
          12,
        )
        .to(
          ".rosette",
          {
            rotation: 213,
            scale: 3.6,
            x: -w * 0.23,
            y: -h * 0.17,
            autoAlpha: 0,
            duration: 4.8,
          },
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

      // Each face travels at a different depth. A separate mask catches
      // overhanging glyphs during the handoff, leaving the italic face intact.
      const cues = [15, 35, 56, 76, 94];
      for (let i = 0; i < 4; i++) {
        const wall = ".wall-" + i;
        const start = cues[i] + (i === 1 ? 2.6 : 0),
          end = cues[i + 1];
        const title = get(wall + " h3 > *");
        const letters = get(wall + " h3 b");
        // Keep inactive type layers out of the compositor between cues.
        tl.set(wall, { visibility: "hidden" }, 0)
          .set(wall, { visibility: "visible" }, start - 0.1)
          .set(wall, { visibility: "hidden" }, end + 1);
        tl.fromTo(
          title,
          {
            clipPath:
              i === 1 ? "inset(-20% 100% -20% 0%)" : "inset(100% -20% 0% -20%)",
          },
          {
            clipPath: "inset(-25% -25% -25% -25%)",
            duration: 4.3,
            stagger: 0.42,
            ease: "power3.out",
          },
          start,
        )
          .fromTo(
            letters,
            {
              yPercent: (n) =>
                i === 1 ? 0 : i === 3 ? (n % 2 ? 95 : -95) : 110,
              xPercent: i === 1 ? -110 : 0,
              rotationX: i === 2 ? -105 : 0,
              rotationY: i === 3 ? 92 : 0,
              rotation: i === 0 ? 12 : 0,
              transformOrigin: i === 2 ? "50% 100%" : "0% 50%",
            },
            {
              rotationX: 0,
              rotationY: 0,
              xPercent: 0,
              yPercent: 0,
              rotation: 0,
              duration: 3.9,
              stagger: { amount: 2, from: i === 2 ? "center" : "start" },
              ease: "power3.out",
            },
            start,
          )
          .fromTo(
            wall + " .caption > *",
            { clipPath: "inset(0 0 100% 0)", y: 18 },
            {
              clipPath: "inset(0 0 0% 0)",
              y: 0,
              duration: 3,
              stagger: 0.55,
              ease: "power3.out",
            },
            start + 1.7,
          )
          .to(
            title,
            {
              yPercent: (n) => (n ? 12 : -12),
              duration: end - start - 7,
              ease: "sine.inOut",
            },
            start + 4.5,
          )
          .to(
            letters,
            {
              rotationX: i === 1 ? -92 : 0,
              rotationY: i === 0 ? 85 : 0,
              yPercent: i === 3 ? 110 : -115,
              xPercent: i === 2 ? -75 : 0,
              duration: 3.1,
              stagger: { amount: 1.7, from: i % 2 ? "end" : "center" },
              ease: "power2.in",
            },
            end - 4.2,
          )
          .to(
            title,
            {
              clipPath: "inset(51% -10% 51% -10%)",
              duration: 2.7,
              stagger: 0.2,
            },
            end - 2.1,
          )
          .to(
            wall + " .caption > *",
            {
              y: -15,
              clipPath: "inset(100% 0 0% 0)",
              duration: 2.5,
              stagger: 0.2,
            },
            end - 2.6,
          );
      }

      // While the three leaves are flush, use one uncut image to avoid
      // hairline gaps between the separately composited browser slices.
      const panes = get(".pane");
      tl.set(panes[0], { overflow: "visible" }, 21.99)
        .set(panes.slice(1), { display: "none" }, 21.99)
        .set(panes[0], { overflow: "hidden" }, 32)
        .set(panes.slice(1), { display: "block" }, 32);
      tl.fromTo(
        ".summit-backdrop",
        { scale: 1.42, yPercent: 16, clipPath: "inset(48% 0% 48% 0%)" },
        {
          scale: 1.13,
          yPercent: 0,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 8,
          ease: "power2.out",
        },
        14,
      )
        .fromTo(
          ".summit-backdrop",
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 4 },
          14,
        )
        .to(
          ".summit-backdrop",
          { scale: 1, yPercent: -4, duration: 10, ease: "sine.inOut" },
          22,
        )
        .to(".summit-backdrop", { autoAlpha: 0, scale: 1.3, duration: 5 }, 32);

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
      // The photograph fans out into a physical iris. Its strips pivot
      // around the future dial centre before disappearing under the vanes.
      const blades = get(".shutter i");
      const bladeWidth = Math.max(14, phone / blades.length);
      const bladeHeight = Math.min(0.385 * h, mech * 0.77);
      blades.forEach((blade, i) => {
        // Open from the spine out, in mirrored pairs. The two edges of
        // the photo meet beneath the hub after travelling half a turn.
        const u = (i + 0.5) / blades.length - 0.5;
        const direction = Math.PI * 2 * u;
        const delay = 0.92 * Math.abs(2 * u);
        const polar = (r: number) => ({
          x: Math.sin(direction) * mech * r - bladeWidth / 2,
          y: -Math.cos(direction) * mech * r - bladeHeight / 2,
        });
        tl.fromTo(
          blade,
          {
            x: u * phone - bladeWidth / 2,
            y: -bladeHeight / 2,
            width: bladeWidth,
            height: bladeHeight,
            autoAlpha: 0,
            rotationY: 75,
            z: 0,
          },
          { autoAlpha: 1, rotationY: 0, duration: 2.2 },
          31.4 + delay,
        )
          .to(
            blade,
            {
              ...polar(0.405),
              z: Math.cos(direction) * mech * 0.18,
              rotation: 360 * u,
              scaleX: 1.64,
              rotationY: 14,
              scaleY: 0.65,
              duration: 4.5,
              ease: "power1.inOut",
            },
            33.6 + delay,
          )
          .to(
            blade,
            {
              ...polar(0.22),
              z: 0,
              rotation: 360 * u + 70,
              scaleX: 0.35,
              scaleY: 0.2,
              rotationY: 88,
              autoAlpha: 0,
              duration: 3.4,
              ease: "sine.inOut",
            },
            38.1 + delay,
          );
      });
      tl.fromTo(
        ".shutter",
        { rotation: 0 },
        { rotation: 132, duration: 8.8, ease: "sine.inOut" },
        33,
      )
        .to(".shutter", { x: mx, y: my, duration: 4.2 }, 34)
        .fromTo(
          ".film-wash",
          { clipPath: "circle(0% at 50% 50%)" },
          {
            clipPath: "circle(76% at 50% 50%)",
            duration: 6.6,
            ease: "power3.inOut",
          },
          53.2,
        )
        .to(
          ".film-wash",
          { clipPath: "circle(0% at 50% 50%)", duration: 7 },
          71,
        )
        .fromTo(
          ".camera",
          { z: -180 },
          { z: 0, duration: 7.2, ease: "power3.out" },
          14,
        )
        .to(".camera", { z: 100, duration: 5, ease: "sine.inOut" }, 26)
        .to(".camera", { z: 0, duration: 8 }, 31)
        .to(".camera", { z: 135, duration: 5.4 }, 50)
        .to(".camera", { z: 0, duration: 5.1 }, 55.4);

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
            duration: 4.2,
          },
          12.4 + i * 0.45,
        )
          .to(
            el,
            {
              ...browser(desktop, h * 0.395),
              ...aligned,
              duration: 4.5,
              ease: "back.out(.77)",
            },
            17.5,
          )
          .to(el, { ...browser(tablet, h * 0.418), duration: 3 }, 23)
          .to(el, { ...browser(phone, h * 0.425), duration: 3 }, 28)
          .to(
            el,
            {
              x: side * w * 0.24 - phone / 6,
              y: h * (-0.23 - side * 0.125),
              z: side * 125,
              rotationY: side * 70,
              rotationX: 65,
              rotation: side * 36,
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
              duration: 5.8,
              ease: "power3.inOut",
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
      tl.to(".pane", { autoAlpha: 0, rotationY: 90, duration: 2.8 }, 32.8)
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
        .to(".mechanism", { rotation: 88, duration: 11, ease: "none" }, 41)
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
            clipPath: "circle(0% at 50% 50%)",
            scaleY: 0.54,
            rotationX: 65,
            rotation: -28,
            autoAlpha: 0,
          },
          {
            clipPath: "circle(76% at 50% 50%)",
            scaleY: 1,
            rotationX: 0,
            rotation: 0,
            autoAlpha: 1,
            duration: 5.5,
            ease: "power3.inOut",
          },
          55,
        )
        .from(
          ".court > *",
          { autoAlpha: 0, duration: 1.8, stagger: 0.25 },
          58.2,
        )
        .to(
          ".arena",
          { rotationX: 5, rotationY: -4, scale: 0.97, duration: 3.2 },
          68.4,
        )
        .to(
          ".arena",
          { rotationX: 0, rotationY: 0, scale: 1, duration: 1.2 },
          71.6,
        )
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
              z: 280 * Math.sin((i + 1) * 0.9),
              rotationY: (col - 1) * 38,
              rotationX: (row - 1.5) * 36,
              rotation: (col - 1) * -22,
              x:
                (col - 1) * w * 0.33 -
                courtW / 6 +
                Math.sin(row * 1.4) * w * 0.058,
              y: (row - 2) * h * 0.19,
              duration: 3.5,
            },
            73 + lag,
          )
          .to(
            el,
            {
              z: 0,
              rotation: 0,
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
      tl.fromTo(
        ".collection",
        { rotationX: 32, scale: 0.88 },
        { rotationX: 0, scale: 1, duration: 5, ease: "back.out(1)" },
        79,
      )
        .from(".purchase", { autoAlpha: 0, y: 30, duration: 3 }, 81)
        .to(".purchase", { autoAlpha: 0, y: 18, duration: 2 }, 92)
        .to(
          ".print",
          {
            yPercent: (i) => (i === 1 ? -6 : 4),
            rotation: (i) => (i - 1) * 8,
            duration: 1.7,
            ease: "sine.inOut",
          },
          90.3,
        )
        .to(
          ".print",
          {
            x: (i) => -target[i].x - target[i].width / 2,
            rotationY: (i) => (i - 1) * 72,
            rotation: 0,
            yPercent: 0,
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
    render();
    visibility.disconnect();
    cancelAnimationFrame(frame);
    stage.removeEventListener("pointermove", move);
    stage.removeEventListener("pointerleave", rest);
    relax.kill();
    gsap.killTweensOf(camera);
  };
}
