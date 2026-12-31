import { Link } from "react-router";
import Avatar from "./components/Avatar";

export default function App() {
  return (
    <section className="px-5 min-h-dvh flex flex-col items-center justify-center">
      <p className="italic text-muted">Hello, world!</p>
      <h1 className="mt-1 text-4xl font-semibold leading-tight tracking-tight">
        I am{" "}
        <span className="italic">Abel Emmanuel.</span>
      </h1>

      <div className="my-7">
        <Avatar className="h-[150px] w-[150px]" />
      </div>

      <p className="mb-8 max-w-sm text-center text-lg leading-snug">
        Mobile & web app developer and landing page builder from Nigeria.
      </p>

      <p className="mb-2 text-sm text-muted">Click here to learn more:</p>
      <ul className="flex flex-col items-center gap-2">
        <li>
          <Link to="/software-developer" className="link">
            Software Developer
          </Link>
        </li>
        <li>
          <Link to="/funnel-builder" className="link">
            Sales & Landing Page Builder
          </Link>
        </li>
        <li>
          <Link to="/blog" className="link">
            My Blog
          </Link>
        </li>
      </ul>
    </section>
  );
}
