import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import mainLogo from "../../assets/main-logo.svg";
import "./Header.css";

export default function Header() {
  const { t, i18n } = useTranslation();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  useEffect(() => {
    const controlHeader = () => {
      if (typeof window !== "undefined") {
        if (window.scrollY > lastScrollY && window.scrollY > 80) {
          setIsVisible(false);
          setIsMenuOpen(false);
        } else {
          setIsVisible(true);
        }
        setLastScrollY(window.scrollY);
      }
    };
    window.addEventListener("scroll", controlHeader);
    return () => window.removeEventListener("scroll", controlHeader);
  }, [lastScrollY]);

  return (
    <>
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed-header"
      >
        <div className="container">
          <div className="header__inner">
            <a href="#main" className="header__logo-link">
              <img className="main-logo" src={mainLogo} alt="Logo" />
            </a>

            <div className="header__from-logo">
              <select 
                className="lang-select" 
                onChange={(e) => changeLanguage(e.target.value)}
                value={i18n.language}
              >
                <option value="en">EN</option>
                <option value="ru">RU</option>
                <option value="uz">UZ</option>
              </select>

              <ul className="header__list">
                <li><a href="#about" className="header__item-link">{t("Headerabout")}</a></li>
                <li><a href="#skills" className="header__item-link">{t("skills")}</a></li>
                <li><a href="#projects" className="header__item-link">{t("projects")}</a></li>
              </ul>

              <div className="header__contact-div">
                <a href="#contact" className="header__contact-link">
                  <button className="header__contact-btn">{t("contact")}</button>
                </a>
              </div>

              {/* Burger Button */}
              <div 
                className={`burger-icon ${isMenuOpen ? "open" : ""}`} 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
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
                      <li><a onClick={() => setIsMenuOpen(false)} href="#about">{t("Headerabout")}</a></li>
                      <li><a onClick={() => setIsMenuOpen(false)} href="#skills">{t("skills")}</a></li>
                      <li><a onClick={() => setIsMenuOpen(false)} href="#projects">{t("projects")}</a></li>
                      <li>
                        <a onClick={() => setIsMenuOpen(false)} href="#contact">
                          <button className="header__contact-btn">{t("contact")}</button>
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
    </>
  );
}