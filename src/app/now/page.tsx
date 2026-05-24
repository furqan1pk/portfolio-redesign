import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import matter from "gray-matter";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";

export const metadata = {
  title: "Now",
  description: "What I'm working on right now.",
};

const mdxOptions = {
  mdxOptions: {
    remarkPlugins: [remarkGfm],
  },
};

function loadNow() {
  const file = path.join(process.cwd(), "content", "now.md");
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return { date: data.date as string, content };
}

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function NowPage() {
  const { date, content } = loadNow();

  return (
    <main className="min-h-screen bg-[var(--qd-paper)] px-6 py-20 text-[#f0f0f8]">
      <article className="mx-auto max-w-2xl">
        <Link
          href="/"
          className="text-xs tracking-widest"
          style={{ color: "rgba(225, 224, 204, 0.6)" }}
        >
          ← Home
        </Link>

        <header className="mt-6 mb-10">
          <h1
            className="text-5xl font-medium tracking-[-0.04em]"
            style={{ color: "var(--qd-ink)" }}
          >
            Now
          </h1>
          <p
            className="mt-3 text-xs"
            style={{ color: "rgba(225, 224, 204, 0.5)" }}
          >
            Updated {formatDate(date)}
          </p>
        </header>

        <div className="prose-cream">
          <MDXRemote source={content} options={mdxOptions} />
        </div>
      </article>
    </main>
  );
}
