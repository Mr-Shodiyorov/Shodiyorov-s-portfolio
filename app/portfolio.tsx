"use client";
import { KineticPixelText } from "./KineticPixelText";
import {
  useState,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  lazy,
  Suspense,
  Component,
  ReactNode,
} from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useInView,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowDown } from "lucide-react";
import { WorkGallery } from "./WorkGallery";
import { Roll } from "./kinetic";
import { Capabilities } from "./Services";
import { ServicesTransition } from "./ServicesTransition";
import { Story } from "./story";
import { LanguageReveal } from "./LanguagePicker";
import { Loader } from "./Loader";
import { Header, Footer, Clock, Modal, Magnetic } from "./shell";
import {
  copy,
  descriptions,
  languages,
  Language,
  github,
  repos,
  socials,
} from "./content";
import { WorkReveal } from "./WorkReveal";
import { WorkShowcase } from "./WorkShowcase";
import projects from "./projects";
const Galaxy = lazy(() =>
  import("./scenes").then((m) => ({ default: m.Galaxy })),
);
class CanvasGuard extends Component<
  { children: ReactNode; fallback?: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
function useMotionSetup(reduced: boolean) {
  useEffect(() => {
    if (reduced) return;
    let disposed = false,
      cleanup: () => void;
    import("lenis").then(({ default: Lenis }) => {
      if (disposed) return;
      const lenis = new Lenis({
        stopInertiaOnNavigate: true,
        lerp: 0.115,
        smoothWheel: true,
        autoRaf: true,
      });
      const reset = () =>
        lenis.scrollTo(window.scrollY, { immediate: true, force: true });
      window.addEventListener("popstate", reset);
      // Native dialog scroll locking does not cancel a running Lenis tween.
      const settle = () => lenis.reset();
      window.addEventListener("portfolio:dialog", settle);
      function navigate(event: MouseEvent) {
        if (
          event.defaultPrevented ||
          event.metaKey ||
          event.ctrlKey ||
          event.altKey ||
          event.shiftKey ||
          event.button !== 0
        )
          return;
        const anchor =
          event.target instanceof Element
            ? event.target.closest<HTMLAnchorElement>('a[href^="#"]')
            : null;
        if (!anchor) return;
        const target = document.getElementById(anchor.hash.slice(1));
        if (!target) return;
        event.preventDefault();
        if (location.hash !== anchor.hash)
          history.pushState(null, "", anchor.hash);
        lenis.scrollTo(target, {
          duration: 1.05,
          easing: (t) => 1 - (1 - t) ** 4,
        });
      }
      window.addEventListener("click", navigate);
      cleanup = () => {
        window.removeEventListener("popstate", reset);
        window.removeEventListener("portfolio:dialog", settle);
        window.removeEventListener("click", navigate);
        lenis.destroy();
      };
    });
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [reduced]);
}
function Gallery({ lang, initialId }: { lang: Language; initialId?: number }) {
  const reduced = useReducedMotion();
  const [listing, setListing] = useState(false);
  const [revealing, setRevealing] = useState(false);
  const finish = useCallback(() => setRevealing(false), []);
  function viewWorks() {
    if (revealing) return;
    if (location.hash !== "#project-list")
      history.pushState(null, "", "#project-list");
    setListing(true);
    if (!reduced && typeof HTMLElement.prototype.animate === "function") {
      setRevealing(true);
      return;
    }
    requestAnimationFrame(() => {
      works.current?.scrollIntoView({ behavior: "instant" });
      works.current?.focus({ preventScroll: true });
    });
  }
  const works = useRef<HTMLElement>(null);
  const afterWorks = useRef<HTMLDivElement>(null);
  const listSeen = useRef(false);
  const keepAfterWorksAt = useRef<number | null>(null);
  const [selected, setSelected] = useState(initialId);
  const c = copy[lang],
    t = languages[lang];
  const project = projects.find((p) => p.id === selected);

  useEffect(() => {
    function openListFromHash() {
      if (location.hash !== "#project-list") return;
      setListing(true);
      requestAnimationFrame(() =>
        works.current?.scrollIntoView({ behavior: "instant" }),
      );
    }
    openListFromHash();
    function sync() {
      if (works.current?.hidden) openListFromHash();
      const match = location.pathname.match(/^\/projects\/(\d+)/);
      setSelected(match ? +match[1] : undefined);
    }
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  useEffect(() => {
    const list = works.current;
    if (!listing || revealing || project || !list) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        listSeen.current = true;
        return;
      }
      if (!listSeen.current || !entry.rootBounds) return;
      const { bottom, top } = list.getBoundingClientRect();
      const pastEnd = bottom <= entry.rootBounds.top;
      const beforeStart = top >= entry.rootBounds.bottom;
      if (!pastEnd && !beforeStart) return;

      listSeen.current = false;
      keepAfterWorksAt.current = pastEnd
        ? (afterWorks.current?.getBoundingClientRect().top ?? null)
        : null;
      if (location.hash === "#project-list") {
        history.replaceState(
          history.state,
          "",
          location.pathname + location.search,
        );
      }
      setListing(false);
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, [listing, revealing, project]);

  useLayoutEffect(() => {
    const previousTop = keepAfterWorksAt.current;
    if (listing || previousTop === null || !afterWorks.current) return;
    keepAfterWorksAt.current = null;
    const shift = afterWorks.current.getBoundingClientRect().top - previousTop;
    // Removing content above the viewport should leave the next section in place.
    window.scrollTo({ top: window.scrollY + shift, behavior: "instant" });
    window.dispatchEvent(new Event("portfolio:dialog"));
  }, [listing]);

  function select(id: number) {
    history.pushState({ work: true }, "", "/projects/" + id + "/");
    setSelected(id);
  }
  function close() {
    if (history.state?.work) history.back();
    else {
      history.replaceState({}, "", "/projects/");
      setSelected(undefined);
    }
  }
  return (
    <section className="work-section" aria-label={c.title}>
      <WorkShowcase
        lang={lang}
        select={select}
        paused={!!project || revealing}
        onView={viewWorks}
      />
      {revealing && <WorkReveal target={works} lang={lang} finish={finish} />}
      <section
        id="project-list"
        className="works"
        ref={works}
        hidden={!listing}
        tabIndex={-1}
        aria-label={c.title}
      >
        {listing && <WorkGallery lang={lang} select={select} area={works} />}
      </section>
      <div ref={afterWorks} aria-hidden="true" />
      <AnimatePresence>
        {project && (
          <Modal
            key={project.id}
            label={c.close}
            title={project.title}
            close={close}
          >
            <h2>
              <KineticPixelText>{project.title}</KineticPixelText>
            </h2>
            <motion.img
              layoutId={"work-" + project.id}
              transition={{ type: "spring", stiffness: 280, damping: 32 }}
              className="detail"
              src={project.image}
              alt={project.title}
            />
            <p>
              {lang === "en"
                ? project.fullDesc
                : descriptions[lang][project.id - 1]}
            </p>
            <div className="tags">
              {project.tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <div className="flex gap-3 flex-wrap">
              <Magnetic primary href={project.liveLink}>
                {t.projectItem.viewBtn}
              </Magnetic>
              <Magnetic
                href={
                  repos[project.id] ? github + "/" + repos[project.id] : github
                }
              >
                {repos[project.id] ? "GitHub" : c.profile}
              </Magnetic>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </section>
  );
}
export default function Portfolio({
  archive = false,
  initialId,
}: {
  archive?: boolean;
  initialId?: number;
}) {
  const [lang, setLang] = useState<Language>("en");
  const [languageTarget, setLanguageTarget] = useState<Language | null>(null);
  const [mobile, setMobile] = useState(true),
    [gpu, setGpu] = useState(false);
  const [visible, setVisible] = useState(true);
  const hero = useRef<HTMLElement>(null);
  const inView = useInView(hero);
  const reduced = useReducedMotion();
  const heroTrack = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroTrack,
    offset: ["start start", "end end"],
  });
  const titleOpacity = useTransform(heroProgress, [0.06, 0.33], [1, 0]);
  const titleY = useTransform(heroProgress, [0.06, 0.33], [0, -48]);
  const titleVisibility = useTransform(heroProgress, (value) =>
    value < 0.33 ? "visible" : "hidden",
  );
  const dive = useTransform(
    heroProgress,
    [0.19, 0.46, 0.76, 0.98],
    [0, 0.2, 0.72, 1],
  );
  const starScale = useTransform(dive, [0, 0.36, 1], [1, 1.55, 6.8]);
  const lightOpacity = useTransform(
    heroProgress,
    [0.38, 0.62, 0.88, 0.98],
    [0, 0.21, 0.92, 1],
  );
  const lightScale = useTransform(
    heroProgress,
    [0.38, 0.7, 0.98],
    [0.3, 1.3, 4],
  );
  const c = copy[lang];
  useMotionSetup(!!reduced);
  useEffect(() => {
    const saved = localStorage.getItem("i18nextLng");
    if (saved === "uz" || saved === "ru") setLang(saved);
    const media = matchMedia("(max-width:767px)");
    const update = () => setMobile(media.matches);
    const visibility = () => setVisible(!document.hidden);
    update();
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", visibility);
    if (archive && !location.hash)
      document.getElementById("works")?.scrollIntoView({ behavior: "instant" });
    return () => {
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [archive]);
  useEffect(() => {
    if (reduced) return;
    const ctx = document.createElement("canvas").getContext("webgl2");
    setGpu(!!ctx);
    ctx?.getExtension("WEBGL_lose_context")?.loseContext();
  }, [reduced]);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  function applyLanguage(value: Language) {
    localStorage.setItem("i18nextLng", value);
    setLang(value);
  }
  const enabled = gpu && !reduced;
  return (
    <MotionConfig reducedMotion="user">
      {!archive && <Loader />}
      <Header
        lang={lang}
        setLang={(value) => {
          if (value === lang || languageTarget) return;
          if (reduced) applyLanguage(value);
          else setLanguageTarget(value);
        }}
      />
      <motion.main
        initial={archive && !reduced ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.36 }}
      >
        <div className="hero-runway" id="home" ref={heroTrack}>
          <section className={archive ? "hero" : "hero hero-intro"} ref={hero}>
            <motion.div
              className="space"
              aria-hidden
              style={!enabled && !reduced ? { scale: starScale } : undefined}
            >
              {enabled && (
                <CanvasGuard>
                  <Suspense fallback={null}>
                    <Galaxy
                      mobile={mobile}
                      active={inView && visible}
                      dive={dive}
                    />
                  </Suspense>
                </CanvasGuard>
              )}
            </motion.div>
            <motion.div
              className="hero-copy"
              style={
                reduced
                  ? undefined
                  : {
                      y: titleY,
                      opacity: titleOpacity,
                      visibility: titleVisibility,
                    }
              }
            >
              <div className="hero-overline">
                <span className="sr-only">
                  {lang === "en"
                    ? "Portfolio of"
                    : lang === "uz"
                      ? "Portfolio"
                      : "Портфолио"}
                </span>
                <span className="hero-overline-rule" aria-hidden />
                <span className="hero-overline-title" aria-hidden>
                  {Array.from(lang === "ru" ? "Портфолио" : "Portfolio").map(
                    (letter, index) => (
                      <span
                        key={index}
                        style={{
                          animationDelay: `${1.57 + index * 0.042}s`,
                          transitionDelay: `${index * 0.02}s`,
                        }}
                      >
                        {letter}
                      </span>
                    ),
                  )}
                  {lang === "en" && <em>of</em>}
                </span>
                <span className="hero-overline-rule" aria-hidden />
              </div>
              <h1 aria-label="Shodmuhammad Shodiyorov">
                <KineticPixelText>
                  {(split) =>
                    ["Shodmuhammad", "Shodiyorov"].map((word, i) => (
                      <span className="title-line" key={word}>
                        <motion.span
                          initial={reduced ? false : { y: "105%", opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{
                            duration: 0.8,
                            delay: archive || reduced ? 0 : 1.49 + i * 0.09,
                            ease: [0.2, 0.74, 0.22, 1],
                          }}
                        >
                          {split(word)}
                        </motion.span>
                      </span>
                    ))
                  }
                </KineticPixelText>
              </h1>
              <p>{c.intro}</p>
              <div className="actions">
                <Magnetic href="#works" primary>
                  {c.view}
                </Magnetic>
                <Magnetic href="#contact">{c.nav[3]}</Magnetic>
              </div>
            </motion.div>
            <motion.div
              className="hero-base"
              style={
                reduced
                  ? undefined
                  : { opacity: titleOpacity, visibility: titleVisibility }
              }
            >
              <Clock lang={lang} />
              <div className="hero-social">
                {(["Telegram", "Instagram", "GitHub"] as const).map((name) => (
                  <a
                    key={name}
                    href={socials[name]}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Roll>{name}</Roll> <span aria-hidden>↗</span>
                  </a>
                ))}
              </div>
              <a href="#works">
                <Roll>{c.scroll}</Roll> <ArrowDown size={15} />
              </a>
            </motion.div>
            <motion.div
              className="hero-dive-light"
              aria-hidden
              style={{ opacity: lightOpacity, scale: lightScale }}
            />
          </section>
        </div>
        <Gallery lang={lang} initialId={initialId} />
        <ServicesTransition forwardTitle={c.stack} backwardTitle={c.title} />
        <Capabilities lang={lang} models={enabled} />
        <div className="section-blend section-blend-paper" aria-hidden="true" />
        <Story lang={lang} />
        <div className="section-blend section-blend-dark" aria-hidden="true" />
        <Footer lang={lang} />
      </motion.main>
      {languageTarget && (
        <LanguageReveal
          target={languageTarget}
          current={lang}
          apply={applyLanguage}
          finish={() => setLanguageTarget(null)}
        />
      )}
    </MotionConfig>
  );
}
