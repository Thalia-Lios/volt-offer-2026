"use client";

import { useEffect, useRef, useState } from "react";
import { SECTIONS } from "@/lib/config";

export function Nav() {
  const [active, setActive] = useState(SECTIONS[0].id);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ratios = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          ratios.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        }
        let best = SECTIONS[0].id;
        let bestRatio = 0;
        for (const s of SECTIONS) {
          const r = ratios.get(s.id) ?? 0;
          if (r > bestRatio) {
            bestRatio = r;
            best = s.id;
          }
        }
        if (bestRatio > 0) setActive(best);
      },
      { threshold: [0.12, 0.3, 0.5, 0.75], rootMargin: "-12% 0px -45% 0px" }
    );
    for (const s of SECTIONS) {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  // Keep the active chip in view on small screens.
  useEffect(() => {
    const inner = innerRef.current;
    if (!inner) return;
    const el = inner.querySelector<HTMLAnchorElement>(".nav-link.active");
    el?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [active]);

  function go(e: React.MouseEvent, id: string) {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    try {
      history.replaceState(null, "", `#${id}`);
    } catch {
      /* ignore */
    }
  }

  return (
    <>
      <nav className="nav" aria-label="Ενοτητες">
        <div className="nav-inner" ref={innerRef}>
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={(e) => go(e, s.id)}
              className={`nav-link ${active === s.id ? "active" : ""}`}
            >
              {s.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="progress" aria-hidden="true">
        {SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={(e) => go(e, s.id)}
            className={active === s.id ? "active" : ""}
            title={s.label}
          />
        ))}
      </div>
    </>
  );
}
