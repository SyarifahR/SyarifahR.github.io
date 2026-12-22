import { asset } from "../asset";
import type { App } from "../data";
import { Arrow } from "./Icons";

const external = { target: "_blank", rel: "noopener noreferrer" };

export default function AppCard({ app }: { app: App }) {
  return (
    <li className="card app">
      <div className={app.images.length > 1 ? "phones" : "shot"}>
        {app.images.map((src) => (
          <img key={src} src={asset(`/work/${src}.webp`)} alt={`${app.name} screen`} loading="lazy" />
        ))}
      </div>
      <h3>{app.name}</h3>
      <p className="mono">{app.stack}</p>
      <p>{app.about}</p>
      <div className="app-links">
        {app.web && (
          <a className="more" href={app.web} aria-label={`Open the ${app.name} web app`} {...external}>
            Live demo <Arrow />
          </a>
        )}
        {app.code && (
          <a className="more" href={app.code} aria-label={`${app.name} code on GitHub`} {...external}>
            Code <Arrow />
          </a>
        )}
        {app.demo && (
          <a className="more" href={app.demo} {...external}>
            Open the demo <Arrow />
          </a>
        )}
      </div>
      {app.android && <p className="on-request">Android app available on request</p>}
    </li>
  );
}
