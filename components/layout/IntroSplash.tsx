"use client";

import { useEffect, useState } from "react";

const TOTAL_MS = 3600;

/** Opening animation: a plane flies in, then the view zooms out into the site.
 *  Plays once per browser session. The <html data-intro> flag is set by an inline
 *  script in layout.tsx so repeat visits never flash the splash. */
export function IntroSplash() {
  const [done, setDone] = useState(false);

  const finish = () => {
    try { sessionStorage.setItem("intro", "1"); } catch { /* storage can be blocked */ }
    document.documentElement.dataset.intro = "seen";
    setDone(true);
  };

  useEffect(() => {
    if (document.documentElement.dataset.intro !== "playing") { setDone(true); return; }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { finish(); return; }
    const t = window.setTimeout(finish, TOTAL_MS);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (done) return null;

  return (
    <div className="intro-splash" aria-hidden="true">
      <div className="intro-stage">
        <div className="intro-glow" />
        <span className="intro-cloud intro-cloud-a" />
        <span className="intro-cloud intro-cloud-b" />
        <span className="intro-cloud intro-cloud-c" />

        <svg className="intro-trail" viewBox="0 0 1000 600" preserveAspectRatio="none">
          <path d="M-20 560 C 260 520, 420 380, 560 300" fill="none" stroke="#d49a22" strokeWidth="3"
            strokeDasharray="6 12" strokeLinecap="round" pathLength={1} />
        </svg>

        <div className="intro-plane">
          <svg viewBox="0 0 240 90" width="240" height="90">
            <g fill="#fff">
              <path d="M10 46 C 10 38, 60 30, 150 32 L 205 36 C 228 38, 238 44, 238 47 C 238 52, 226 56, 200 58 L 150 60 C 60 62, 10 56, 10 46 Z" />
              <path d="M96 38 L 142 6 L 160 6 L 136 40 Z" fill="#efe8f0" />
              <path d="M96 56 L 142 86 L 160 86 L 136 56 Z" fill="#efe8f0" />
              <path d="M18 42 L 6 14 L 24 14 L 50 38 Z" fill="#efe8f0" />
            </g>
            <path d="M12 47 C 40 44, 120 44, 236 47" stroke="#d49a22" strokeWidth="3" fill="none" />
            <g fill="#3f1a46" opacity=".75">
              <circle cx="190" cy="43" r="3" /><circle cx="176" cy="43" r="3" /><circle cx="162" cy="43" r="3" />
              <circle cx="148" cy="43" r="3" /><circle cx="134" cy="43" r="3" /><circle cx="120" cy="43" r="3" />
            </g>
          </svg>
        </div>

        <div className="intro-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/logo.png" alt="" width={887} height={370} />
          <p>Pune to the world</p>
        </div>
      </div>
      <button type="button" className="intro-skip" onClick={finish} aria-hidden="false">Skip</button>
    </div>
  );
}
