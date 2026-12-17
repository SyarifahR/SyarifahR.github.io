import { asset } from "../asset";
import { profile } from "../data";

export default function Header({ page }: { page: "home" | "work" }) {
  return (
    <header className="bar">
      <div className="bar-in">
        <a href={asset("/")}>
          {profile.name} <span className="role">{profile.role}</span>
        </a>
        <nav aria-label="Main">
          <a href={asset("/work/")} aria-current={page === "work" ? "page" : undefined}>
            Projects
          </a>
          <a className="wide-only" href={asset("/#experience")}>
            Experience
          </a>
          <a href={asset("/#contact")}>Contact</a>
        </nav>
      </div>
    </header>
  );
}
