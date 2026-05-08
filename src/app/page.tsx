import { PrismaHero } from "@/components/ui/prisma-hero";
import {
  Lede,
  CostStudy,
  Work,
  Publications,
  Experience,
  Photography,
  Contact,
} from "@/components/home-sections";

export default function Home() {
  return (
    <>
      <PrismaHero />
      <Lede />
      <CostStudy />
      <Work />
      <Publications />
      <Experience />
      <Photography />
      <Contact />
    </>
  );
}
