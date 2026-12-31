import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import {
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
} from "react-router";
import { routes } from "./routes";
import { SITE_URL } from "./lib/seo";

export { pages, renderHead, SITE_URL } from "./lib/seo";

export async function render(path) {
  const handler = createStaticHandler(routes);
  const context = await handler.query(new Request(SITE_URL + path));
  const router = createStaticRouter(handler.dataRoutes, context);

  return renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>
  );
}
