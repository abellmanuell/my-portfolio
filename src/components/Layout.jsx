import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { renderHead } from "../lib/seo";

const links = [
  ["Home", "/"],
  ["Software Developer", "/software-developer"],
  ["Funnel Builder", "/funnel-builder"],
  ["Blog", "/blog"],
];

export default function Layout() {
  const { pathname } = useLocation();

  // The first page load has these tags prerendered; this keeps them in step
  // with client-side navigation.
  useEffect(() => {
    document.head.querySelectorAll("[data-seo]").forEach((el) => el.remove());
    document.head.insertAdjacentHTML("beforeend", renderHead(pathname));
  }, [pathname]);

  return (
    <>
      <main>
        <Outlet />
      </main>
      {pathname !== "/" && (
        <nav aria-label="Site" className="px-2 pb-10 text-sm">
          <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {links.map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="text-sky-500">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
