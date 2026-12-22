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
          scrub: true,
          onUpdate(self) {
            lean(gsap.utils.clamp(-3, 3, self.getVelocity() * 0.0007));
            relax.restart(true);
          },
        },
        onUpdate() {
          const t = tl.time();
          render(t);
          const current = t < 15 || t > 93 ? -1 : t < 37 ? 0 : t < 56 ? 1 : t < 76 ? 2 : 3;
          if (previous !== current) {
            previous = current;
            change(current);
          }
        },
      });
      // Registration line, aperture and type moving through the focal plane.
      tl.fromTo(".film-rule", { scaleX: 0 }, { scaleX: 1, duration: 2.6, ease: "power2.out" }, 0)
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
        .to(".film-title", { scale: 1.055, duration: 4.8, ease: "sine.inOut" }, 5)
        .to(".film-title", { scale: 0.93, rotation: -2, duration: 1.8 }, 9.8)
        .to(".film-title", { scale: 1.55, rotation: 4, duration: 5.5, ease: "power2.in" }, 11.6)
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
        .fromTo(".registration i", { scaleX: 0 }, { scaleX: 1, duration: 80, ease: "none" }, 15)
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
        if (i > 0) {
          sceneType(tl, wall, title, start, end, i);
          continue;
        }
        tl.fromTo(
          title,
          {
            clipPath: "inset(100% -20% 0% -20%)",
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
              yPercent: 110,
              rotation: 12,
              transformOrigin: "0% 50%",
            },
            {
              rotationX: 0,
              rotationY: 0,
              xPercent: 0,
              yPercent: 0,
              rotation: 0,
              duration: 3.9,
              stagger: { amount: 2, from: "start" },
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
              rotationY: 85,
              yPercent: -115,
              duration: 3.1,
              stagger: { amount: 1.7, from: "center" },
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
        .fromTo(".summit-backdrop", { autoAlpha: 0 }, { autoAlpha: 1, duration: 4 }, 14)
        .to(".summit-backdrop", { scale: 1, yPercent: -4, duration: 10, ease: "sine.inOut" }, 22)
        .to(".summit-backdrop", { autoAlpha: 0, scale: 1.3, duration: 5 }, 32);

      const desktop = Math.min(w * (slim ? 0.85 : 0.47), h * 0.8);
      const tablet = Math.min(desktop * 0.74, h * 0.44);
      const phone = Math.min(w * 0.42, h * 0.236);
      const mech = Math.min(w * (slim ? 0.73 : 0.385), h * (slim ? 0.49 : 0.57));
      const mx = slim ? 0 : w * 0.183,
        my = slim ? h * 0.045 : 0;
      const pose = (width: number, height: number, x: number, y: number) => ({
        width,
        height,
        x: x - width / 2,
        y: y - height / 2,
      });
      // Fan the photograph into the sequencer.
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
      tl.fromTo(".shutter", { rotation: 0 }, { rotation: 132, duration: 8.8, ease: "sine.inOut" }, 33)
        .to(".shutter", { x: mx, y: my, duration: 4.2 }, 34)
        .fromTo(".camera", { z: -180 }, { z: 0, duration: 7.2, ease: "power3.out" }, 14)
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
          );
      });
      tl.to(".pane", { autoAlpha: 0, rotationY: 90, duration: 2.8 }, 32.8)
        .set(".rig", { autoAlpha: 0 }, 36)
        .to(".contour-stage", { autoAlpha: 0, duration: 6 }, 48);
      soundcheck(tl, slim);
      sunrise(tl, w, h, slim);
      toAlbum(tl, root, w, h, slim);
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

