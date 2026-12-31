import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Next 16 a renommé la convention `middleware` en `proxy` ; le contenu et
// l'API sont inchangés (next-intl fournit toujours createMiddleware).
const intl = createMiddleware(routing);

/** Pages d'un très ancien site, supprimées sans équivalent. */
const GONE = /^(?:\/(?:fr|en))?\/(?:project(?:\/.*)?|style-guide)\/?$/;

const GONE_HTML = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Page supprimée | Hiry</title></head>
<body style="font-family:system-ui,sans-serif;padding:48px 20px;text-align:center"><h1>Cette page n'existe plus.</h1><p><a href="/fr">Retour à l'accueil</a></p></body></html>`;

export default function proxy(request: NextRequest) {
  // 410 (supprimé définitivement) : redirects() de next.config.ts ne sait pas le faire.
  if (GONE.test(request.nextUrl.pathname)) {
    return new NextResponse(GONE_HTML, { status: 410, headers: { "Content-Type": "text/html; charset=utf-8" } });
  }
  return intl(request);
}

export const config = {
  /**
   * `/` est inclus : next-intl redirige vers /fr. Les anciennes adresses sont
   * traitées avant, par les redirections de next.config.ts.
   *
   * Sont exclus : les routes API, les fichiers internes de Next, et tout
   * chemin contenant un point (fichiers statiques, feed.xml, robots.txt…).
   */
  matcher: ["/", "/(fr|en)/:path*", "/((?!api|_next|_vercel|.*\\..*).*)"],
};
