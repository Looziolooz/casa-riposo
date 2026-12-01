import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Tutto tranne api, file interni di Next e file con estensione (immagini, svg, sitemap.xml…).
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
