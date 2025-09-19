import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { logEvent } from "../utils/logger";

const RedirectHandler = ({ mappings }) => {
  const { shortcode } = useParams();

  useEffect(() => {
    const mapping = mappings.find((m) => m.shortcode === shortcode);
    if (!mapping) {
      logEvent("error", "Shortcode not found", { shortcode });
      alert("Invalid shortcode!");
      return;
    }

    if (new Date(mapping.expiresAt) < new Date()) {
      logEvent("error", "URL expired", { shortcode });
      alert("This link has expired.");
      return;
    }

    logEvent("info", "Redirecting", { shortcode, longUrl: mapping.longUrl });
    window.location.href = mapping.longUrl;
  }, [shortcode, mappings]);

  return <p>Redirecting...</p>;
};

export default RedirectHandler;
