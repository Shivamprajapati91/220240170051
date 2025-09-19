import React from "react";
import { Link } from "react-router-dom";

const StatsPage = ({ mappings }) => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Shortened URL Statistics</h2>
      {mappings.length === 0 ? (
        <p>No URLs shortened yet.</p>
      ) : (
        <ul>
          {mappings.map((m, i) => (
            <li key={i} className="mb-3">
              <p><b>Original:</b> {m.longUrl}</p>
              <p>
                <b>Short:</b>{" "}
                <Link to={`/${m.shortcode}`} className="text-blue-600">
                  {window.location.origin}/{m.shortcode}
                </Link>
              </p>
              <p><b>Expires At:</b> {new Date(m.expiresAt).toLocaleString()}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default StatsPage;
