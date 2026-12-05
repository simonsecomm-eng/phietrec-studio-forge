import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { NL_NOINDEX, NL_SEO, SITE_URL, jsonLdFor, seoForPath } from "@/seo/routes";
import { langFromPath, pairForPath } from "@/i18n/paths";

const Seo = () => {
  const { pathname } = useLocation();
  const lang = langFromPath(pathname);
  const pair = pairForPath(pathname);
  const self = (pathname.replace(/\/+$/, "") || "/");
  // NL: official NL meta; routes without NL meta (and /nl/cd-productie/:id) fall back.
  const nlKey = /^\/nl\/cd-productie\/[^/]+$/.test(self) ? "/nl/cd-productie" : self;
  const match = lang === "nl"
    ? (NL_SEO[nlKey] ? { path: self, seo: NL_SEO[nlKey] } : pair ? seoForPath(pair.pl) : null)
    : seoForPath(pathname);
  const url = `${SITE_URL}${self}`;
  return (
    <Helmet htmlAttributes={{ lang }}>
      {match && <title>{match.seo.title}</title>}
      {match && <meta name="description" content={match.seo.description} />}
      {match && <link rel="canonical" href={url} />}
      {match && <meta property="og:title" content={match.seo.title} />}
      {match && <meta property="og:description" content={match.seo.description} />}
      {match && <meta property="og:url" content={url} />}
      {match && <meta name="twitter:title" content={match.seo.title} />}
      {match && <meta name="twitter:description" content={match.seo.description} />}
      {NL_NOINDEX.has(self) && <meta name="robots" content="noindex" />}
      {pair && <link rel="alternate" hrefLang="pl" href={`${SITE_URL}${pair.pl}`} />}
      {pair && <link rel="alternate" hrefLang="nl" href={`${SITE_URL}${pair.nl}`} />}
      {pair && <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}${pair.pl}`} />}
      {match && jsonLdFor(match.seo, lang).map((d, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(d)}</script>
      ))}
    </Helmet>
  );
};

export default Seo;

