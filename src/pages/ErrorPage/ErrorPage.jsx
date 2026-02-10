import React, { lazy, Suspense, useMemo } from "react";
import "./ErrorPage.css";
import { Link } from "react-router-dom";
import { useTranslation, Trans } from "react-i18next";
import { useReducedMotion } from "framer-motion";

import ClickSpark from "@/component/ClickSpark";

// Lazy: og‘ir effect bo‘lishi mumkin
const CursorBlur = lazy(() => import("../../components/CursonBlur/CursonBlur"));

export default function ErrorPage() {
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();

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

  const Wrapper = shouldReduceMotion ? React.Fragment : ClickSpark;
  const wrapperProps = shouldReduceMotion ? {} : sparkProps;

  return (
    <Wrapper {...wrapperProps}>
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

      {!shouldReduceMotion ? (
        <Suspense fallback={null}>
          <CursorBlur />
        </Suspense>
      ) : null}
    </Wrapper>
  );
}
