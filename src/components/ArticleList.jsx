import { Link } from "react-router";
import { publishedArticles } from "../lib/data.js";

export default function ArticleList() {
  return (
    <ul className="border-t border-rule">
      {publishedArticles.map((article) => (
        <li key={article.link} className="border-b border-rule">
          <Link
            to={article.link}
            title={article.title}
            className="group block py-4 sm:flex sm:items-baseline sm:justify-between sm:gap-8"
          >
            <h3 className="leading-snug transition-colors group-hover:text-accent group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
              {article.title}
            </h3>
            <p className="mt-1 shrink-0 text-sm tabular-nums text-muted sm:mt-0">
              {article.date}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
