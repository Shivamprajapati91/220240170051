import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ShortenerPage from "./components/ShortenerPage";
import StatsPage from "./components/StatsPage";
import RedirectHandler from "./components/RedirectHandler";
import { logEvent } from "./utils/logger";

const App = () => {
  const [mappings, setMappings] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("mappings") || "[]");
    setMappings(saved);
  }, []);

  const addUrlMapping = (longUrl, validityMinutes, customShortcode) => {
    let shortcode = customShortcode || Math.random().toString(36).substr(2, 5);

    if (mappings.some((m) => m.shortcode === shortcode)) {
      logEvent("error", "Shortcode collision", { shortcode });
      alert(`Shortcode "${shortcode}" already exists.`);
      return;
    }

    const expiresAt = new Date(Date.now() + validityMinutes * 60000).toISOString();
    const newMapping = { longUrl, shortcode, expiresAt };

    const updated = [...mappings, newMapping];
    setMappings(updated);
    localStorage.setItem("mappings", JSON.stringify(updated));
    logEvent("info", "New mapping created", newMapping);
  };

  return (
    <Router>
      <nav className="p-4 bg-gray-200">
        <Link to="/" className="mr-4">Shortener</Link>
        <Link to="/stats">Statistics</Link>
      </nav>
      <Routes>
        <Route path="/" element={<ShortenerPage addUrlMapping={addUrlMapping} />} />
        <Route path="/stats" element={<StatsPage mappings={mappings} />} />
        <Route path="/:shortcode" element={<RedirectHandler mappings={mappings} />} />
      </Routes>
    </Router>
  );
};

export default App;
