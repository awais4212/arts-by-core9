import { PageHero, Section } from "./ui";

// Shared layout for legal pages (Privacy Policy, Terms of Service)
export default function LegalPage({ title, intro, updated, sections }) {
  return (
    <>
      <PageHero eyebrow="LEGAL" lines={[title]} text={intro} />

      <Section>
        <div className="mx-auto max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-white/50">
            Last updated: {updated}
          </p>

          <div className="mt-10 space-y-10">
            {sections.map((s, i) => (
              <section key={s.title}>
                <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
                  <span className="mr-3 text-[#E4001B]">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                {s.body?.map((p, j) => (
                  <p key={j} className="mt-4 text-sm leading-relaxed text-white/65">
                    {p}
                  </p>
                ))}
                {s.list && (
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-white/65">
                    {s.list.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E4001B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}