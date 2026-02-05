import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next"; // i18n hook
import mainLogo from "../../assets/main-logo.svg";
import burger from "../../assets/burger.png";
import "./Header.css";

export default function Header() {
  const { t, i18n } = useTranslation();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Tilni o'zgartirish funksiyasi
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  useEffect(() => {
    const controlHeader = () => {
      if (typeof window !== "undefined") {
        if (window.scrollY > lastScrollY && window.scrollY > 80) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
        setLastScrollY(window.scrollY);
      }
    };

    window.addEventListener("scroll", controlHeader);
    return () => window.removeEventListener("scroll", controlHeader);
  }, [lastScrollY]);

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1 },
    }),
  };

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
            <motion.a
              href="#main"
              className="header__logo-link"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <img className="main-logo" src={mainLogo} alt="Logo" />
            </motion.a>

            <div className="header__from-logo">
              {/* Tilni tanlash selectori */}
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
                <motion.li
                  className="header__item"
                  custom={0}
                  initial="hidden"
                  animate="visible"
                  variants={navVariants}
                >
                  <a href="#about" className="header__item-link">
                    {t("Headerabout")}
                  </a>
                </motion.li>

                <motion.li
                  className="header__item"
                  custom={1}
                  initial="hidden"
                  animate="visible"
                  variants={navVariants}
                >
                  <a href="#skills" className="header__item-link">
                    {t("skills")}
                  </a>
                </motion.li>

                <motion.li
                  className="header__item"
                  custom={2}
                  initial="hidden"
                  animate="visible"
                  variants={navVariants}
                >
                  <a href="#projects" className="header__item-link">
                    {t("projects")}
                  </a>
                </motion.li>
              </ul>

              <motion.div
                className="header__contact-div"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
              >
                <a href="#contact" className="header__contact-link">
                  <motion.button
                    className="header__contact-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {t("contact")}
                  </motion.button>
                </a>
              </motion.div>

              <img
                src={burger}
                alt="Menu"
                className="burger-btn"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              />
              <AnimatePresence>
                {isMenuOpen && (
                  <motion.ul
                    initial={{ x: "100%", opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: "100%", opacity: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 100,
                      damping: 20,
                      duration: 0.2,
                    }}
                    className="hidden__list add-flex"
                  >
                    <li className="header__item">
                      <a
                        onClick={() => setIsMenuOpen(false)}
                        href="#about"
                        className="header__item-link"
                      >
                        {t("Headerabout")}
                      </a>
                    </li>
                    <li className="header__item">
                      <a
                        onClick={() => setIsMenuOpen(false)}
                        href="#skills"
                        className="header__item-link"
                      >
                        {t("skills")}
                      </a>
                    </li>
                    <li className="header__item">
                      <a
                        onClick={() => setIsMenuOpen(false)}
                        href="#projects"
                        className="header__item-link"
                      >
                        {t("projects")}
                      </a>
                    </li>
                    <li className="header__item">
                      <a
                        onClick={() => setIsMenuOpen(false)}
                        href="#contact"
                        className="header__contact-link"
                      >
                        <button className="header__contact-btn">
                          {t("contact")}
                        </button>
                      </a>
                    </li>
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.header>
    </>
  );
}