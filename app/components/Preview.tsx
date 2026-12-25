"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "../asset";
import { trackPreview } from "../track";

type Site = { name: string; url?: string; full: string };
type Props = { name: string; image: string; url?: string; preview?: boolean; width: number; height: number };

function Lightbox({ site, onClose }: { site: Site; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pane = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "playing" | "paused" | "ended" | "failed">("loading");
  const pause = () => setState((s) => (s === "playing" ? "paused" : s));

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  useEffect(() => {
    const el = pane.current;
    if (state !== "playing" || !el) return;
    const end = el.scrollHeight - el.clientHeight;
    const speed = Math.min(200, Math.max(70, end / 40));
    let y = el.scrollTop;
    let last = 0;
    let frame = requestAnimationFrame(function step(now) {
      if (last) y += (Math.min(now - last, 100) / 1000) * speed;
      last = now;
      el.scrollTop = y;
      if (y >= end) setState("ended");
      else frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [state]);

  const toggle = () => {
    if (state === "playing") return setState("paused");
    if (state === "ended" && pane.current) pane.current.scrollTop = 0;
    setState("playing");
  };
  const ready = () => setState(matchMedia("(prefers-reduced-motion: reduce)").matches ? "paused" : "playing");

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label={`${site.name} full page preview`}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
    >
      <div className="lightbox-in">
        <div className="lightbox-head">
          <h2>{site.name}</h2>
          <button className="round" aria-label="Close preview" onClick={() => dialog.current?.close()}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="m5 5 14 14M19 5 5 19" />
            </svg>
          </button>
        </div>
        <div
          ref={pane}
          className="lightbox-pane"
          tabIndex={0}
          role="region"
          aria-label="Page screenshot, scrollable"
          onWheel={pause}
          onPointerDown={pause}
          onTouchStart={pause}
          onKeyDown={pause}
        >
          {state === "loading" && <p className="lightbox-note">Loading the full page&hellip;</p>}
          {state === "failed" && <p className="lightbox-note">The preview didn&rsquo;t load.{site.url && " You can still visit the site below."}</p>}
          <img
            src={asset(`/full/${site.full}.webp`)}
            alt={`Full home page of ${site.name}`}
            onLoad={ready}
            onError={() => setState("failed")}
            hidden={state === "failed"}
          />
        </div>
        <div className="lightbox-foot">
          <button className="pill" onClick={toggle} disabled={state === "loading" || state === "failed"}>
            {state === "playing" ? "Pause" : state === "ended" ? "Replay" : "Play"}
          </button>
          {site.url && (
            <a className="pill solid" href={site.url} target="_blank" rel="noopener noreferrer">
              Visit site
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}

export default function Preview({ name, image, url, preview = Boolean(url), width, height }: Props) {
  const [open, setOpen] = useState(false);
  const show = () => {
    setOpen(true);
    trackPreview(name, "website");
  };
  const img = <img src={asset(`/work/${image}.webp`)} alt={`${name} home page`} width={width} height={height} loading="lazy" />;
  if (!preview) return <div className="shot">{img}</div>;
  return (
    <>
      <button className="shot" onClick={show} aria-label={`Preview the full ${name} page`} aria-haspopup="dialog">
        {img}
        <span className="shot-hint" aria-hidden="true">
          Preview
        </span>
      </button>
      {open && <Lightbox site={{ name, url, full: image.replace("-tall", "") }} onClose={() => setOpen(false)} />}
    </>
  );
}
