import { Link } from "react-router";
import ArticleList from "../components/ArticleList.jsx";
import Profile from "../components/Profile.jsx";
import SocialMedias from "../components/SocialMedias.jsx";

export default function SoftwareDeveloper() {
  return (
    <section className="page">
      <Profile
        title="Abel Emmanuel"
        subtitle="Software Developer"
        hot_title="LinkedIn"
        hotlink="https://www.linkedin.com/in/abellmanuell/"
      />

      {/**************************
       * A QUICK INTRODUCTION
       ***************************/}
      <article className="space-y-5">
        <p>
          I&apos;m Abel Emmanuel, a 20-year old Mobile & Web App Developer,
          indie-hacker, open source contributor, and sales funnel builder.
        </p>

        <p>
          I&apos;m the founder of{" "}
          <Link to="https://myfoodrive.com" className="link">
            Foodrive
          </Link>
          , a food ordering and delivery platform that connects customers in
          Minna, Niger State with local kitchens and riders. It&apos;s live on
          the web, the{" "}
          <Link
            to="https://apps.apple.com/ng/app/foodrive-food-delivery/id6829922756"
            className="link"
          >
            App Store
          </Link>{" "}
          and{" "}
          <Link
            to="https://play.google.com/store/apps/details?id=com.foodrive.app.customer"
            className="link"
          >
            Google Play
          </Link>
          .
        </p>

        <p>
          I&apos;m also the founder of{" "}
          <Link
            to="https://paaumarket.com.ng/"
            className="link"
          >
            Paau Market
          </Link>
          . A student ecommerce platform that helps students buy and sell items
          to each other. I&apos;ve been building it for a year. (got over 688
          users.)
        </p>

        <p>
          And, I also build{" "}
          <Link to="http://fab3.rest/" className="link">
            Fab3
          </Link>
          , Zaid, and{" "}
          <Link
            to="https://github.com/abellmanuell/digit-data"
            className="link"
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
        <h2 className="section-title">My recent article</h2>
        <ArticleList />
      </article>
    </section>
  );
}
