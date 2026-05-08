import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type ProjectMetric = { label: string; value: string };

export type ProjectFrontmatter = {
  title: string;
  slug: string;
  github: string;
  status: "production" | "open-source" | "archived" | string;
  metrics: ProjectMetric[];
  tech: string[];
  date: string;
  blurb: string;
};

export type Project = {
  frontmatter: ProjectFrontmatter;
  content: string;
};

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

export function getAllProjects(): Project[] {
  if (!fs.existsSync(PROJECTS_DIR)) return [];
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((f) => f.endsWith(".mdx") && !f.startsWith("_"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), "utf8");
      const { data, content } = matter(raw);
      return { frontmatter: data as ProjectFrontmatter, content };
    })
    .sort((a, b) => (a.frontmatter.date < b.frontmatter.date ? 1 : -1));
}

export function getProjectBySlug(slug: string): Project | null {
  const file = path.join(PROJECTS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return { frontmatter: data as ProjectFrontmatter, content };
}
