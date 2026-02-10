import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";
import mainLogo from "../../assets/main-logo.svg";
import "./Header.css";

export default function Header() {
  const { t, i18n } = useTranslation();
  const shouldReduceMotion = useReducedMotion();

  const [isVisible, setIsVisible] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // lastScrollY endi state emas — re-render qilmaydi
  const lastScrollYRef = useRef(0);
  const tickingRef = useRef(false);

  const changeLanguage = useCallback(
    (lng) => {
      i18n.changeLanguage(lng);
    },
    [i18n]
  );

  useEffect(() => {
    const onScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;

      window.requestAnimationFrame(() => {
        const currentY = window.scrollY || 0;
        const lastY = lastScrollYRef.current;

        // pastga tushyapti va 80px dan o'tgan bo‘lsa header yashir
        if (currentY > lastY && currentY > 80) {
          setIsVisible(false);
          setIsMenuOpen(false);
        } else {
          setIsVisible(true);
        }

        lastScrollYRef.current = currentY;
        tickingRef.current = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: 0 }}
      animate={shouldReduceMotion ? { y: 0 } : { y: isVisible ? 0 : -100 }}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.3, ease: "easeInOut" }}
      className="fixed-header"
    >
      <div className="container">
        <div className="header__inner">
          <a href="#main" className="header__logo-link">
            <img className="main-logo" src={mainLogo} alt="Logo" decoding="async" />
          </a>

          <div className="header__from-logo">
            <select
              className="lang-select"
              onChange={(e) => changeLanguage(e.target.value)}
              value={i18n.language}
              aria-label="Select language"
            >
              <option value="en">EN</option>
              <option value="ru">RU</option>
              <option value="uz">UZ</option>
            </select>

            <ul className="header__list">
              <li>
                <a href="#about" className="header__item-link">
                  {t("Headerabout")}
                </a>
              </li>
              <li>
                <a href="#skills" className="header__item-link">
                  {t("skills")}
                </a>
              </li>
              <li>
                <a href="#projects" className="header__item-link">
                  {t("projects")}
                </a>
              </li>
            </ul>

            <div className="header__contact-div">
              <a href="#contact" className="header__contact-link">
                <button type="button" className="header__contact-btn">
                  {t("contact")}
                </button>
              </a>
            </div>

            {/* Burger Button (UI o‘zgarmaydi, faqat accessibility qo‘shildi) */}
            <div
              className={`burger-icon ${isMenuOpen ? "open" : ""}`}
              onClick={() => setIsMenuOpen((v) => !v)}
              role="button"
              tabIndex={0}
              aria-label="Open menu"
              aria-expanded={isMenuOpen}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setIsMenuOpen((v) => !v);
              }}
            >
              <span></span>
              <span></span>
              <span></span>
            </div>

            <AnimatePresence>
              {isMenuOpen && (
                <>
                  <motion.div
                    className="menu-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsMenuOpen(false)}
                  />
                  <motion.ul
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "100%" }}
                    transition={{ type: "tween", duration: 0.3 }}
                    className="hidden__list"
                  >
                    <li>
                      <a onClick={() => setIsMenuOpen(false)} href="#about">
                        {t("Headerabout")}
                      </a>
                    </li>
                    <li>
                      <a onClick={() => setIsMenuOpen(false)} href="#skills">
                        {t("skills")}
                      </a>
                    </li>
                    <li>
                      <a onClick={() => setIsMenuOpen(false)} href="#projects">
                        {t("projects")}
                      </a>
                    </li>
                    <li>
                      <a onClick={() => setIsMenuOpen(false)} href="#contact">
                        <button type="button" className="header__contact-btn">
                          {t("contact")}
                        </button>
                      </a>
                    </li>
                  </motion.ul>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
