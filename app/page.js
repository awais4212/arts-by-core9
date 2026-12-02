import { PageHero, Section, Button } from "@/components/ui";
import { STATS } from "@/lib/data";
import Testimonials from "@/components/Testimonials";
import PartnersPlatforms from "@/components/PartnersPlatforms";
import ServicesSection from "../components/SevicesSection";
import HomeMap from "../components/HomeMap";
import PortfolioShowcase from "@/components/PortfolioShowcase";

export default function Home() {
  return (
    <>
      <PageHero
        large
        trust
        awards
        eyebrow="AWARD-WINNING AGENCY"
        lines={[
          "Transforming Ideas Into",
          <span key="impact" className="text-[#E4001B]">
            Impactful Designs.
          </span>,
        ]}
        text="A full-service creative agency crafting stunning visuals, powerful stories and unforgettable brands."
      >
        <Button href="/contact">Let&apos;s Talk →</Button>
        <Button href="/our-work" variant="outline">
          Explore Our Work <span className="text-xs">▶</span>
        </Button>
      </PageHero>

      {/* Services */}
      <ServicesSection />

      {/* Work */}
      <PortfolioShowcase />

      {/* Partners & Platforms */}
      <PartnersPlatforms />

      {/* World map */}
      <HomeMap />

      {/* Stats */}
      <Section className="!py-10">
        <ul className="flex flex-wrap gap-x-12 gap-y-4 text-xl font-semibold">
          {STATS.map((s) => (
            <li key={s.label}>
              {s.value} {s.label.replace(/^./, (c) => c.toUpperCase())}
            </li>
          ))}
        </ul>
      </Section>

      {/* Testimonials */}
      <Testimonials />
    </>
  );
}