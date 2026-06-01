import Link from "next/link";
import { Download } from "lucide-react";

export const metadata = {
  title: "Resume",
  description:
    "Resume of Furqan Arshad — ML Scientist II at Wayfair, GenAI / neural decoding / production ML.",
};

const PDF_PATH = "/assets/resume/Furqan_Arshad_Resume.pdf";
const LAST_UPDATED = "June 2026";

export default function Resume() {
  return (
    <main className="min-h-screen bg-[var(--qd-paper)] text-[#f0f0f8]">
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-xs tracking-widest"
            style={{ color: "rgba(225, 224, 204, 0.6)" }}
          >
            ← Home
          </Link>
          <a
            href={PDF_PATH}
            download
            className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-transform hover:-translate-y-0.5"
            style={{ backgroundColor: "var(--qd-ink)", color: "#000" }}
          >
            <Download className="h-4 w-4" />
            Download PDF
          </a>
        </div>

        <div className="mt-8 mb-4">
          <h1
            className="text-4xl font-medium tracking-[-0.03em]"
            style={{ color: "var(--qd-ink)" }}
          >
            Resume
          </h1>
          <p
            className="mt-2 text-xs"
            style={{ color: "rgba(225, 224, 204, 0.5)" }}
          >
            Last updated {LAST_UPDATED} ·{" "}
            <a
              href={PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
              style={{ textDecorationColor: "rgba(225, 224, 204, 0.35)" }}
            >
              open in new tab
            </a>
          </p>
        </div>

        <div
          className="mt-8 overflow-hidden rounded-lg border"
          style={{ borderColor: "rgba(225, 224, 204, 0.12)" }}
        >
          <iframe
            src={PDF_PATH}
            className="h-[80vh] w-full"
            title="Furqan Arshad — Resume"
          />
        </div>
      </div>
    </main>
  );
}
