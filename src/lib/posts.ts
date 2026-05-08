import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type PostFrontmatter = {
  title: string;
  slug: string;
  date: string;
  description: string;
  category: "ML Systems" | "Vibe Coding" | "Neuroscience" | string;
  draft?: boolean;
};

export type Post = {
  frontmatter: PostFrontmatter;
  content: string;
};

const WRITING_DIR = path.join(process.cwd(), "content", "writing");

function readDir(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx") && !f.startsWith("_"));
}

export function getAllPosts(): Post[] {
  return readDir(WRITING_DIR)
    .map((file) => {
      const raw = fs.readFileSync(path.join(WRITING_DIR, file), "utf8");
      const { data, content } = matter(raw);
      return {
        frontmatter: data as PostFrontmatter,
        content,
      };
    })
    .filter((p) => !p.frontmatter.draft)
    .sort((a, b) =>
      a.frontmatter.date < b.frontmatter.date ? 1 : -1
    );
}

export function getPostBySlug(slug: string): Post | null {
  const file = path.join(WRITING_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return { frontmatter: data as PostFrontmatter, content };
}
