import SocialMedias from "../../components/SocialMedias";
import Profile from "../../components/Profile";
import currencyConverter from "../../assets/currency_converter.webp";
import weatherApp from "../../assets/weather_app.webp";
import playstoreConsole from "../../assets/playstore_console.png";

export default function BuiltACurrencyConverterAndWeatherApp() {
  return (
    <section className="sm:w-2/6 m-auto px-2 py-10 sm:py-20 leading-8">
      <Profile
        title="Built a Currency Converter and Weather App."
        subtitle="Aug 31, 2025"
        hot_title="LinkedIn"
        hotlink="https://www.linkedin.com/in/abellmanuell/"
      />

      <article className="mt-6 space-y-6">
        <h2 className="font-bold">Currency Converter App</h2>

        <div className="min-h-[250px]">
          <img
            src={currencyConverter}
            width={1200}
            height={675}
            alt="Currency Converter App"
            className="rounded-lg"
            title="Currency Converter App"
          />
          <p
            title=" Currency Converter App"
            className="text-neutral-500 text-xs text-center mt-2 mb-10 italic"
          >
            Currency Converter App
          </p>
        </div>

        <p>My very first Flutter app is a Currency Converter.</p>

        <p>I dedicated three weeks to learn Dart programming language.</p>

        <p>It was fast since I already have basic programming knowledge.</p>

        <p>
          Flutter Widgets are like ReactJS components, and understanding Dart
          will make Flutter Widgets easy-peasy.
        </p>

        <h2 className="font-bold">Weather App</h2>

        <div className="min-h-[250px]">
          <img
            src={weatherApp}
            width={1200}
            height={675}
            loading="lazy"
            alt="Weather App"
            className="rounded-lg"
            title="Weather App"
          />
          <p
            title=" Weather App"
            className="text-neutral-500 text-xs text-center mt-2 mb-10 italic"
          >
            Weather App
          </p>
        </div>

        <p>I&apos;m gradually becoming a Flutter engineer.</p>
        <p>
          After dirtied my hands on building the Currency Converter, the Weather
          App was next.
        </p>

        <p>
          Building the Weather App, I learnt how to query data from an external
          remote server.
        </p>

        <p>The challenge I faced while fetching data.</p>

        <p>
          I&apos;ve to switch to Starlink to access the Open Weather Map API.
        </p>

        <p>
          My Weather App won&apos;t work if I&apos;m using the Airtel Network.
        </p>

        <p>
          I&apos;ll be rolling out more sample Apps before officially kicking
          off Paau Market App.
        </p>

        <p>
          Dart is great, but I&apos;ve some little challenges with how Flutter
          defines widget properties.
        </p>

        <p>Seems like no consistency.</p>

        <p>
          A container has a shape property to define styles. Text will have a
          style property to define styles.
        </p>

        <p>
          Though I&apos;m still trying to figure out why the engineer wrote it
          that way.
        </p>

        <div className="min-h-[250px]">
          <img
            src={playstoreConsole}
            width={1920}
            height={959}
            loading="lazy"
            alt="Google Play Store Console"
            className="rounded-lg"
            title="Google Play Store Console"
          />
          <p
            title=" Google Play Store Console"
            className="text-neutral-500 text-xs text-center mt-2 mb-10 italic"
          >
            Google Play Store Console
          </p>
        </div>
        <h2 className="font-bold">Get Google Play Console.</h2>

        <p>Excited to share that I&apos;ve bought my Play Console.</p>

        <p>
          That is to say, you&apos;ll be able to download Paau Market App on the
          Play Store.
        </p>

        <p>Watch OUT for my next updates.</p>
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
