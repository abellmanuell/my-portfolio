import { Link } from "react-router";

export default function SocialMedias() {
  return (
    <article>
      <ul className="flex items-center justify-center my-8 space-x-3">
        <li>
          <Link className="link" to="https://x.com/abellmanuell">
            X/Twitter
          </Link>
        </li>
        <li aria-hidden="true" className="text-muted">
          ·
        </li>
        <li>
          <Link
            className="link"
            to="https://www.linkedin.com/in/abellmanuell/"
          >
            LinkedIn
          </Link>
        </li>
        <li aria-hidden="true" className="text-muted">
          ·
        </li>
        <li>
          <Link className="link" to="https://github.com/abellmanuell">
            GitHub
          </Link>
        </li>
      </ul>
    </article>
  );
}
