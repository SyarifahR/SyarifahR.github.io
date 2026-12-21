import type { Metadata } from "next";
import { asset } from "../asset";
import Header from "../components/Header";
import { Spark, WhatsApp } from "../components/Icons";
import Showcase from "../components/Showcase";
import Title from "../components/Title";
import { copyright, profile } from "../data";

export const metadata: Metadata = {
  title: "Projects | Syarifah Radzi",
  alternates: { canonical: "/work/" },
};

export default function Work() {
  return (
    <div className="page">
      <Header page="work" />
      <main className="work">
        <h1 className="sr-only">All projects by {profile.name}</h1>
        <Title word="MY WORK" />

        <div className="stage">
          <img className="flower flower-right" src={asset("/flower-right.webp")} alt="" width={900} height={1043} />
          <img className="flower flower-left" src={asset("/flower-left.webp")} alt="" width={900} height={915} />

          <div className="sheet">
            <Showcase />
            <section className="closing">
              <h2>
                Let&rsquo;s create something <em>Together</em>
              </h2>
              <a className="pill" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsApp /> Send me a message <Spark />
              </a>
            </section>
            <footer>
              <span className="thanks">
                Thank you for visiting <Spark />
              </span>
              <small>{copyright}</small>
            </footer>
          </div>
        </div>
      </main>
    </div>
  );
}
