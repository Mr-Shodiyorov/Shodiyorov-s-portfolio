import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Main from './components/Main/Main'
import Projects from './pages/Projects/Projects'
import ProjectsItem from './pages/ProjectItem/ProjectsItem'
import ErrorPage from './pages/ErrorPage/ErrorPage'

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Main />
    },
    {
      path: "/projects",
      element: <Projects />
    },
    {
      path: "/projects/:id",
      element: <ProjectsItem />
    },
    {
      path: "*",
      element: <ErrorPage/>
    }
  ])

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
