import React, { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

import Header from "../Header/Header";
import Hero from "../Hero/Hero";

// Lazy: pastdagi sectionlar
const About = lazy(() => import("../About/About"));
const Skills = lazy(() => import("../Skills/Skills"));
const MyProjects = lazy(() => import("../MyProjects/MyProjects"));
const ContactMe = lazy(() => import("../ContactMe/ContactMe"));
const Music = lazy(() => import("../Music/Music"));
const CursorBlur = lazy(() => import("../CursonBlur/CursonBlur"));
const ScrollToTop = lazy(() => import("../ScrollToTop/ScrollToTop"));

// ClickSpark (global effect)
import ClickSpark from "../ClickSpark.jsx";

// Minimal: viewport-ga yaqinlashganda render qiladigan wrapper
function LazyInView({ children, rootMargin = "300px" }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          obs.disconnect();
        }
      },
      { rootMargin }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [rootMargin]);

  return <div ref={ref}>{show ? children : null}</div>;
}

export default function Main() {
  const shouldReduceMotion = useReducedMotion();

  // props memo: har renderda yangi object bo‘lmasin
  const sparkProps = useMemo(
    () => ({
      sparkColor: "#fff",
      sparkSize: 12,
      sparkRadius: 20,
      sparkCount: 10,
      duration: 400,
      easing: "ease-out",
      extraScale: 1.5,
    }),
    []
  );

  // Reduce motion bo‘lsa ClickSpark’ni o‘chirib qo‘yamiz (UI “normal” qoladi)
  const Wrapper = shouldReduceMotion ? React.Fragment : ClickSpark;
  const wrapperProps = shouldReduceMotion ? {} : sparkProps;

  return (
    <Wrapper {...wrapperProps}>
      <Header />
      <Hero />

      <Suspense fallback={null}>
        <LazyInView>
          <About />
        </LazyInView>

        <LazyInView>
          <Music />
        </LazyInView>

        <LazyInView>
          <Skills />
        </LazyInView>

        <LazyInView>
          <MyProjects />
        </LazyInView>

        <LazyInView rootMargin="500px">
          <ContactMe />
        </LazyInView>

        {/* effects pastda bo‘lsa ham global — shuning uchun lazy */}
        <LazyInView rootMargin="600px">
          <CursorBlur />
        </LazyInView>

        <ScrollToTop />
      </Suspense>
    </Wrapper>
  );
}
