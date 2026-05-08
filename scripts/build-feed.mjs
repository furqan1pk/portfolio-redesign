import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const SITE_URL = "https://furqan1pk.github.io";
const ROOT = process.cwd();
const WRITING_DIR = path.join(ROOT, "content", "writing");
const OUT_FILE = path.join(ROOT, "public", "feed.xml");

function escape(s = "") {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function readPosts() {
  if (!fs.existsSync(WRITING_DIR)) return [];
  return fs
    .readdirSync(WRITING_DIR)
    .filter((f) => f.endsWith(".mdx") && !f.startsWith("_"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(WRITING_DIR, file), "utf8");
      const { data } = matter(raw);
      return data;
    })
    .filter((d) => !d.draft && d.slug && d.title && d.date)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

function buildRss(posts) {
  const items = posts
    .map((p) => {
      const url = `${SITE_URL}/writing/${p.slug}/`;
      const pubDate = new Date(`${p.date}T12:00:00Z`).toUTCString();
      return `    <item>
      <title>${escape(p.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escape(p.description || "")}</description>
      <category>${escape(p.category || "")}</category>
    </item>`;
    })
    .join("\n");

  const lastBuild = new Date().toUTCString();

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Furqan Arshad — Writing</title>
    <link>${SITE_URL}/writing/</link>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Notes on production GenAI, vibe-coded side projects, and lessons from neural decoding.</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
${items}
  </channel>
</rss>
`;
}

const posts = readPosts();
const xml = buildRss(posts);
fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(OUT_FILE, xml);
console.log(`[feed] wrote ${posts.length} items to ${path.relative(ROOT, OUT_FILE)}`);