type Timeline = gsap.core.Timeline;
function soundcheck(tl: Timeline, slim: boolean) {
  tl.fromTo(
    ".beat-stage",
    { autoAlpha: 0, rotationX: 64, rotation: -24, scale: 0.36, xPercent: -50, yPercent: -25 },
    {
      autoAlpha: 1,
      rotationX: 0,
      rotation: slim ? -3 : -7,
      scale: 1,
      yPercent: -50,
      duration: 6,
      ease: "power3.out",
    },
    36,
  )
    .to(".beat-stage", { rotation: 2, duration: 9, ease: "sine.inOut" }, 42)
    .to(".beat-stage", { xPercent: slim ? -50 : -104, rotation: 0, yPercent: -60, duration: 4 }, 51)
    .to(".beat-stage", { rotationX: 80, scale: 0.75, yPercent: 2, autoAlpha: 0, duration: 4 }, 54)
    .fromTo(
      ".run-stage",
      { clipPath: "inset(72% 0% 28% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 5.6 },
      52.8,
    )
    .fromTo(".run-stage", { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, 52.8)
    .set(".run-stage", { autoAlpha: 0 }, 79);
}
function sunrise(tl: Timeline, w: number, h: number, slim: boolean) {
  const diameter = slim ? Math.min(w * 0.48, h * 0.27) : Math.min(w * 0.28, h * 0.4);
  const scale = (2.6 * Math.hypot(w, h)) / diameter;
  tl.fromTo(
    ".moon-wipe",
    { width: diameter, height: diameter, xPercent: -50, yPercent: -50, scale: 1, autoAlpha: 0 },
    { autoAlpha: 1, duration: 1.6 },
    71.8,
  )
    .to(".moon-wipe", { scale, duration: 6.4, ease: "power2.inOut" }, 73)
    .to(".registration", { color: "#19191c", duration: 1.5 }, 76)
    .to(".registration i", { backgroundColor: "#17171755", duration: 1.5 }, 76)
    .fromTo(
      ".wave-stage",
      { autoAlpha: 0, scale: 0.52, rotation: -22, xPercent: slim ? 10 : 17, yPercent: slim ? -12 : -9 },
      {
        autoAlpha: 1,
        scale: 1,
        rotation: 0,
        xPercent: 0,
        yPercent: 0,
        duration: 5.4,
        ease: "power3.out",
      },
      76,
    );
}
// Motion moves the sleeve and its track. Project the remaining flight into
// the sleeve's local axes so the only record ends at its native position.
function followTrack(track: HTMLElement, w: number, h: number) {
  const sleeve = track.closest(".sleeve")!;
  const album = track.closest(".album")!;
  const disc = track.querySelector<HTMLElement>(".lp")!;
  const place = gsap.quickSetter(disc, "css");
  return (remaining: number) => {
    if (!remaining) return place({ x: 0, y: 0 });
    const rect = track.getBoundingClientRect();
    // Aim for the landing position, not the sleeve still below the viewport.
    const scrollLeft = Math.max(0, album.getBoundingClientRect().top);
    const dx = remaining * (w / 2 - rect.left - rect.width / 2);
    const dy = remaining * (h / 2 - rect.top - rect.height / 2)
      - (1 - remaining) * scrollLeft;
    const transform = getComputedStyle(sleeve).transform;
    const { a, b } = new DOMMatrix(transform === "none" ? undefined : transform);
    place({ x: a * dx + b * dy, y: a * dy - b * dx });
  };
}

function toAlbum(tl: Timeline, root: HTMLElement, w: number, h: number, slim: boolean) {
  const album = root.nextElementSibling!;
  const track = album.querySelector<HTMLElement>(".record-track")!;
  const disc = track.querySelector(".lp")!;
  const scale = Math.min(w * (slim ? 0.55 : 0.34), h * 0.56) / track.offsetWidth;
  const place = followTrack(track, w, h);
  const flight = { remaining: 1 };
  tl.fromTo(disc,
    { autoAlpha: 0, x: 0, y: 0, scale: scale * 0.32, rotation: -150 },
    { autoAlpha: 1, scale, rotation: -110, duration: 4 }, 89.8)
    .to(".wave-stage", { yPercent: -80, rotation: 22, autoAlpha: 0, duration: 4.5 }, 90)
    .to(disc, { rotation: 0, scale: 1, duration: 5.6 }, 94)
    .to(flight, {
      remaining: 0, duration: 10.2, ease: "power2.inOut",
      onUpdate: () => place(flight.remaining),
    }, 89.8)
    .fromTo(album.querySelectorAll(".album-head, figcaption"),
      { autoAlpha: 0 }, { autoAlpha: 1, duration: 2.6 }, 96.2)
    .fromTo(album,
      { "--jacket-x": "-150%", "--liner-inset": "100%" },
      { "--jacket-x": "0%", "--liner-inset": "0%", duration: 2.6 }, 97.4);
}

// Let the two words drift apart as the next scene takes their place.
function sceneType(
  tl: Timeline,
  wall: string,
  title: HTMLElement[],
  start: number,
  end: number,
  i: number,
) {
  const direction = (n: number) => (i === 3 && n === 1 ? 1 : -1);
  const caption = wall + " .caption > *";
  tl.fromTo(
    title,
    { xPercent: (n) => direction(n) * 35, autoAlpha: 0, rotation: i === 2 ? -4 : 0 },
    { xPercent: 0, autoAlpha: 1, rotation: 0, duration: 4.8, ease: "power3.out", stagger: 0.5 },
    start + 0.45,
  )
    .fromTo(
      caption,
      { autoAlpha: 0, y: 12 },
      { autoAlpha: 1, y: 0, duration: 2, stagger: 0.4 },
      start + 2,
    )
    .to(
      title,
      {
        xPercent: (n) => direction(n) * 48,
        autoAlpha: 0,
        duration: 3.5,
        stagger: 0.4,
        ease: "power2.inOut",
      },
      end - 4.4,
    )
    .to(caption, { autoAlpha: 0, y: 10, duration: 2 }, end - 3.8);
}
