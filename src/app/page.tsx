import { PrismaHero } from "@/components/ui/prisma-hero";
import {
  Lede,
  Metrics,
  CostStudy,
  Work,
  Publications,
  Experience,
  Contact,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <PrismaHero />
      <Lede />
      <Metrics />
      <CostStudy />
      <Work />
      <Publications />
      <Experience />
      <Contact />
    </>
  );
}
