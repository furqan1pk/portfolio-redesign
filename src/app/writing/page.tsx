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

const CATEGORY_COLOR: Record<string, string> = {
  "Vibe Coding": "#a3c9ff",
  "ML Systems": "#a3e0c1",
  Neuroscience: "#d0b3ff",
};

/* ──────────── Generative covers per category ──────────── */

function HashFromSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return h;
}

function VibeCodingCover({ slug }: { slug: string }) {
  // Stylized terminal output — fixed-width "tokens" with varied lengths
  const seed = HashFromSlug(slug);
  const lines = Array.from({ length: 6 }).map((_, i) => {
    const segs = 3 + ((seed >>> i) & 3);
    return Array.from({ length: segs }).map((_, j) => {
      const w = 8 + (((seed * (i + 1) + j * 7) >>> 2) % 26);
      return w;
    });
  });
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(163, 201, 255, 0.18) 0%, rgba(12, 14, 26, 0) 70%)",
        }}
      />
      <svg
        viewBox="0 0 200 120"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        {lines.map((segs, i) => {
          let x = 14;
          return segs.map((w, j) => {
            const rect = (
              <rect
                key={`${i}-${j}`}
                x={x}
                y={20 + i * 14}
                width={w}
                height={4}
                rx={1}
                fill={
                  j === 0
                    ? "rgba(163, 201, 255, 0.5)"
                    : "rgba(225, 224, 204, 0.22)"
                }
              />
            );
            x += w + 4;
            return rect;
          });
        })}
        {/* blinking cursor */}
        <rect
          x={14}
          y={20 + lines.length * 14}
          width={4}
          height={5}
          fill="rgba(225, 224, 204, 0.6)"
        />
      </svg>
      {/* terminal dots */}
      <div className="absolute left-3 top-3 flex gap-1.5">
        {["#ff5f56", "#ffbd2e", "#27c93f"].map((c, i) => (
          <div
            key={i}
            className="h-2 w-2 rounded-full"
            style={{ background: c, opacity: 0.55 }}
          />
        ))}
      </div>
    </div>
  );
}

