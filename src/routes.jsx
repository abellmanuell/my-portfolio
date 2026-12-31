import App from "./App";
import Layout from "./components/Layout";
import NotFound from "./pages/NotFound";
import MyBlog from "./pages/MyBlog";
import SoftwareDeveloper from "./pages/SoftwareDeveloper";
import FunnelBuilder from "./pages/FunnelBuilder";
import BuildingARobustSystemTakesTime from "./pages/blogs/BuildingARobustSystemTakesTime";
import HowIGotAFrontendDeveloperJobInTwoWeeks from "./pages/blogs/HowIGotAFrontendDeveloperJobInTwoWeeks";
import RebuildingPaauMarketApp from "./pages/blogs/RebuildingPaauMarketApp";
import DartJourney from "./pages/blogs/DartJourney";
import BuiltACurrencyConverterAndWeatherApp from "./pages/blogs/BuiltACurrencyConverterAndWeatherApp";
import PreparedEverythingBeforehand from "./pages/blogs/PreparedEverything-Beforehand";
import HowIRedesignedTheInteractiveClevaMobileApp from "./pages/blogs/HowIRedesignedTheInteractiveClevaMobileApp";

export const routes = [
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <App />,
      },
      {
        path: "/software-developer",
        element: <SoftwareDeveloper />,
      },
      {
        path: "/funnel-builder",
        element: <FunnelBuilder />,
      },
      {
        path: "/blog",
        element: <MyBlog />,
      },
      {
        path: "/blog/building-a-robust-system-takes-time",
        element: <BuildingARobustSystemTakesTime />,
      },
      {
        path: "/blog/how-i-got-a-frontend-developer-job-in-two-weeks",
        element: <HowIGotAFrontendDeveloperJobInTwoWeeks />,
      },
      {
        path: "/blog/rebuilding-paau-market-app",
        element: <RebuildingPaauMarketApp />,
      },
      {
        path: "/blog/dart-journey",
        element: <DartJourney />,
      },
      {
        path: "/blog/built-a-currency-converter-and-weather-app",
        element: <BuiltACurrencyConverterAndWeatherApp />,
      },
      {
        path: "/blog/prepared-everything-beforehand",
        element: <PreparedEverythingBeforehand />,
      },
      {
        path: "/blog/how-i-redesigned-the-interactive-cleva-mobile-app",
        element: <HowIRedesignedTheInteractiveClevaMobileApp />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
];
