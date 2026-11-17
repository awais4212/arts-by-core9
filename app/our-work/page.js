import { Suspense } from "react";
import { PageHero, Section, Eyebrow, Heading, Button } from "@/components/ui";
import PortfolioGallery from "@/components/PortfolioGallery";

export const metadata = { title: "Our Work — Arts by Core9" };

export default function OurWork() {
  return (
    <>
      <PageHero
        eyebrow="SELECTED PROJECTS"
        lines={["Work that makes", "people look twice."]}
        text="Logos, banners, Twitch panels and book covers made with intent."
      />

      <Section>
        <Eyebrow>PORTFOLIO</Eyebrow>
        <Heading>A portfolio that speaks</Heading>
        <div className="mt-10">
          <Suspense fallback={<div className="min-h-[400px]" />}>
            <PortfolioGallery />
          </Suspense>
        </div>
        <div className="mt-12">
          <Button href="/contact">Discuss a project →</Button>
        </div>
      </Section>
    </>
  );
}