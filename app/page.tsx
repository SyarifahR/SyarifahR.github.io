import type { Metadata } from "next";
import { asset } from "./asset";
import { Arrow, Code, Globe, LinkedIn, Mail, Pin, Spark, WhatsApp } from "./components/Icons";
import Footer from "./components/Footer";
import Header from "./components/Header";
import AppCard from "./components/AppCard";
import Preview from "./components/Preview";
import Rail from "./components/Rail";
import Title from "./components/Title";
import ToolIcon from "./components/ToolIcon";
import { apps, education, experience, featured, moreTools, profile, steps, tools } from "./data";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const external = { target: "_blank", rel: "noopener noreferrer" };
const two = (n: number) => String(n).padStart(2, "0");

export default function Home() {
  return (
    <div className="page">
      <Header page="home" />

      <main>
        <section className="hero">
          <Title word="PORTFOLIO" />
          <img
            className="portrait"
            src={asset("/portrait.webp")}
            alt={`${profile.name}, smiling and holding a white cat`}
            width={892}
            height={1150}
            fetchPriority="high"
          />
          <div className="hero-left">
            <h1>I build websites and mobile apps that work for people</h1>
            <a className="pill" href={profile.whatsapp} {...external}>
              <WhatsApp /> WhatsApp me <Spark />
            </a>
            <p className="signature">{profile.name}</p>
          </div>
          <div className="hero-right">
            <p>
              I&rsquo;m a web and mobile app developer with 4+ years of experience, taking projects from first design to
              launch and tracking.
            </p>
            <p className="place">
              <span>
                Based in Kuala Lumpur
                <br />
                Clients across Asia
              </span>
              <Globe />
            </p>
          </div>
        </section>

        <div className="stage">
          <img className="flower flower-right" src={asset("/flower-right.webp")} alt="" width={900} height={1043} />
          <img className="flower flower-left" src={asset("/flower-left.webp")} alt="" width={900} height={915} />

          <div className="sheet">
            <section id="projects">
              <Rail
                title="Selected projects"
                className="projects"
                action={
                  <a className="more all" href={asset("/work/")}>
                    View all projects <Arrow />
                  </a>
                }
              >
                {featured.map((p, i) => (
                  <li key={p.name}>
                    <span className="no">{two(i + 1)}</span>
                    <h3>{p.name}</h3>
                    <p>{p.about}</p>
                    <Preview name={p.name} image={p.image} url={p.url} width={960} height={720} />
                    <div className="tags">
                      {p.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <a className="visit" href={p.url} aria-label={`Visit ${p.name} site`} {...external}>
                      Visit site
                    </a>
                  </li>
                ))}
              </Rail>
            </section>

            <section id="apps">
              <Rail
                title="Mobile apps"
                action={
                  <a className="more all" href={asset("/work/")}>
                    View all projects <Arrow />
                  </a>
                }
              >
                {apps
                  .filter((a) => a.web)
                  .map((a) => (
                    <AppCard key={a.name} app={a} />
                  ))}
              </Rail>
            </section>

            <div className="split">
              <section className="process">
                <h2>
                  My process <Spark />
                </h2>
                <ol>
                  {steps.map((s, i) => (
                    <li key={s.step}>
                      <span className="no">{two(i + 1)}</span>
                      <h3>{s.step}</h3>
                      <p>{s.text}</p>
                    </li>
                  ))}
                </ol>
                <div className="arc">
                  <img src={asset("/flower-stem.webp")} alt="" width={900} height={1005} loading="lazy" />
                  <p>A clear process, so you always know what comes next.</p>
                </div>
              </section>

              <section className="tools">
                <h2>
                  Tools I use <Spark />
                </h2>
                <ul>
                  {tools.map((t) => (
                    <li key={t}>
                      <ToolIcon name={t} />
                      {t}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section className="skills">
              <h2>
                More skills and tools <Spark />
              </h2>
              <dl>
                {moreTools.map((m) => (
                  <div key={m.group}>
                    <dt>{m.group}</dt>
                    <dd>{m.items}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section id="experience">
              <h2>
                Experience <Spark />
              </h2>
              <div className="jobs">
                {experience.map((j) => (
                  <article key={j.company}>
                    <p className="when">{j.when}</p>
                    <p className="story">{j.text}</p>
                    <h3 className="mono">{j.company}</h3>
                    <p className="mono">{j.role}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="education">
              <h2>
                Education <Spark />
              </h2>
              <ul>
                {education.map((e) => (
                  <li key={e.title}>
                    {e.title}
                    <span>{e.place}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="contact" className="contact">
              <h2>
                Let&rsquo;s create something <em>Together</em>
              </h2>
              <div className="ask">
                <h3>Have a project in mind?</h3>
                <p>Tell me about it. WhatsApp is the quickest way to reach me.</p>
                <a className="pill" href={profile.whatsapp} {...external}>
                  <WhatsApp /> Send me a message <Spark />
                </a>
              </div>
              <ul className="reach">
                <li>
                  <Mail />
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </li>
                <li>
                  <LinkedIn />
                  <a href={profile.linkedin} {...external}>
                    LinkedIn: syarifahradzi
                  </a>
                </li>
                <li>
                  <Code />
                  <a href={profile.github} {...external}>
                    GitHub: SyarifahR
                  </a>
                </li>
                <li>
                  <Pin />
                  Kuala Lumpur, Malaysia
                </li>
              </ul>
            </section>

            <Footer />
          </div>
        </div>
      </main>
    </div>
  );
}
