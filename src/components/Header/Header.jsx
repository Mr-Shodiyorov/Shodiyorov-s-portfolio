import React from "react";
import mainLogo from "../../assets/main-logo.svg";
import burger from "../../assets/burger.png";
import "./Header.css";
import { Link } from "react-router-dom";
export default function Header() {
  function openHiddenList(el) {
    document.querySelector(".hidden__list").classList.toggle("add-flex");
  }
  function hideList() {
    document.querySelector(".hidden__list").classList.remove("add-flex");
  }

  let count1 = 0;
  window.onscroll = () => {
    if (window.scrollY >= count1) {
      document.querySelector("header").classList.add("hide");
      count1 = window.scrollY;
    } else {
      document.querySelector("header").classList.remove("hide");
      count1 = window.scrollY;
    }
  };

  return (
    <>
      <header>
        <div className="container">
          <div id="main" className="header__inner">
            <a href="#main" className="header__logo-link">
              <img className="main-logo" src={mainLogo} alt="" />
            </a>
            <div className="header__from-logo">
              <ul className="header__list">
                <li className="header__item">
                  <a href="#about" className="header__item-link">
                    About me
                  </a>
                </li>
                <li className="header__item">
                  <a href="#skills" className="header__item-link">
                    My skills
                  </a>
                </li>
                <li className="header__item">
                  <a href="#projects" className="header__item-link">
                    My Projects
                  </a>
                </li>
              </ul>
              <div className="header__contact-div">
                <a href="#contact" className="header__contact-link">
                  <button className="header__contact-btn">Contact me</button>
                </a>
              </div>
              <img
                src={burger}
                alt=""
                className="burger-btn"
                onClick={openHiddenList}
              />
              <ul className="hidden__list">
                <li className="header__item">
                  <a
                    onClick={hideList}
                    href="#about"
                    className="header__item-link"
                  >
                    About me
                  </a>
                </li>
                <li className="header__item">
                  <a
                    onClick={hideList}
                    href="#skills"
                    className="header__item-link"
                  >
                    My skills
                  </a>
                </li>
                <li className="header__item">
                  <a
                    onClick={hideList}
                    href="#projects"
                    className="header__item-link"
                  >
                    My Projects
                  </a>
                </li>
                <li className="header__item">
                  <a
                    onClick={hideList}
                    href="#contact"
                    className="header__contact-link"
                  >
                    <button className="header__contact-btn">Contact me</button>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
