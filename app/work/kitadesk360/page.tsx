import type { Metadata } from "next";
import { asset } from "../../asset";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { Spark, WhatsApp } from "../../components/Icons";
import Rail from "../../components/Rail";
import Title from "../../components/Title";
import { profile } from "../../data";

export const metadata: Metadata = {
  title: "KitaDesk360 case study | Syarifah Radzi",
  description: "How I built a shared workspace app for sales teams with React Native, Expo, TypeScript and Firebase.",
  alternates: { canonical: "/work/kitadesk360/" },
};

const screens = [
  ["dashboard", "Team dashboard with announcements and open items"],
  ["kpis", "Monthly KPIs with progress rings"],
  ["week", "Team calendar in week view"],
  ["deals", "Deals board with stages and team revenue"],
  ["chat", "Team channel with messages and a mention"],
  ["claims", "Expense claims waiting for approval"],
  ["ask", "Ask page answering who is behind on KPI"],
];

const features = [
  { name: "Plan", text: "A shared calendar, appointments, meetings and tasks. Work given to someone waits until they accept it, and each person drags their own priorities into order." },
  { name: "Talk", text: "A team channel, private direct messages and announcements, with mentions and unread counts." },
  { name: "Sell", text: "KPIs counted from real work, a deals board from lead to won or lost, and a shared client list." },
  { name: "Claim", text: "A receipt scanner that fills in the amount, date and shop on the device. The photo is never uploaded." },
  { name: "Stay informed", text: "Reminders and push notifications, with personal choices and quiet hours." },
  { name: "Ask", text: "Ready-made questions, such as who is behind on KPI, answered inside the app from its own numbers." },
];

const facts = [
  { value: "599", label: "automated tests" },
  { value: "286", label: "WCAG AA contrast checks" },
  { value: "71", label: "security rules tests" },
  { value: "18", label: "MCP server tests" },
  { value: "~330", label: "TypeScript files" },
  { value: "~29,000", label: "lines of code" },
];

export default function KitaDesk360() {
  return (
    <div className="page">
      <Header page="work" />
      <main className="work">
        <h1 className="sr-only">KitaDesk360 case study</h1>
        <Title word="KITADESK360" />

        <div className="stage">
          <img className="flower flower-right" src={asset("/flower-right.webp")} alt="" width={900} height={1043} />
          <img className="flower flower-left" src={asset("/flower-left.webp")} alt="" width={900} height={915} />

          <div className="sheet">
            <section className="policy">
              <h2>Overview</h2>
              <p>
                KitaDesk360 is a shared workspace for a sales team. Everyone joins with a code and works from the same live data, on Android or the web. I took it from
                idea to release as the sole developer.
              </p>
              <p className="mono">React Native, Expo, TypeScript, Firebase, MCP</p>
              <p>Version 1.4.0, December 2026. The Android app is available on request.</p>
              <div className="study-links">
                <a className="pill" href="https://kitadesk360.norsyarifah.my" target="_blank" rel="noopener noreferrer">
                  Live demo
                </a>
              </div>
            </section>

            <section>
              <Rail title="Screens" className="screens">
                {screens.map(([name, alt]) => (
                  <li key={name}>
                    <img src={asset(`/full/kita-${name}.webp`)} alt={alt} width={780} height={1688} loading="lazy" />
                  </li>
                ))}
              </Rail>
            </section>

            <section className="policy">
              <h2>The problem</h2>
              <p>A sales team&rsquo;s work is often spread over a calendar, a chat group and a spreadsheet, so nobody sees the whole picture.</p>
              <p>
                The app gives each person their own view. The head of sales sees the workload and what is overdue. A sales executive sees what to do next.
              </p>
            </section>

            <section className="skills">
              <h2>
                What it does <Spark />
              </h2>
              <dl>
                {features.map((f) => (
                  <div key={f.name}>
                    <dt>{f.name}</dt>
                    <dd>{f.text}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="policy">
              <h2>How it works</h2>
              <p>
                <b>Security without a server.</b> The app talks straight to the database, so the database decides who can see and change every item. There are three roles, and
                an item can be for the team, for chosen people or private. Even the owner can&rsquo;t open someone else&rsquo;s private item.
              </p>
              <p>
                <b>Push notifications without a server.</b> The sender&rsquo;s app checks what each person wants to receive, then sends the notification through the Expo Push
                Service.
              </p>
              <p>
                <b>Answers for AI assistants.</b> A read-only MCP server lets an assistant answer questions about KPIs, workload and deals in the demo team. It uses the same
                counting code as the app, so the numbers match.
              </p>
            </section>

            <section className="policy">
              <h2>A challenge I fixed</h2>
              <p>
                Before release, I wrote tests that try to break the Firestore security rules on the Firebase emulator. The first run found nine gaps. One would have let an old
                approval bring a removed person back into the team.
              </p>
              <p>I fixed all nine before release, and the tests now guard against them coming back.</p>
            </section>

            <section className="policy">
              <h2>Checked on every push</h2>
              <p>
                GitHub Actions runs the app tests, ESLint and TypeScript checks on every push to the main branch. Vercel deploys the web app automatically from the same branch.
              </p>
            </section>

            <section>
              <h2>
                Quality in numbers <Spark />
              </h2>
              <dl className="facts">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="closing">
              <h2>
                Let&rsquo;s create something <em>Together</em>
              </h2>
              <a className="pill" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsApp /> Send me a message <Spark />
              </a>
            </section>
            <Footer />
          </div>
        </div>
      </main>
    </div>
  );
}
