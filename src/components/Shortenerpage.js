import React, { useState } from "react";
import { logEvent } from "../utils/logger";

const ShortenerPage = ({ addUrlMapping }) => {
  const [urls, setUrls] = useState([{ longUrl: "", validity: "", shortcode: "" }]);

  const handleChange = (index, field, value) => {
    const newUrls = [...urls];
    newUrls[index][field] = value;
    setUrls(newUrls);
  };

  const handleAddRow = () => {
    if (urls.length < 5) {
      setUrls([...urls, { longUrl: "", validity: "", shortcode: "" }]);
    }
  };

  const handleShorten = () => {
    urls.forEach(({ longUrl, validity, shortcode }) => {
      try {
        if (!longUrl || !/^https?:\\/\\//.test(longUrl)) {
          logEvent("error", "Invalid URL", { longUrl });
          alert("Invalid URL format: " + longUrl);
          return;
        }

        const validityMinutes = validity ? parseInt(validity, 10) : 30;
        if (isNaN(validityMinutes)) {
          logEvent("error", "Invalid validity", { validity });
          alert("Validity must be an integer.");
          return;
        }

        addUrlMapping(longUrl, validityMinutes, shortcode);
        logEvent("info", "URL shortened", { longUrl });
      } catch (err) {
        logEvent("error", "Shortening failed", { error: err.message });
      }
    });
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">URL Shortener</h2>
      {urls.map((row, index) => (
        <div key={index} className="mb-3">
          <input
            type="text"
            placeholder="Enter Long URL"
            value={row.longUrl}
            onChange={(e) => handleChange(index, "longUrl", e.target.value)}
            className="border p-2 mr-2"
          />
          <input
            type="number"
            placeholder="Validity (mins)"
            value={row.validity}
            onChange={(e) => handleChange(index, "validity", e.target.value)}
            className="border p-2 mr-2 w-32"
          />
          <input
            type="text"
            placeholder="Custom Shortcode"
            value={row.shortcode}
            onChange={(e) => handleChange(index, "shortcode", e.target.value)}
            className="border p-2 mr-2 w-40"
          />
        </div>
      ))}
      <button
        onClick={handleAddRow}
        disabled={urls.length >= 5}
        className="bg-gray-400 text-white px-3 py-1 rounded mr-2"
      >
        + Add URL
      </button>
      <button
        onClick={handleShorten}
        className="bg-blue-600 text-white px-3 py-1 rounded"
      >
        Shorten
      </button>
    </div>
  );
};

export default ShortenerPage;
