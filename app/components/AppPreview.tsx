"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { asset } from "../asset";
import type { App } from "../data";
import { trackPreview } from "../track";

function AppLightbox({ app, onClose }: { app: App; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pane = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(0);
  const [fits, setFits] = useState(true);
  const [state, setState] = useState<"playing" | "paused" | "ended">("paused");
  const ready = loaded >= app.images.length;
  const pause = () => setState((s) => (s === "playing" ? "paused" : s));

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  const measure = useCallback(() => {
    const el = pane.current;
    if (el) setFits(el.scrollWidth <= el.clientWidth + 2);
  }, []);

  useEffect(() => {
    if (!ready) return;
    measure();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setState("playing");
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [ready, measure]);

  useEffect(() => {
    const el = pane.current;
    if (state !== "playing" || fits || !el) return;
    const timer = setInterval(() => {
      const end = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft >= end - 2) return setState("ended");
      const shots = [...el.querySelectorAll("img")];
      const next = shots.find((img) => img.offsetLeft + img.offsetWidth / 2 > el.scrollLeft + el.clientWidth / 2 + 4);
      const target = next ? next.offsetLeft + next.offsetWidth / 2 - el.clientWidth / 2 : end;
      el.scrollTo({ left: Math.min(end, target), behavior: "smooth" });
    }, 2400);
    return () => clearInterval(timer);
  }, [state, fits]);

  const toggle = () => {
    if (state === "playing") return setState("paused");
    if (state === "ended") pane.current?.scrollTo({ left: 0, behavior: "smooth" });
    setState("playing");
  };

  return (
    <dialog
      ref={dialog}
      className="lightbox apps-box"
      aria-label={`${app.name} screens preview`}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
    >
      <div className="lightbox-in">
        <div className="lightbox-head">
          <h2>{app.name}</h2>
          <button className="round" aria-label="Close preview" onClick={() => dialog.current?.close()}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="m5 5 14 14M19 5 5 19" />
            </svg>
          </button>
        </div>
        <div
          ref={pane}
          className="app-pane"
          tabIndex={0}
          role="region"
          aria-label="App screens, scrollable"
          onWheel={pause}
          onPointerDown={pause}
          onTouchStart={pause}
          onKeyDown={pause}
        >
          {app.images.map((src, i) => (
            <img
              key={src}
              src={asset(`/full/${src}.webp`)}
              alt={`${app.name} screen ${i + 1} of ${app.images.length}`}
              onLoad={() => setLoaded((n) => n + 1)}
              onError={() => setLoaded((n) => n + 1)}
            />
          ))}
        </div>
        <div className="lightbox-foot">
          {fits ? (
            <span />
          ) : (
            <button className="pill" onClick={toggle} disabled={!ready}>
              {state === "playing" ? "Pause" : state === "ended" ? "Replay" : "Play"}
            </button>
          )}
          {app.web ? (
            <a className="pill solid" href={app.web} target="_blank" rel="noopener noreferrer">
              Live demo
            </a>
          ) : app.demo ? (
            <a className="pill solid" href={app.demo} target="_blank" rel="noopener noreferrer">
              Open the demo
            </a>
          ) : null}
        </div>
      </div>
    </dialog>
  );
}

export default function AppPreview({ app }: { app: App }) {
  const [open, setOpen] = useState(false);
  const thumbs = app.cover ? [app.cover] : app.images.slice(0, 3);
  const show = () => {
    setOpen(true);
    trackPreview(app.name, "app");
  };
  return (
    <>
      <button
        className={thumbs.length > 1 ? "phones" : "shot"}
        onClick={show}
        aria-label={`Preview the ${app.name} screens`}
        aria-haspopup="dialog"
      >
        {thumbs.map((src) => (
          <img key={src} src={asset(`/work/${src}.webp`)} alt="" loading="lazy" />
        ))}
        <span className="shot-hint" aria-hidden="true">
          Preview
        </span>
      </button>
      {open && <AppLightbox app={app} onClose={() => setOpen(false)} />}
    </>
  );
}
