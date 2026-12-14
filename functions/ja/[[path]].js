// Japanese version of the site at /ja/.
// Serves the same page with Japanese titles and language set for search engines,
// and serves any other /ja/... file (images, scripts) from the main site.

const JA_TITLE = "Pinto Beetle | 沖縄・読谷の初心者歓迎ペイント体験";
const JA_DESCRIPTION = "沖縄県読谷村の少人数制ペイント体験。初心者歓迎、画材込み、最大6名。事前予約がおすすめです。";

export async function onRequest({ request, env, params }) {
  const url = new URL(request.url);
  const rest = (params.path || []).join("/");

  // /ja -> /ja/ so relative links resolve the same way every time.
  if (url.pathname === "/ja") {
    return Response.redirect(`${url.origin}/ja/${url.search}`, 301);
  }

  // Files such as /ja/images/x.jpg come from the main site.
  if (rest && rest !== "index.html") {
    return env.ASSETS.fetch(new Request(new URL(`/${rest}${url.search}`, url.origin), request));
  }

  const page = await env.ASSETS.fetch(new Request(new URL("/", url.origin), request));
  const absolute = (value) => (value && !/^(https?:|\/|#|data:|mailto:|tel:)/.test(value) ? `/${value}` : value);

  return new HTMLRewriter()
    .on("html", { element: (el) => el.setAttribute("lang", "ja") })
    .on("title", { element: (el) => el.setInnerContent(JA_TITLE) })
    .on('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]', {
      element: (el) => el.setAttribute("content", JA_DESCRIPTION)
    })
    .on('meta[property="og:title"], meta[name="twitter:title"]', { element: (el) => el.setAttribute("content", JA_TITLE) })
    .on('meta[property="og:url"]', { element: (el) => el.setAttribute("content", "https://miyaspaints.com/ja/") })
    .on('meta[property="og:locale"]', { element: (el) => el.setAttribute("content", "ja_JP") })
    .on('link[rel="canonical"]', { element: (el) => el.setAttribute("href", "https://miyaspaints.com/ja/") })
    .on("img[src], script[src]", { element: (el) => el.setAttribute("src", absolute(el.getAttribute("src"))) })
    .on("link[href]", { element: (el) => el.setAttribute("href", absolute(el.getAttribute("href"))) })
    .transform(page);
}
