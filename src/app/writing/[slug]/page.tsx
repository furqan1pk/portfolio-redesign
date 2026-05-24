import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

const mdxOptions = {
  mdxOptions: {
    remarkPlugins: [remarkGfm],
  },
};

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.frontmatter.slug }));
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
  };
}

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function Post({ params }: { params: Params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <main className="min-h-screen bg-[var(--qd-paper)] px-6 py-20 text-[#f0f0f8]">
      <article className="mx-auto max-w-2xl">
        <Link
          href="/writing/"
          className="text-xs tracking-widest"
          style={{ color: "rgba(225, 224, 204, 0.6)" }}
        >
          ← Writing
        </Link>

        <header className="mt-8 mb-12">
          <div className="flex items-baseline gap-4">
            <span
              className="text-[10px] uppercase tracking-[0.18em]"
              style={{ color: "rgba(225, 224, 204, 0.5)" }}
            >
              {post.frontmatter.category}
            </span>
            <span
              className="text-xs"
              style={{ color: "rgba(225, 224, 204, 0.45)" }}
            >
              {formatDate(post.frontmatter.date)}
            </span>
          </div>
          <h1
            className="mt-4 text-4xl font-medium leading-[1.1] tracking-[-0.03em] sm:text-5xl"
            style={{ color: "var(--qd-ink)" }}
          >
            {post.frontmatter.title}
          </h1>
          <p
            className="mt-4 text-lg leading-relaxed"
            style={{ color: "rgba(225, 224, 204, 0.7)" }}
          >
            {post.frontmatter.description}
          </p>
        </header>

        <div className="prose-cream">
          <MDXRemote source={post.content} options={mdxOptions} />
        </div>
      </article>
    </main>
  );
}
