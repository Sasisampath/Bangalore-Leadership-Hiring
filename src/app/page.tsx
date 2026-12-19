import { Disclaimer } from "@/components/disclaimer";
import { Hero } from "@/components/hero";
import { HiringDirectory } from "@/components/hiring-directory";
import { JazzClub } from "@/components/jazzclub";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { activeEdition } from "@/data/editions";

export default function Home() {
  return (
    <>
      <a className="skip" href="#directory">Skip to opportunities</a>
      <SiteHeader />
      <main className="grid-bg">
        <Hero edition={activeEdition} />
        <div className="content">
          <HiringDirectory edition={activeEdition} />
          <JazzClub />
        </div>
        <Disclaimer />
      </main>
      <SiteFooter />
    </>
  );
}
