import React from "react"
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom"

import HomePage from "./pages/Home/Home"
import SkillDirectoryPage from "./pages/SkillDirectory/SkillDirectory"
import RegisterPage from "./pages/Register/Register"
import SinglePostTemplatePage from "./templates/SinglePostTemplate/SinglePostTemplate"

function AppRoutes() {
  const location = useLocation()

  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={<HomePage />} />
      <Route path="/HomePage" element={<HomePage />} />
      <Route path="/SkillDirectoryPage" element={<SkillDirectoryPage />} />
      <Route path="/RegisterPage" element={<RegisterPage />} />
      <Route path="/post/post/:post_id" element={<SinglePostTemplatePage />} />
    </Routes>
  )
}

export default function App() {
  return (
    <Router>
      <div className="app">
        <AppRoutes />
      </div>
    </Router>
  )
}