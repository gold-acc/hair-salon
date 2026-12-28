
"use client";

import { useEffect, useState } from "react";

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const hideTimer = window.setTimeout(() => {
      setLeaving(true);
    }, 2300);

    const removeTimer = window.setTimeout(() => {
      setVisible(false);
    }, 3100);

    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`splash-screen ${leaving ? "splash-leaving" : ""}`}>
      <div className="splash-content">
        <div className="splash-symbol">✧</div>

        <h1>THALASSA</h1>

        <div className="splash-line" />

        <p>For Your Beauty, We Choose the Finest Care.</p>
      </div>

      <div className="splash-bottom">
        MEDITERRANEAN BEAUTY
      </div>
    </div>
  );
}
