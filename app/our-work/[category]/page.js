// app/our-work/[category]/page.js
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Section, Eyebrow } from "@/components/ui";
import WorkGallery from "@/components/WorkGallery";
import { WORK_CATEGORIES, getWorkCategory } from "@/lib/work";

export function generateStaticParams() {
  return WORK_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const c = getWorkCategory(category);
  if (!c) return {};

  const title = `${c.title} Portfolio | Arts by Core9`;
  return {
    title,
    description: c.blurb,
    alternates: { canonical: `/our-work/${c.slug}` },
    openGraph: { title, description: c.blurb, url: `/our-work/${c.slug}` },
  };
}

export default function CategoryPage({ params }) {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({ params }) {
  const { category } = await params;
  const c = getWorkCategory(category);
  if (!c) notFound();

  return (
    <>
      {/* Header + category tabs */}
      <section>
        <Container className="pb-10 pt-12 md:pt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>PORTFOLIO</Eyebrow>
              <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">Our Work</h1>
            </div>
            <p className="text-sm text-white/60">
              Love what you see?{" "}
              <Link href="/contact" className="font-semibold text-[#E4001B] underline-offset-4 hover:underline">
                Get yourself one!
              </Link>
            </p>
          </div>

          <nav aria-label="Portfolio categories" className="mt-10 flex flex-wrap gap-2.5">
            <Link
              href="/our-work"
              aria-label="Back to all categories"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#131316] text-lg transition hover:border-[#E4001B] hover:text-[#E4001B]"
            >
              ←
            </Link>
            {WORK_CATEGORIES.map((t) => (
              <Link
                key={t.slug}
                href={`/our-work/${t.slug}`}
                aria-current={t.slug === c.slug ? "page" : undefined}
                className={`flex h-11 items-center rounded-xl border px-5 text-[13px] font-medium transition ${
                  t.slug === c.slug
                    ? "border-[#E4001B] bg-[#E4001B] text-white"
                    : "border-white/10 bg-[#131316] text-white/75 hover:border-white/30 hover:text-white"
                }`}
              >
                {t.title}
              </Link>
            ))}
          </nav>
        </Container>
      </section>

      {/* Category content */}
      <Section>
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{c.title}</h2>
        <p className="mb-8 mt-3 max-w-[620px] text-sm leading-relaxed text-white/55">{c.blurb}</p>

        {/* key resets the sub-filter, page limit and lightbox when you switch categories */}
        <WorkGallery key={c.slug} items={c.items} subs={c.subs} title={c.title} />
      </Section>
    </>
  );
}