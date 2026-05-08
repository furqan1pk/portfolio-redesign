import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "Writing",
  description:
    "Notes on production GenAI, vibe-coded side projects, and lessons from neural decoding.",
};

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function WritingIndex() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen bg-[#0c0e1a] px-6 py-20 text-[#f0f0f8]">
      <div className="mx-auto max-w-3xl">
        <header className="mb-16">
          <Link
            href="/"
            className="text-xs tracking-widest"
            style={{ color: "rgba(225, 224, 204, 0.6)" }}
          >
            ← Home
          </Link>
          <h1 className="mt-6 text-5xl font-medium tracking-[-0.04em]" style={{ color: "#E1E0CC" }}>
            Writing
          </h1>
          <p className="mt-4 max-w-xl text-base" style={{ color: "rgba(225, 224, 204, 0.65)" }}>
            Notes on production GenAI, vibe-coded side projects, and lessons from neural
            decoding.
          </p>
        </header>

        <ul className="space-y-10">
          {posts.map((p) => (
            <li key={p.frontmatter.slug}>
              <Link
                href={`/writing/${p.frontmatter.slug}/`}
                className="group block"
              >
                <div className="flex items-baseline justify-between gap-6">
                  <span
                    className="text-[10px] uppercase tracking-[0.18em]"
                    style={{ color: "rgba(225, 224, 204, 0.45)" }}
                  >
                    {p.frontmatter.category}
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: "rgba(225, 224, 204, 0.45)" }}
                  >
                    {formatDate(p.frontmatter.date)}
                  </span>
                </div>
                <h2
                  className="mt-2 text-2xl font-medium tracking-tight transition-colors"
                  style={{ color: "#E1E0CC" }}
                >
                  {p.frontmatter.title}
                </h2>
                <p
                  className="mt-2 text-base leading-relaxed"
                  style={{ color: "rgba(225, 224, 204, 0.6)" }}
                >
                  {p.frontmatter.description}
                </p>
              </Link>
            </li>
          ))}
          {posts.length === 0 && (
            <li style={{ color: "rgba(225, 224, 204, 0.5)" }}>
              No posts yet.
            </li>
          )}
        </ul>
      </div>
    </main>
  );
}
