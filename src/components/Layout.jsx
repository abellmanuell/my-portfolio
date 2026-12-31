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
        <nav aria-label="Site" className="mx-auto max-w-[37rem] px-5 pb-12 text-sm">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-rule pt-6">
            {links.map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="text-muted transition-colors hover:text-accent">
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
