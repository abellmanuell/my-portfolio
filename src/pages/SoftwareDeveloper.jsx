import { Link } from "react-router";
import { publishedArticles } from "../lib/data.js";
import Profile from "../components/Profile.jsx";
import SocialMedias from "../components/SocialMedias.jsx";

export default function SoftwareDeveloper() {
  return (
    <section className="sm:w-2/6 m-auto px-2 py-10 sm:py-20 ">
      <Profile
        title="Abel Emmanuel"
        subtitle="Software Developer"
        hot_title="LinkedIn"
        hotlink="https://www.linkedin.com/in/abellmanuell/"
      />

      {/**************************
       * A QUICK INTRODUCTION
       ***************************/}
      <article className="mt-6 space-y-6">
        <p>
          I&apos;m Abel Emmanuel, a 20-year old Mobile & Web App Developer,
          indie-hacker, open source contributor, and sales funnel builder.
        </p>

        <p>
          I&apos;m the founder of Foodrive, a location-based food ordering and
          delivery platform designed for today&apos;s busy professionals.
          I&apos;m currently building it.
        </p>

        <p>
          I&apos;m also the founder of{" "}
          <Link
            to="https://paaumarket.com.ng/"
            className="text-sky-500 underline"
          >
            Paau Market
          </Link>
          . A student ecommerce platform that helps students buy and sell items
          to each other. I&apos;ve been building it for a year. (got over 688
          users.)
        </p>

        <p>
          And, I also build{" "}
          <Link to="http://fab3.rest/" className="text-sky-500 underline">
            Fab3
          </Link>
          , Zaid, and{" "}
          <Link
            to="https://github.com/abellmanuell/digit-data"
            className="text-sky-500 underline"
          >
            Digit
          </Link>
          .
        </p>
      </article>

      {/**************************
       * SOCIAL MEDIA LINKS
       ***************************/}
      <SocialMedias />

      {/**************************
       * RECENT ARTICLES
       ***************************/}

      <article>
        <h2 className="text-xl mb-4 font-medium">My recent article</h2>
        <ul>
          {publishedArticles.map((article, index) => (
            <li key={index}>
              <Link to={article.link} className="block my-6">
                <h3>{article.title}</h3>
                <p className="text-sm text-neutral-500">{article.date}</p>
              </Link>
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
}
