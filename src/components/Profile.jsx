import { ArrowUpRightIcon } from "@heroicons/react/16/solid";
import Avatar from "../components/Avatar";
import { Link } from "react-router";

export default function Profile({ title, subtitle, hot_title, hotlink }) {
  return (
    <>
      <Link
        to={hotlink}
        target="_blank"
        rel="noopener noreferrer"
        className="mx-auto mb-12 block w-fit"
      >
        <div className="flex justify-center items-center space-x-2">
          <Avatar className="h-[30px] w-[30px]" />
          <section className="leading-tight">
            <div className="flex">
              <span>abellmanuell</span>
              <ArrowUpRightIcon className="h-4 w-4 text-muted" />
            </div>
            <p className="text-xs text-muted">{hot_title}</p>
          </section>
        </div>
      </Link>

      {/**************************
       * PROFILE SECTION
       ***************************/}
      <div className="mb-10">
        <section className="relative mb-14 h-24 rounded bg-clay">
          <img
              src="/abellmanuell.webp"
              alt="Abel Emmanuel's profile picture."
              title="Abel Emmanuel's profile picture."
              className="absolute -bottom-10 left-5 h-24 w-24 rounded-full border-4 border-white object-cover"
              width={501}
              height={469}
            />
        </section>
        {title && (
          <h1 className="text-3xl font-semibold leading-tight tracking-tight" title={title}>
            {title}
          </h1>
        )}
        {subtitle && <p className="mt-2 italic text-muted">{subtitle}</p>}
      </div>
    </>
  );
}