function MLSystemsCover({ slug }: { slug: string }) {
  // Cost curve dropping with an inflection point — unique per slug
  const seed = HashFromSlug(slug);
  const points: [number, number][] = [];
  const n = 28;
  for (let i = 0; i < n; i++) {
    const x = 10 + (i * 180) / (n - 1);
    let y;
    if (i < n * 0.55) {
      // high plateau with noise
      y = 35 + ((seed >>> i) & 7) * 0.6;
    } else if (i < n * 0.65) {
      // sharp drop
      const t = (i - n * 0.55) / (n * 0.1);
      y = 35 + t * 55;
    } else {
      // low plateau with noise
      y = 88 + ((seed >>> i) & 5) * 0.4;
    }
    points.push([x, y]);
  }
  const path = points
    .map(([x, y], i) => (i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`))
    .join(" ");
  const fillPath = `${path} L 190 110 L 10 110 Z`;
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(163, 224, 193, 0.18) 0%, rgba(12, 14, 26, 0) 70%)",
        }}
      />
      <svg
        viewBox="0 0 200 120"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        {/* gridlines */}
        {[25, 50, 75, 100].map((y) => (
          <line
            key={y}
            x1={10}
            y1={y}
            x2={190}
            y2={y}
            stroke="rgba(225, 224, 204, 0.06)"
            strokeWidth={0.4}
          />
        ))}
        <path d={fillPath} fill="rgba(163, 224, 193, 0.1)" />
        <path
          d={path}
          fill="none"
          stroke="rgba(163, 224, 193, 0.85)"
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        {/* inflection point */}
        <circle
          cx={points[Math.floor(n * 0.55)][0]}
          cy={points[Math.floor(n * 0.55)][1]}
          r={2}
          fill="rgba(225, 224, 204, 0.9)"
        />
      </svg>
    </div>
  );
}

function NeuroscienceCover({ slug }: { slug: string }) {
  // Spike-train raster — channels of dots, slug-seeded
  const seed = HashFromSlug(slug);
  const channels = 7;
  const width = 200;
  const dots: { x: number; y: number }[] = [];
  for (let c = 0; c < channels; c++) {
    let x = 10;
    let step = 0;
    while (x < width - 10 && step < 200) {
      const gap = 2 + ((((seed * (c + 3) + step * 17) >>> (c % 5)) >>> 0) % 8);
      x += gap;
      dots.push({ x, y: 18 + c * 12 });
      step++;
    }
  }
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(208, 179, 255, 0.18) 0%, rgba(12, 14, 26, 0) 70%)",
        }}
      />
      <svg
        viewBox="0 0 200 120"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        {/* channel guidelines */}
        {Array.from({ length: channels }).map((_, c) => (
          <line
            key={c}
            x1={10}
            y1={18 + c * 12}
            x2={190}
            y2={18 + c * 12}
            stroke="rgba(225, 224, 204, 0.05)"
            strokeWidth={0.3}
          />
        ))}
        {dots.map((d, i) => (
          <rect
            key={i}
            x={d.x}
            y={d.y - 3}
            width={0.8}
            height={6}
            fill="rgba(208, 179, 255, 0.7)"
          />
        ))}
      </svg>
    </div>
  );
}

function CategoryCover({ category, slug }: { category: string; slug: string }) {
  switch (category) {
    case "Vibe Coding":
      return <VibeCodingCover slug={slug} />;
    case "ML Systems":
      return <MLSystemsCover slug={slug} />;
    case "Neuroscience":
      return <NeuroscienceCover slug={slug} />;
    default:
      return <MLSystemsCover slug={slug} />;
  }
}

/* ──────────── Page ──────────── */

export default function WritingIndex() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen bg-[#0c0e1a] px-6 py-16 text-[#f0f0f8]">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="text-xs tracking-widest"
          style={{ color: "rgba(225, 224, 204, 0.6)" }}
        >
          ← Home
        </Link>

        <header className="mt-6 mb-12">
          <h1
            className="text-5xl font-medium tracking-[-0.04em]"
            style={{ color: "#E1E0CC" }}
          >
            Writing
          </h1>
          <p
            className="mt-4 max-w-xl text-base"
            style={{ color: "rgba(225, 224, 204, 0.65)" }}
          >
            Notes on production GenAI, vibe-coded side projects, and lessons
            from neural decoding.
          </p>
        </header>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => {
            const cat = p.frontmatter.category;
            const catColor = CATEGORY_COLOR[cat] ?? "rgba(225, 224, 204, 0.6)";
            return (
              <Link
                key={p.frontmatter.slug}
                href={`/writing/${p.frontmatter.slug}/`}
                className="group flex flex-col overflow-hidden rounded-xl border transition-colors hover:border-[rgba(225,224,204,0.3)]"
                style={{
                  borderColor: "rgba(225, 224, 204, 0.1)",
                  background: "rgba(225, 224, 204, 0.02)",
                }}
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]">
                    <CategoryCover category={cat} slug={p.frontmatter.slug} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[10px] uppercase tracking-[0.18em]"
                      style={{ color: catColor }}
                    >
                      {cat}
                    </span>
                    <span
                      className="text-xs"
                      style={{ color: "rgba(225, 224, 204, 0.45)" }}
                    >
                      {formatDate(p.frontmatter.date)}
                    </span>
                  </div>
                  <h2
                    className="mt-2 text-lg font-medium leading-snug tracking-tight"
                    style={{ color: "#E1E0CC" }}
                  >
                    {p.frontmatter.title}
                  </h2>
                  <p
                    className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed"
                    style={{ color: "rgba(225, 224, 204, 0.6)" }}
                  >
                    {p.frontmatter.description}
                  </p>
                </div>
              </Link>
            );
          })}
          {posts.length === 0 && (
            <p style={{ color: "rgba(225, 224, 204, 0.5)" }}>No posts yet.</p>
          )}
        </div>
      </div>
    </main>
  );
}
