import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import BlueprintGenerator from "./pages/BlueprintGenerator";
import MockInterview from "./pages/MockInterview";
import AgentOverview from "./pages/AgentOverview";
import "./premium.css";

export default function App() {
  useEffect(() => {
    const stored = localStorage.getItem("team-vibe-theme");
    const dark = stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", dark);
  }, []);
  return <BrowserRouter><Routes>
    <Route path="/" element={<Dashboard />} />
    <Route path="/blueprint" element={<BlueprintGenerator />} />
    <Route path="/interview" element={<MockInterview />} />
    <Route path="/agents" element={<AgentOverview />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></BrowserRouter>;
}
