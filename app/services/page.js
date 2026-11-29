import { Suspense } from "react";
import { PageHero, Section, Eyebrow, Heading, Button } from "@/components/ui";
import ServiceTabs from "@/components/ServiceTabs";
import ProcessSteps from "@/components/ProcessSteps";
import ServicePackageBuilder from "@/components/ServicePackageBuilder";
import ServiceFAQ from "@/components/ServiceFAQ";

export const metadata = {
  title: "Services — Artworks, Animations, Comics, Websites, Twitch & More | Arts by Core9",
  description:
    "Arts by Core9 services: artworks, animations, comics, websites, Twitch overlays and panels, video editing and social media content for brands, creators and authors.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="WHAT WE DO"
        lines={["Creative services.", "One cohesive vision."]}
        text="From first sketch to final launch, we bring every part of your brand experience together."
      />

      {/* Suspense is required because ServiceTabs reads the ?tab= link */}
      <Suspense fallback={null}>
        <ServiceTabs />
      </Suspense>

      {/* How we work */}
      <Section>
        <Eyebrow>HOW WE WORK</Eyebrow>
        <Heading>From first idea to final files.</Heading>
        <ProcessSteps />
      </Section>

      {/* Build your package */}
      <Section>
        <div className="text-center">
          <Eyebrow>BUILD YOUR PACKAGE</Eyebrow>
          <Heading>Pick what you need</Heading>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/60">
            Choose one service or mix several. We will put together a quote around your selection.
          </p>
        </div>
        <ServicePackageBuilder />
      </Section>

      {/* FAQ */}
      <Section>
        <div className="text-center">
          <Eyebrow>FAQ</Eyebrow>
          <Heading>Questions, answered</Heading>
        </div>
        <ServiceFAQ />
      </Section>

      <Section className="!py-12">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <p className="text-lg text-white/70">Need any of these services?</p>
          <Button href="/contact">Get in touch →</Button>
        </div>
      </Section>
    </>
  );
}