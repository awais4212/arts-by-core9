import { PageHero, Section, Eyebrow, Heading, Button } from "@/components/ui";
import ServiceRows from "@/components/ServiceRows";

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

      <Section>
        <Eyebrow>OUR SERVICES</Eyebrow>
        <Heading>Pick what you need</Heading>
        <p className="mt-4 text-sm text-white/55">Tap a service to see what&apos;s included.</p>
        <div className="mt-10">
          <ServiceRows />
        </div>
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