// Vercel serverless function: GET /api/goodreads-reading
// Returns the books on my Goodreads "currently-reading" shelf.
//
// Goodreads shut down its public API in 2020, its shelf RSS feeds return 404,
// and the profile page now sits behind a bot check (AWS WAF) that blocks
// server requests. What still answers is the embeddable "custom widget" that
// Goodreads offers for blogs: a small script that writes the shelf as HTML.
// This fetches that script and reads the books out of it. If Goodreads changes
// the widget's markup, this returns an empty list rather than failing.
// Set GOODREADS_USER_ID in Vercel: the number in your profile URL,
// goodreads.com/user/show/<number>-your-name. The profile must be public.

const widgetUrl = (userId) =>
  `https://www.goodreads.com/review/custom_widget/${encodeURIComponent(userId)}` +
  "?shelf=currently-reading&sort=date_updated&order=d&per_page=10&widget_id=1";

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", raquo: "»" };
const decode = (text) =>
  text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&([a-z]+);/gi, (entity, name) => ENTITIES[name] ?? entity)
    .replace(/\s+/g, " ")
    .trim();

// The widget is JavaScript: `var widget_code = '<html…>'`. Pull out that
// string and undo its escaping (\" \' \/ \n) to get plain HTML.
function widgetHtml(script) {
  const match = script.match(/var widget_code = '([\s\S]*?)'\s*\n\s*var widget_div/);
  if (!match) return "";
  return match[1]
    .replace(/\\n/g, "\n")
    .replace(/\\(["'\\/])/g, "$1");
}

// Covers come as ..._SX50_.jpg or ..._SY75_.jpg (tiny); ask for a sharper one
const largerCover = (src) => src.replace(/\._S[XY]\d+_\./, "._SX200_.");

// Links carry widget tracking (?utm_medium=api…); drop it
const cleanUrl = (href) => decode(href).split("?")[0];

// Pulls the books out of the widget's HTML, one per gr_custom_each_container
function parseWidget(script) {
  return widgetHtml(script)
    .split('class="gr_custom_each_container')
    .slice(1)
    .map((entry) => {
      const title = entry.match(
        /class="gr_custom_title[^"]*">\s*<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/,
      );
      if (!title) return null;
      const author = entry.match(
        /class="gr_custom_author[^"]*">[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/,
      );
      const cover = entry.match(/<img[^>]*src="([^"]+)"/);
      const url = cleanUrl(title[1]);
      return {
        id: url.match(/\d+/)?.[0] ?? url,
        title: decode(title[2]),
        author: author ? decode(author[1]) : "",
        image: cover ? largerCover(cover[1]) : null,
        url,
      };
    })
    .filter(Boolean);
}

module.exports = async function handler(req, res) {
  const userId = process.env.GOODREADS_USER_ID;
  if (!userId) return res.status(500).json({ error: "not_configured" });

  try {
    const response = await fetch(widgetUrl(userId), {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; personal-site)" },
    });
    // Goodreads' bot check answers 202 with an empty page. That's
    // "unavailable", not "reading nothing".
    const waf = response.headers.get("x-amzn-waf-action");
    if (response.status !== 200 || waf) {
      throw new Error(`Goodreads widget: ${response.status} ${waf ?? ""}`.trim());
    }

    const script = await response.text();
    // An empty shelf still has the widget wrapper; no wrapper means the
    // response isn't the widget at all
    if (!script.includes("widget_code")) {
      throw new Error("Goodreads widget: unexpected response");
    }

    res.setHeader(
      "Cache-Control",
      "s-maxage=3600, stale-while-revalidate=86400",
    );
    return res.status(200).json({ books: parseWidget(script) });
  } catch (error) {
    console.error(error);
    return res.status(502).json({ error: "goodreads_unavailable" });
  }
};

module.exports.parseWidget = parseWidget;
