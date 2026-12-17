"use client";

import { useRef, useState } from "react";
import { asset } from "../asset";
import { apps, hongKong, landingPages, websites, type Project } from "../data";
import { Arrow } from "./Icons";
import Preview from "./Preview";
import Rail from "./Rail";

const external = { target: "_blank", rel: "noopener noreferrer" };
const groups: { title: string; items: Project[] }[] = [
  { title: "Websites", items: websites },
  { title: "Landing pages", items: landingPages },
  { title: "Hong Kong clients", items: hongKong },
];
const filters = [
  { title: "All", count: groups.reduce((n, g) => n + g.items.length, apps.length) },
  ...groups.map((g) => ({ title: g.title, count: g.items.length })),
  { title: "Apps", count: apps.length },
];

export default function Showcase() {
  const [active, setActive] = useState("All");
  const top = useRef<HTMLDivElement>(null);
  const shown = (title: string) => active === "All" || active === title;

  const choose = (title: string, button: HTMLButtonElement) => {
    setActive(title);
    button.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    const bar = button.closest<HTMLElement>(".filters");
    if (top.current && bar && top.current.getBoundingClientRect().top < bar.getBoundingClientRect().top - 2) {
      top.current.scrollIntoView({ block: "start", behavior: "instant" });
    }
  };

  return (
    <>
      <div ref={top} className="filters-top" />
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button key={f.title} aria-pressed={active === f.title} onClick={(e) => choose(f.title, e.currentTarget)}>
            {f.title} <b>{f.count}</b>
          </button>
        ))}
      </div>

      {groups
        .filter((g) => shown(g.title))
        .map((g) => (
          <section key={g.title}>
            <Rail title={g.title}>
              {g.items.map((p) => (
                <li key={p.image} className="card">
                  <Preview name={p.name} image={p.image} url={p.url} width={960} height={600} />
                  <h3>{p.name}</h3>
                  <p>{p.about}</p>
                  <div className="card-foot">
                    <span>{p.sector}</span>
                    {p.url && (
                      <a className="visit" href={p.url} aria-label={`Visit ${p.name} site`} {...external}>
                        Visit site
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </Rail>
          </section>
        ))}

      {shown("Apps") && (
        <section>
          <Rail title="Apps and prototypes">
            {apps.map((a) => (
              <li key={a.name} className="card app">
                <div className={a.images.length > 1 ? "phones" : "shot"}>
                  {a.images.map((src) => (
                    <img key={src} src={asset(`/work/${src}.webp`)} alt={`${a.name} screen`} loading="lazy" />
                  ))}
                </div>
                <h3>{a.name}</h3>
                <p className="mono">{a.stack}</p>
                <p>{a.about}</p>
                {a.demo && (
                  <a className="more" href={a.demo} {...external}>
                    Open the demo <Arrow />
                  </a>
                )}
              </li>
            ))}
          </Rail>
        </section>
      )}
    </>
  );
}
