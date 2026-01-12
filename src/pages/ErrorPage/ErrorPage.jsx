import React from "react";
import "./ErrorPage.css";
import { Link } from "react-router-dom";
import CursorBlur from "../../components/CursonBlur/CursonBlur";

export default function ErrorPage() {
  return (
    <>
      <div className="error__main">
        <div className="container">
          <div className="error__inner">
            <h2 className="error__title">404 ERROR</h2>
            <p className="error__text">
              Somehow, this page is not founded. <br />
              Sorry for that :)
            </p>
            <Link className="error__back" to="/">
              Back to home page
            </Link>
          </div>
        </div>
      </div>
      <CursorBlur />
    </>
  );
}
