import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";

const mdxOptions = {
  mdxOptions: {
    remarkPlugins: [remarkGfm],
  },
};

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.frontmatter.slug }));
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.frontmatter.title,
    description: project.frontmatter.blurb,
  };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const fm = project.frontmatter;

  return (
    <main className="min-h-screen bg-[var(--qd-paper)] px-6 py-20 text-[#f0f0f8]">
      <article className="mx-auto max-w-2xl">
        <Link
          href="/#projects"
          className="text-xs tracking-widest"
          style={{ color: "rgba(225, 224, 204, 0.6)" }}
        >
          ← Projects
        </Link>

        <header className="mt-8 mb-10">
          <div className="flex items-baseline gap-4">
            <span
              className="text-[10px] uppercase tracking-[0.18em]"
              style={{ color: "rgba(225, 224, 204, 0.5)" }}
            >
              {fm.status}
            </span>
          </div>
          <h1
            className="mt-3 text-5xl font-medium leading-[1.05] tracking-[-0.04em]"
            style={{ color: "var(--qd-ink)" }}
          >
            {fm.title}
          </h1>
          <p
            className="mt-4 text-lg leading-relaxed"
            style={{ color: "rgba(225, 224, 204, 0.75)" }}
          >
            {fm.blurb}
          </p>
        </header>

        <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {fm.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-lg border px-4 py-3"
              style={{ borderColor: "rgba(225, 224, 204, 0.12)" }}
            >
              <div
                className="text-[9px] uppercase tracking-[0.16em]"
                style={{ color: "rgba(225, 224, 204, 0.45)" }}
              >
                {m.label}
              </div>
              <div
                className="mt-1 text-sm font-medium"
                style={{ color: "var(--qd-ink)" }}
              >
                {m.value}
              </div>
            </div>
          ))}
        </div>

        <div className="mb-10 flex flex-wrap gap-2">
          {fm.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border px-3 py-1 text-xs"
              style={{
                borderColor: "var(--qd-rule-strong)",
                color: "rgba(225, 224, 204, 0.75)",
              }}
            >
              {t}
            </span>
          ))}
        </div>

        <div className="prose-cream">
          <MDXRemote source={project.content} options={mdxOptions} />
        </div>
      </article>
    </main>
  );
}
