import Image from "next/image";
import { PageHero, Section, Eyebrow, Heading, Button } from "@/components/ui";
import { CATEGORIES, PORTFOLIO } from "@/lib/portfolio";

export const metadata = { title: "Services — Arts by Core9" };

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="WHAT WE DO"
        lines={["Creative services.", "One cohesive vision."]}
        text="From first sketch to final launch, we bring every part of your brand experience together."
      />

      {CATEGORIES.map((c, i) => {
        const pool = PORTFOLIO.filter((p) => p.category === c.id);
        const preview = c.preview.map((idx) => pool[idx]).filter(Boolean);
        const flip = i % 2 === 1;

        return (
          <Section key={c.id}>
            <div className="grid items-center gap-12 lg:grid-cols-2">
              {/* Text */}
              <div className={flip ? "lg:order-2" : ""}>
                <Eyebrow>{`0${i + 1} — ${c.label}`}</Eyebrow>
                <Heading>{c.title}</Heading>
                <p className="mt-5 max-w-[480px] text-sm leading-relaxed text-white/60">{c.desc}</p>

                <ul className="mt-6 space-y-2.5">
                  {c.includes.map((line) => (
                    <li key={line} className="flex items-center gap-3 text-sm text-white/80">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E4001B]" />
                      {line}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href={`/our-work?cat=${c.id}`}>See {c.label} work →</Button>
                  <Button href="/contact" variant="outline">
                    Start a project
                  </Button>
                </div>
              </div>

              {/* Preview collage */}
              <div className={`grid gap-3 ${c.previewGrid} ${flip ? "lg:order-1" : ""}`}>
                {preview.map((p) => (
                  <div
                    key={p.id}
                    className={`relative overflow-hidden rounded-2xl border border-white/10 ${c.cellRatio}`}
                    style={{ background: p.bg === "light" ? "#f1f1f1" : "#131316" }}
                  >
                    <Image
                      src={p.src}
                      alt={p.title}
                      fill
                      sizes="(min-width: 1024px) 28vw, 90vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </Section>
        );
      })}

      <Section>
        <Eyebrow>NEED SOMETHING ELSE?</Eyebrow>
        <Heading>Need any of these services?</Heading>
        <div className="mt-8">
          <Button href="/contact">Get in touch →</Button>
        </div>
      </Section>
    </>
  );
}