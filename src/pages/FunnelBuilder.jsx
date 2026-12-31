import { Link } from "react-router";
// import { articles } from "../lib/data.js";
import Profile from "../components/Profile.jsx";
import mercyAyomideTestimony from "../assets/mercy_ayomide_testimony.jpg";
import faithmanTestimony from "../assets/faithman_testimony.jpg";
import faithman2Testimony from "../assets/faithman_2_testimony.jpg";

export default function FunnelBuilder() {
  return (
    <section className="page">
      <Profile
        hot_title="Inbox on Facebook"
        hotlink="https://web.facebook.com/profile.php?id=61578108629540"
      />

      {/* TESTIMONIAL */}
      <div className="mb-10">
        <img
          className="testimonial"
          src={mercyAyomideTestimony}
          width={720}
          height={462}
          alt="Client testimonial from Mercy Ayomide about their landing page"
        />
      </div>

      <section>
        <h1 className="headline">
          Your Sales Pages and Landing Pages Has One Job:{" "}
          <span>
            Convert and Sales.
          </span>
        </h1>
        <p>
          If it&apos;s not turning clicks into customers, you don’t have a sales
          or landing page — you have a fancy brochure.
        </p>

        <ul className="mt-5 space-y-2">
          <li>💡 Great design isn’t enough.</li>
          <li>⚙️ Tech alone won’t save it.</li>
          <li>
            📉 And sending traffic to a weak page? That’s just burning ad spend.
          </li>
        </ul>
      </section>

      <div className="my-10">
        <h2 className="headline">
          What you need is a{" "}
          <span>
            high-converting, conversion-obsessed
          </span>{" "}
          sales or landing page.
        </h2>
      </div>

      <div className="space-y-6">
        <p className="text-lg italic">
          One that captures attention fast, builds trust instantly, and guides
          your visitor to one clear, powerful call to action.
        </p>

        <Link
          to="https://wa.link/y13c6l"
          className="link block w-fit text-lg font-semibold"
        >
          This is where I come in.
        </Link>

        <p>
          Over the last few years, I’ve built premium funnels and landing pages
          for:
        </p>
        <ul className="list-disc pl-6">
          <li>
            6-figure <b>affiliate marketers</b> who needed pages that convert
            cold traffic like clockwork
          </li>
          <li>
            <b>Ad specialists</b> running aggressive campaigns who can’t afford
            a 2% conversion rate
          </li>
          <li>
            <b>Authors, real estate developers, and consultants</b> who needed
            to turn interest into booked calls, downloads, or deals — fast
          </li>
        </ul>

        <p>
          Every page I build is backed by{" "}
          <span className="font-semibold">
            conversion strategy, user psychology, persuasive copywriting, mobile
            responsiveness, and of course — clean, on-brand design.
          </span>
        </p>
      </div>

      {/* TESTIMONIAL */}
      <div className="my-10">
        <img
          className="testimonial"
          src={faithmanTestimony}
          width={601}
          height={249}
          loading="lazy"
          alt="Client testimonial from Faithman about their landing page"
        />
      </div>

      <div className="my-10">
        <h2 className="headline">
          If you’re ready for a{" "}
          <span>
            sales page or landing page
          </span>{" "}
          that:
        </h2>

        <ul className="space-y-2">
          <li>✅ Grabs attention in 3 seconds</li>
          <li>✅ Nurtures trust in under 60</li>
          <li>✅ And moves visitors to action with zero confusion...</li>
        </ul>
      </div>

      <div className="space-y-6 my-10">
        <strong>Then let’s build it.</strong>
        <br />
        <Link
          to="https://wa.link/y13c6l"
          className="button"
        >
          Message Me for Next Steps
        </Link>
      </div>

      {/**************************
       * RECENT PROJECTS
       ***************************/}
      {/* 
      <article>
        <h2 className="text-xl mb-4 font-medium">My recent projects</h2>
        <ul>
          {articles.map((article, index) => (
            <li key={index}>
              <Link to={article.link} className="block mb-4">
                <h2>{article.title}</h2>
                <p className="text-sm text-neutral-500">{article.date}</p>
              </Link>
            </li>
          ))} 
        </ul>
      </article> */}

      {/**************************
       * A QUICK INTRODUCTION
       ***************************/}
      <article className="mt-6 space-y-6">
        <div>
          <img
            src="/abellmanuell.webp"
            alt="Abel Emmanuel, sales and landing page builder"
            width={501}
            height={469}
            loading="lazy"
            className="w-full rounded"
          />
        </div>
        <p>
          I&apos;m Abel Emmanuel, a sales & landing page builder, software
          developer, and lover of soccer.
        </p>

        <p>
          I enjoyed building sales, landing pages, and funnels in general. Not
          only did I enjoy building, but I also enjoyed watching my craft
          generate high-quality leads and drive sales.
        </p>

        <p>
          Over time, I have built Premium pages for Top Affiliate Marketers, Ad
          Specialists, Authors, Estate Developers, Sales Consultants, and other
          industry leaders. I&apos;ve built over 20+ pages that converted leads
          into customers.
        </p>

        <p>
          When you talk about Premium sales and landing pages. You&apos;re
          talking about ME.
        </p>

        <p>Book a spot today.</p>

        <p>
          <Link to="https://wa.link/y13c6l" className="link">
            Inbox Me
          </Link>{" "}
          on WhatsApp.
        </p>
      </article>

      {/**************************
       * SOCIAL MEDIA LINKS
       ***************************/}
      <article>
        <ul className="flex items-center justify-center my-8 space-x-3">
          <li>
            <Link
              className="link"
              to="https://web.facebook.com/profile.php?id=61578108629540"
            >
              Facebook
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
        </ul>
      </article>

      {/* TESTIMONIAL */}
      <div className="my-10">
        <img
          className="testimonial"
          src={faithman2Testimony}
          width={609}
          height={552}
          loading="lazy"
          alt="Client testimonial from Faithman about their landing page"
        />
      </div>

      <div className="space-y-6 my-10">
        <Link
          to="https://wa.link/y13c6l"
          className="button"
        >
          Message Me for Next Steps
        </Link>
      </div>
    </section>
  );
}
