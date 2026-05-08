import type { Metadata } from "next";
import { GlassmorphismPortfolioBlock } from "@/components/ui/glassmorphism-portfolio-block";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About — Furqan Arshad",
  description:
    "ML Scientist II at Wayfair. Building GenAI systems at scale, decoding neural signals, and turning research into shipped infrastructure.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <GlassmorphismPortfolioBlock />
      </main>
      <Footer />
    </>
  );
}
