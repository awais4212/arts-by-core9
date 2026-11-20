import Image from "next/image";
import { Section, Eyebrow, Heading } from "@/components/ui";

const AWARDS = Array.from({ length: 8 }, (_, i) => ({
  src: `/images/awards/award-${i + 1}.webp`,
  alt: `Award or recognition badge ${i + 1}`,
}));

function Card({ award, hidden = false }) {
  return (
    <li
      aria-hidden={hidden || undefined}
      className="awards-item shrink-0 pr-4 sm:pr-5"
    >
      <div className="group flex h-28 w-28 items-center justify-center rounded-2xl border border-white/10 bg-white p-4 shadow-[0_6px_24px_rgba(0,0,0,0.35)] transition duration-300 hover:-translate-y-1.5 hover:border-[#E4001B] hover:shadow-[0_10px_30px_rgba(228,0,27,0.35)] sm:h-36 sm:w-36">
        <Image
          src={award.src}
          alt={hidden ? "" : award.alt}
          width={160}
          height={160}
          className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
        />
      </div>
    </li>
  );
}

export default function AwardsRecognition() {
  return (
    <Section>
      <div className="text-center">
        <Eyebrow>RECOGNITION</Eyebrow>
        <Heading>Awards &amp; Recognition</Heading>
        <p className="mx-auto mt-4 max-w-xl text-sm text-white/60">
          Proud to be recognized for the creativity and quality we put into every project.
        </p>
      </div>

      <div className="awards-mask mt-10 overflow-hidden py-4">
        <ul className="awards-track flex w-max">
          {AWARDS.map((a) => (
            <Card key={a.src} award={a} />
          ))}
          {/* duplicate set for a seamless loop */}
          {AWARDS.map((a) => (
            <Card key={`dup-${a.src}`} award={a} hidden />
          ))}
        </ul>
      </div>

      <style>{`
        .awards-track {
          animation: awards-scroll 30s linear infinite;
          will-change: transform;
        }
        .awards-mask:hover .awards-track {
          animation-play-state: paused;
        }
        .awards-mask {
          -webkit-mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
          mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
        }
        @keyframes awards-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .awards-track { animation: none; }
        }
      `}</style>
    </Section>
  );
}