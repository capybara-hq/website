"use client";

import { useEffect, useRef, useState } from "react";
import { dither, wordmark } from "@/lib/bitmaps";
import { MARKETPLACE } from "@/lib/plugins";
import { CHANGELOG, DOCS } from "./Header";
import { LogoMark } from "./pixel";
import { useSite } from "./site";

const MARK = wordmark("CAPYBARA");

/** The dither strip, redrawn for its own width. */
function Dither() {
  const ref = useRef<SVGSVGElement>(null);
  const [art, setArt] = useState<ReturnType<typeof dither> | null>(null);
  useEffect(() => {
    const draw = () => {
      if (ref.current) setArt(dither(ref.current.clientWidth));
    };
    draw();
    addEventListener("resize", draw);
    return () => removeEventListener("resize", draw);
  }, []);
  return (
    <svg
      className="dither"
      ref={ref}
      viewBox={art?.viewBox}
      style={art ? { height: `${art.height}px` } : undefined}
      aria-hidden="true"
    >
      {art && <path fill="currentColor" d={art.d} />}
    </svg>
  );
}

export function Footer() {
  const { t } = useSite();
  const f = t.footer;
  const links: [string, string][] = [
    [DOCS, f.docs],
    [MARKETPLACE, f.marketplace],
    [CHANGELOG, f.changelog],
    ["https://github.com/capybara-hq/core/discussions", f.discuss],
    ["https://github.com/capybara-hq", "GitHub"],
  ];
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Dither />
        <svg className="bigmark px" viewBox={MARK.viewBox} aria-hidden="true">
          <defs>
            <linearGradient id="bigmark-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className="bigmark-top" />
              <stop offset="1" className="bigmark-bottom" />
            </linearGradient>
          </defs>
          <path fill="url(#bigmark-fill)" d={MARK.d} />
        </svg>
        <div className="foot-row">
          <span className="foot-id">
            <LogoMark width={18} height={13} />
            capybarahq.com · {f.license}
          </span>
          <nav className="foot-links">
            {links.map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
