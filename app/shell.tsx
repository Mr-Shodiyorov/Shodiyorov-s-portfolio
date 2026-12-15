"use client";
import { Pix } from "./Pix";
import { LanguagePicker } from "./LanguagePicker";
import { KineticPixelText } from "./KineticPixelText";
import {
  useLayoutEffect,
  useCallback,
  useEffect,
  useRef,
  useState,
  ReactNode,
  FormEvent,
} from "react";
import {
  motion,
  AnimatePresence,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useReducedMotion,
} from "motion/react";
import { ArrowRight, ArrowUp, X, Copy } from "lucide-react";
import { Language, copy, studio, email, socials, languages } from "./content";

import { Signature, Roll, useFine } from "./kinetic";
const ids = ["home", "works", "about", "contact"];
export function Magnetic({
  href,
  onClick,
  disabled,
  children,
  primary = false,
}: {
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  children: ReactNode;
  primary?: boolean;
}) {
  const x = useSpring(0, { stiffness: 260, damping: 22 }),
    y = useSpring(0, { stiffness: 260, damping: 22 });
  const fine = useFine();
  const Tag = href ? motion.a : motion.button;
  return (
    <Tag
      onClick={onClick}
      disabled={disabled}
      className={"pill " + (primary ? "primary" : "")}
      href={href}
      style={{ x, y }}
      whileTap={{ scale: 0.97 }}
      onPointerMove={
        fine
          ? (e) => {
              if (e.pointerType !== "mouse") return;
              const box = e.currentTarget.getBoundingClientRect();
              x.set((e.clientX - box.left - box.width / 2) * 0.13);
              y.set((e.clientY - box.top - box.height / 2) * 0.18);
            }
          : undefined
      }
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <Roll>{children}</Roll>
      <ArrowRight size={18} />
    </Tag>
  );
}
export function Modal({
  children,
  close,
  label,
  title,
  menu = false,
}: {
  children: ReactNode;
  close: () => void;
  label: string;
  title: string;
  menu?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    const el = ref.current!;
    const overflow = document.body.style.overflow;
    const root = document.documentElement;
    const gutter = root.style.scrollbarGutter;
    if (window.innerWidth > root.clientWidth)
      root.style.scrollbarGutter = "stable";
    window.dispatchEvent(new Event("portfolio:dialog"));
    el.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      el.close();
      document.body.style.overflow = overflow;
      root.style.scrollbarGutter = gutter;
      window.dispatchEvent(new Event("portfolio:dialog"));
    };
  }, []);
  return (
    <motion.dialog
      className={menu ? "sheet" : ""}
      ref={ref}
      aria-label={title}
      data-lenis-prevent=""
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      initial={{ opacity: menu ? 1 : 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: menu ? 1 : 0 }}
    >
      <motion.div
        className={menu ? "drawer menu" : "drawer"}
        initial={reduced ? false : { x: "100%" }}
        animate={{ x: "0%" }}
        exit={{ x: "100%" }}
        transition={
          menu
            ? { duration: reduced ? 0 : 0.56, ease: [0.65, 0, 0.35, 1] }
            : { type: "spring", stiffness: 255, damping: 31 }
        }
      >
        <button className="close" onClick={close}>
          {label}
          {menu ? <i /> : <X size={18} />}
        </button>
        {children}
      </motion.div>
    </motion.dialog>
  );
}
export function Header({
  lang,
  setLang,
}: {
  lang: Language;
  setLang: (l: Language) => void;
}) {
  const [compact, setCompact] = useState(false),
    [open, setOpen] = useState(false),
    [menuPresent, setMenuPresent] = useState(false),
    [menuReturning, setMenuReturning] = useState(false);
  const [pixTitle, setPixTitle] = useState<string | null>(null);
  const destination = useRef<{
    id: string;
    resolve?: (target: HTMLElement | null) => void;
  } | null>(null);
  const waitForMenu = useRef<Promise<HTMLElement | null> | null>(null);
  const preparePix = useCallback(() => waitForMenu.current, []);
  const finishPix = useCallback(() => {
    waitForMenu.current = null;
    setPixTitle(null);
  }, []);
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    const page = document.querySelector("main");
    if (!page) return;
    if (menuPresent) {
      function fitViewport() {
        if (!page) return;
        const top = Math.max(0, window.scrollY - page.offsetTop);
        const bottom = Math.max(0, page.offsetHeight - top - innerHeight);
        page.style.transformOrigin = `50% ${top + innerHeight / 2}px`;
        page.style.setProperty("--menu-window", `${top}px 0px ${bottom}px 0px`);
      }
      fitViewport();
      window.addEventListener("resize", fitViewport);
      return () => window.removeEventListener("resize", fitViewport);
    }
    if (!page.style.getPropertyValue("--menu-window")) return;

    // Keep the clipped viewport and its pivot through the page's return.
    let cancelled = false;
    const frame = requestAnimationFrame(() => {
      const returning = page
        .getAnimations()
        .filter(
          (animation) =>
            animation instanceof CSSTransition &&
            animation.transitionProperty === "transform",
        );
      void Promise.allSettled(
        returning.map((animation) => animation.finished),
      ).then(() => {
        if (cancelled) return;
        setMenuReturning(false);
        page.style.removeProperty("--menu-window");
        page.style.removeProperty("transform-origin");
        const next = destination.current;
        destination.current = null;
        if (!next) return;
        const target = document.getElementById(next.id);
        if (target && location.hash !== "#" + next.id) {
          history.pushState(null, "", "#" + next.id);
        }
        if (next.resolve) {
          next.resolve(target);
          return;
        }
        if (!target) return;
        target.tabIndex = -1;
        target.scrollIntoView({ behavior: "instant" });
        target.focus({ preventScroll: true });
        window.dispatchEvent(new Event("portfolio:dialog"));
      });
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [menuPresent]);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setCompact(v > 65));
  const c = copy[lang],
    m = studio[lang];
  const [active, setActive] = useState("home");
  const links = [m.home, lang === "en" ? "Work" : c.nav[0], c.nav[1], c.nav[3]];
  function choose(id: string, title: string) {
    if (!reduced && typeof HTMLElement.prototype.animate === "function") {
      waitForMenu.current = new Promise((resolve) => {
        destination.current = { id, resolve };
      });
      setPixTitle(title);
    } else {
      destination.current = { id };
    }
    setOpen(false);
  }
  function reveal() {
    setActive(
      ids
        .filter(
          (id) =>
            document.getElementById(id)!.getBoundingClientRect().top <=
            innerHeight * 0.48,
        )
        .pop() || "home",
    );
    destination.current = null;
    setMenuReturning(false);
    setMenuPresent(true);
    setOpen(true);
  }
  return (
    <>
      <header
        data-open={open}
        data-menu-present={menuPresent}
        data-menu-returning={menuReturning}
        className="fixed inset-x-0 top-0 z-30 flex items-center justify-between"
      >
        <a className="logo" href="#home" aria-label="Shodmuhammad Shodiyorov">
          <Signature compact={compact} />
        </a>
        <div className="grid grid-flow-col auto-cols-fr items-center gap-3">
          <LanguagePicker lang={lang} change={setLang} />
          <button aria-expanded={open} className="burger" onClick={reveal}>
            {m.menu}
            <i />
          </button>
        </div>
      </header>
      <AnimatePresence
        onExitComplete={() => {
          setMenuReturning(true);
          setMenuPresent(false);
        }}
      >
        {open && (
          <Modal title="Menu" menu close={() => setOpen(false)} label={c.close}>
            <div className="chapters">
              {ids.map((id, i) => (
                <a
                  key={id}
                  aria-current={id === active ? "location" : undefined}
                  href={"#" + id}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey)
                      return;
                    e.preventDefault();
                    choose(id, links[i]);
                  }}
                >
                  <span>
                    <KineticPixelText>{links[i]}</KineticPixelText>{" "}
                    <sup>0{i + 1}</sup>
                  </span>
                </a>
              ))}
            </div>
            <div className="meta">
              <div>
                <small>{m.place}</small>
                <Clock lang={lang} />
              </div>
              <div>
                <small>{m.availability}</small>
                {m.status}
              </div>
              <div>
                <small>Email</small>
                <a href={"mailto:" + email}>{email}</a>
              </div>
              <div>
                <small>{m.social}</small>
                {Object.entries(socials).map(([n, url]) => (
                  <a key={n} href={url} target="_blank" rel="noreferrer">
                    {n}{" "}
                  </a>
                ))}
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
      {pixTitle && (
        <Pix
          title={pixTitle}
          label={pixTitle}
          lang={lang}
          prepare={preparePix}
          finish={finishPix}
        />
      )}
    </>
  );
}
export function Clock({ lang }: { lang: Language }) {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Tashkent",
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const timer = setInterval(tick, 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="clock">
      {copy[lang].time} · {time} UZT
    </span>
  );
}
function Form({ lang }: { lang: Language }) {
  const [state, setState] = useState<"" | "sending" | "success" | "error">("");
  const t = languages[lang].myContact;
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (state === "sending") return;
    setState("sending");
    try {
      const { default: client } = await import("@emailjs/browser");
      await client.sendForm(
        "service_7g0ucee",
        "template_ex8l8db",
        form,
        "3Nx52LHvaX9_q1an6",
      );
      form.reset();
      setState("success");
    } catch {
      setState("error");
    }
  }
  return (
    <form
      id="message-form"
      onSubmit={send}
      onInput={() => {
        if (state !== "sending") setState("");
      }}
    >
      {[t.namePlaceholder, t.emailPlaceholder, t.msgPlaceholder].map(
        (label, i) => (
          <label key={i}>
            {i === 2 ? (
              <textarea required name="message" placeholder=" " />
            ) : (
              <input
                required
                name={i ? "user_email" : "user_name"}
                type={i ? "email" : "text"}
                autoComplete={i ? "email" : "name"}
                placeholder=" "
              />
            )}
            <span>{label}</span>
          </label>
        ),
      )}
      <div>
        <Magnetic primary disabled={state === "sending"}>
          {state === "success" ? "✓" : state === "sending" ? "…" : t.sendBtn}
        </Magnetic>
        <p role="status">
          {state === "success" || state === "error" ? t[state] : ""}
        </p>
      </div>
    </form>
  );
}
export function Footer({ lang }: { lang: Language }) {
  const c = copy[lang];
  const [toast, setToast] = useState("");
  useEffect(() => {
    if (!toast) return;
    const timeout = setTimeout(() => setToast(""), 2300);
    return () => clearTimeout(timeout);
  }, [toast]);
  async function duplicate() {
    try {
      await navigator.clipboard.writeText(email);
      setToast(c.copied);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.getElementById("email")!);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setToast("Ctrl / ⌘ + C");
    }
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact-grid">
          <div>
            <h2>
              <a href={"mailto:" + email}>
                <KineticPixelText>
                  {(split) => (
                    <Roll alternate={split(studio[lang].swap)}>
                      {split(c.cta)}
                    </Roll>
                  )}
                </KineticPixelText>
              </a>
            </h2>
            <button
              className="copy-mail"
              aria-label={c.copy + " " + email}
              onClick={duplicate}
            >
              <Roll alternate={toast || c.copy + " ⌘C"}>
                <b id="email">{toast || email}</b>
              </Roll>
              <Copy size={17} />
            </button>
            <span className="sr-only" role="status">
              {toast}
            </span>
            <div className="networks">
              {Object.entries(socials).map(([name, url]) => (
                <a key={name} href={url} target="_blank" rel="noreferrer">
                  <Roll>{name} ↗</Roll>
                </a>
              ))}
            </div>
          </div>
          <Form lang={lang} />
        </div>
        <div className="bottom flex items-center flex-wrap justify-between gap-5">
          <Clock lang={lang} />
          <span>© {new Date().getFullYear()} Shodiyorov</span>
          <a className="icon" aria-label="Top" href="#home">
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
      <div className="watermark" aria-hidden>
        <KineticPixelText>SHODIYOROV</KineticPixelText>
      </div>{" "}
    </footer>
  );
}
