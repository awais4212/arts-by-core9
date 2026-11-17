import { PageHero, Section, Eyebrow, Heading, Stat } from "@/components/ui";
import { CLIENTS, STATS } from "@/lib/data";

export const metadata = { title: "Clients — Arts by Core9" };

export default function Clients() {
  return (
    <>
      <PageHero
        eyebrow="OUR CLIENTS"
        lines={["Good people.", "Ambitious brands."]}
        text="We partner with teams who believe in the power of thoughtful creativity and memorable experiences."
      />

      <Section>
        <Eyebrow>TRUSTED PARTNERSHIPS</Eyebrow>
        <Heading>Built on trust. Made to last.</Heading>
        <ul className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {CLIENTS.map((c) => (
            <li key={c} className="text-lg font-semibold">
              {c}
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Eyebrow>THE IMPACT</Eyebrow>
        <div className="mt-6 grid gap-10 md:grid-cols-3">
          {STATS.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </div>
      </Section>
    </>
  );
}