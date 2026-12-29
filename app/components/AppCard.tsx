import { asset } from "../asset";
import type { App } from "../data";
import AppPreview from "./AppPreview";
import { Arrow } from "./Icons";

const external = { target: "_blank", rel: "noopener noreferrer" };

export default function AppCard({ app }: { app: App }) {
  return (
    <li className="card app">
      <AppPreview app={app} />
      <h3>{app.name}</h3>
      <p className="mono">{app.stack}</p>
      <p>{app.about}</p>
      <div className="app-links">
        {app.web && (
          <a className="more" href={app.web} aria-label={`Open the ${app.name} web app`} {...external}>
            Live demo <Arrow />
          </a>
        )}
        {app.study && (
          <a className="more" href={asset(app.study)} aria-label={`Read the ${app.name} case study`}>
            Case study <Arrow />
          </a>
        )}
        {app.demo && (
          <a className="more" href={app.demo} {...external}>
            Open the demo <Arrow />
          </a>
        )}
      </div>
      {app.note && <p className="on-request">{app.note}</p>}
      {app.android && <p className="on-request">Android app available on request</p>}
    </li>
  );
}
