import { asset } from "../asset";
import { copyright } from "../data";
import { Spark } from "./Icons";

export default function Footer() {
  return (
    <footer>
      <span className="thanks">
        Thank you for visiting <Spark />
      </span>
      <small>{copyright}</small>
      <small>
        This site uses cookies. <a href={asset("/privacy/")}>Privacy</a>
      </small>
    </footer>
  );
}
