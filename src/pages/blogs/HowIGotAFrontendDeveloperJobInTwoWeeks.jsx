import SocialMedias from "../../components/SocialMedias";
import Profile from "../../components/Profile";
import gotFrontendJob from "../../assets/got-a-frontend-job.webp";
import abellAtFounderFridays from "../../assets/abell-at-founder-fridays.jpeg";
import zaidIndividualRecordsFeat from "../../assets/zaid-individual-records-feat.webp";

export default function HowIGotAFrontendDeveloperJobInTwoWeeks() {
  return (
    <section className="page">
      <Profile
        title="How I Got a Frontend Developer Job in Two Weeks."
        subtitle="Aug 10, 2025"
        hot_title="LinkedIn"
        hotlink="https://www.linkedin.com/in/abellmanuell/"
      />

      <article className="prose-post space-y-5">
        <p>Wheep!!</p>
        <div className="py-3">
          <img
            src={gotFrontendJob}
            width={851}
            height={315}
            alt="Got Frontend Developer Job banner"
                        title="Got Frontend Developer Job"
          />
          <p
            title="Got Frontend Developer Job"
            className="caption"
          >
            Got Frontend Developer Job
          </p>
        </div>

        <p>I got a Frontend Developer job in two weeks of job hunting.</p>
        <p>How did I do it?</p>
        <p>
          It wasn&apos;t up to three days before I got to my Primary Place of
          Assignment (PPA), where the National Youth Service Corps (NYSC) posted
          me.
        </p>
        <p>
          I was posted to a well-known, recognized tech company and innovation
          hub, Labspace by JD Labs in Minna, Niger State at large.
        </p>
        <p>
          On the second day all the corps members were onboarded on the affairs,
          operations and principles of Labspace.
        </p>
        <p>
          Labspace is basically a tech hub, therefore tech people walk in and
          out everyday. And I got to meet some intelligents and brillants
          software developers who are passionate about their crafts.
        </p>
        <b className="block">
          Each day a developer walk-in I introduce myself like:
        </b>
        <p>
          <em>
            Hi, I’m Abel Emmanuel, a software developer. I build beautiful
            products that solve real world problems. Here are what I have built.
            I’m looking for an offer or opportunity if there’s any. Thanks.
          </em>
        </p>
        <p>I repeatedly introduced myself to them as they walk in and out.</p>
        <p>
          Fortunately, all told me they’ll get back if any opportunity is
          available but only 1 person got back to me the second week. So, I got
          interviewed and the job.
        </p>
        <h2>Founders Friday</h2>
        <p>
          To put differently, this weekend I attended Founders Friday, the Fifth
          Editions hosted at Ministry of Communications Technology and Digital
          Economy Niger State.
        </p>
        <p>
          Founders Friday is an event where founders meet on a Friday of every
          months to share ideas, connects, showcases and pitch products.
          Founders Friday was an experienced and an impactful program you won’t
          want to miss.
        </p>

        <div className="py-3">
          <img
            src={abellAtFounderFridays}
            width={1280}
            height={1706}
            loading="lazy"
            alt="Abel Emmanuel at Founders Friday"
                        title="Abel Emmanuel at Founders Friday"
          />
          <p
            title="Abel Emmanuel at Founders Friday"
            className="caption"
          >
            Abel Emmanuel at Founders Friday
          </p>
        </div>

        <p>
          I met a lot of Founders, Software Developer, UI/UX Designers, Creative
          Designers, Photographers and Media persons….. and most notably, the
          Minister. Yes, I met the Minister, he’s very tall, brillants and funny
          at the same time. So far, I think he know a lot about business,
          investment, startup and tech.
        </p>
        <p>
          Not to forget, I got a chance to speak and pitch my products. I
          connect with like-minds, make new friends, and exchanged contacts. I
          also got a mentee.
        </p>
        <p>Yeah, that’s all for Founders Friday.</p>

        <h2>Thanks to Mrs. Abu-Aguye Nafisat</h2>

        <p>
          This article would not be complete without mentioning my mentor, and
          my manager at Labspace, Mrs. Abu-Aguye Nafisat. She created the
          enabling environment for me to strived.
        </p>
        <p>
          All the events I have attended in less than a month are from her.{" "}
          <b>THANK YOU MA.</b>
        </p>

        <h2>Building Zaid in public.</h2>
        <p>
          As much as I want churches to start using my software immediately and
          get feedback instantly. I never stop improving the software, adding
          new features that are necessary.
        </p>
        <p>
          Yesterday night, I added individual member records feature. These
          features enable the churches to be able to see past and current
          records of the member.
        </p>

        <div className="py-3">
          <img
            src={zaidIndividualRecordsFeat}
            width={1200}
            height={580}
            loading="lazy"
            alt="Zaid Individual Record feature"
                        title="Zaid Individual Record feature"
          />
          <p
            title="Zaid Individual Record feature"
            className="caption"
          >
            Zaid Individual Record feature
          </p>
        </div>

        <p>
          Next, I’m working on integrating Societies/Groups features. So the
          church can add member base on category, societies or groups.
        </p>
        <p>Watch OUT for my new updates.</p>
        <p>Thanks for reading to this point.</p>

        <b className="block">Please DON’T forget.</b>

        <p>
          I’m Abel Emmanuel, I love building beautiful and solutions products,
          saas.
        </p>

        <p>Write me a feedback and let&apos;s connect on:</p>
        <SocialMedias />
      </article>
    </section>
  );
}
