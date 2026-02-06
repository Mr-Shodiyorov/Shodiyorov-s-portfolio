import React from "react";
import "./ErrorPage.css";
import { Link } from "react-router-dom";
import CursorBlur from "../../components/CursonBlur/CursonBlur";
import { useTranslation, Trans } from "react-i18next";
import ClickSpark from "@/component/ClickSpark";

export default function ErrorPage() {
  const { t } = useTranslation();

  return (
    <>
      <ClickSpark
        sparkColor="#fff"
        sparkSize={12}
        sparkRadius={20}
        sparkCount={10}
        duration={400}
        easing="ease-out"
        extraScale={1.5}
      >
        <div className="error__main">
          <div className="container">
            <div className="error__inner">
              <h2 className="error__title">{t("errorPage.title")}</h2>
              <p className="error__text">
                <Trans i18nKey="errorPage.text">
                  Somehow, this page is not founded. <br />
                  Sorry for that :)
                </Trans>
              </p>
              <Link className="error__back" to="/">
                {t("errorPage.back")}
              </Link>
            </div>
          </div>
        </div>
        <CursorBlur />
      </ClickSpark>
    </>
  );
}
