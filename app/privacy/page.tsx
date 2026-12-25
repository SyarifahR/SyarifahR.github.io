import type { Metadata } from "next";
import { asset } from "../asset";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Title from "../components/Title";
import { profile } from "../data";

export const metadata: Metadata = {
  title: "Privacy | Syarifah Radzi",
  description: "What this portfolio website records about visits, and how to opt out.",
  alternates: { canonical: "/privacy/" },
};

const external = { target: "_blank", rel: "noopener noreferrer" };

export default function Privacy() {
  return (
    <div className="page">
      <Header />
      <main className="work">
        <h1 className="sr-only">Privacy</h1>
        <Title word="PRIVACY" />

        <div className="stage">
          <img className="flower flower-right" src={asset("/flower-right.webp")} alt="" width={900} height={1043} />

          <div className="sheet">
            <section className="policy">
              <h2>What this site records</h2>
              <p>I use these tools to see how people use my portfolio, so I can improve it. They use cookies, which are small files saved in your browser.</p>
              <ul>
                <li>
                  <b>Google Analytics</b> counts visits and shows which pages and projects people open, what device they use and roughly where they are.
                </li>
                <li>
                  <b>Microsoft Clarity</b> records clicks, scrolling and mouse movement as heatmaps and session replays.
                </li>
                <li>
                  <b>Google Tag Manager</b> loads these tools. It also sets a Google advertising cookie that can link a visit to an ad click.
                </li>
              </ul>
              <p>This site has no forms or accounts, so there is nowhere to type personal details. These cookies last up to about 13 months.</p>
            </section>

            <section className="policy">
              <h2>Who receives it</h2>
              <p>
                Google and Microsoft process this information for me. They may also use it for their own services, including advertising, as explained in the{" "}
                <a href="https://policies.google.com/privacy" {...external}>
                  Google Privacy Policy
                </a>{" "}
                and the{" "}
                <a href="https://www.microsoft.com/privacy/privacystatement" {...external}>
                  Microsoft Privacy Statement
                </a>
                .
              </p>
            </section>

            <section className="policy">
              <h2>Your choices</h2>
              <p>
                You can block or delete cookies in your browser settings, and the site will still work. You can also install the{" "}
                <a href="https://tools.google.com/dlpage/gaoptout" {...external}>
                  Google Analytics opt-out add-on
                </a>
                .
              </p>
              <p>
                Questions? Email me at <a href={`mailto:${profile.email}`}>{profile.email}</a>.
              </p>
              <p className="mono">Last updated 25 December 2026</p>
            </section>

            <Footer />
          </div>
        </div>
      </main>
    </div>
  );
}
