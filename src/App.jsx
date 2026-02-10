import React, { lazy, Suspense, useMemo } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Route-level lazy imports
const Main = lazy(() => import("./components/Main/Main"));
const Projects = lazy(() => import("./pages/Projects/Projects"));
const ProjectsItem = lazy(() => import("./pages/ProjectItem/ProjectsItem"));
const ErrorPage = lazy(() => import("./pages/ErrorPage/ErrorPage"));

// Minimal fallback (UI ko‘rinishiga deyarli ta’sir qilmaydi)
function PageFallback() {
  return null; // xohlasang spinner qo‘yasan, lekin dizayn o‘zgarmasin deb null qildim
}

export default function App() {
  const router = useMemo(
    () =>
      createBrowserRouter([
        {
          path: "/",
          element: (
            <Suspense fallback={<PageFallback />}>
              <Main />
            </Suspense>
          ),
        },
        {
          path: "/projects",
          element: (
            <Suspense fallback={<PageFallback />}>
              <Projects />
            </Suspense>
          ),
        },
        {
          path: "/projects/:id",
          element: (
            <Suspense fallback={<PageFallback />}>
              <ProjectsItem />
            </Suspense>
          ),
        },
        {
          path: "*",
          element: (
            <Suspense fallback={<PageFallback />}>
              <ErrorPage />
            </Suspense>
          ),
        },
      ]),
    []
  );

  return <RouterProvider router={router} />;
}
