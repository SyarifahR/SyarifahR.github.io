"use client";

import { useEffect, useRef, useState } from "react";
import { Spark } from "./Icons";

type Props = { title: string; action?: React.ReactNode; className?: string; children: React.ReactNode };

export default function Rail({ title, action, className = "", children }: Props) {
  const row = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: true });

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft > el.scrollWidth - el.clientWidth - 4 });
    update();
    const watch = new ResizeObserver(update);
    watch.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      watch.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);

  const move = (dir: 1 | -1) => row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <>
      <div className="rail-head">
        <h2>
          {title} <Spark />
        </h2>
        {action}
        {!(edge.start && edge.end) && (
          <div className="rail-nav">
            <button className="round" aria-label={`Previous ${title}`} disabled={edge.start} onClick={() => move(-1)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M20 12H4M10 6l-6 6 6 6" />
              </svg>
            </button>
            <button className="round" aria-label={`Next ${title}`} disabled={edge.end} onClick={() => move(1)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M4 12h16M14 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        )}
      </div>
      <ul ref={row} className={`rail ${className}`}>
        {children}
      </ul>
    </>
  );
}
