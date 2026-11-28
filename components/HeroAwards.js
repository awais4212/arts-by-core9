import Image from "next/image";

// Same 8 badge images used by the Awards & Recognition section
const AWARDS = Array.from({ length: 8 }, (_, i) => ({
  src: `/images/awards/award-${i + 1}.webp`,
  alt: `Award or recognition badge ${i + 1}`,
}));

/* ------------------------------------------------------------------ */
/* Desktop: one slim row of badges, bottom-right of the hero           */
/* ------------------------------------------------------------------ */
const ROW_CSS = `
/* Entrance: badges rise in one after another */
.ha-in{
  opacity:0;
  animation:ha-in .7s cubic-bezier(.2,.8,.2,1) forwards;
  animation-delay:calc(var(--i) * 70ms + 500ms);
}
@keyframes ha-in{
  from{opacity:0;transform:translateY(12px) scale(.94)}
  to{opacity:1;transform:none}
}

/* Idle: very gentle float (separate "translate" property so hover can use transform) */
.ha-tile{
  position:relative;
  overflow:hidden;
  animation:ha-float 6s ease-in-out infinite;
  animation-delay:calc(var(--i) * -0.7s);
  transition:transform .3s ease,box-shadow .3s ease,border-color .3s ease;
}
@keyframes ha-float{
  0%,100%{translate:0 0}
  50%{translate:0 -3px}
}
.ha-tile:hover{
  transform:translateY(-3px) scale(1.08);
  border-color:#E4001B;
  box-shadow:0 12px 28px rgba(228,0,27,.5);
}

/* Soft red shine that sweeps across each badge */
.ha-tile::after{
  content:"";
  position:absolute;
  inset:0;
  pointer-events:none;
  background:linear-gradient(115deg,transparent 35%,rgba(228,0,27,.22) 50%,transparent 65%);
  transform:translateX(-130%);
  animation:ha-shine 6s ease-in-out infinite;
  animation-delay:calc(var(--i) * .5s + 1.5s);
}
@keyframes ha-shine{
  0%,55%{transform:translateX(-130%)}
  85%,100%{transform:translateX(130%)}
}

@media (prefers-reduced-motion:reduce){
  .ha-tile,.ha-tile::after,.ha-in{animation:none}
  .ha-in{opacity:1}
}
`;

export function HeroAwardsPanel() {
  return (
    <aside aria-label="Awards and recognition">
      <style>{ROW_CSS}</style>

      {/* Centered label */}
      <div className="mb-2.5 flex items-center justify-center gap-3">
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#E4001B]" />
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/70">
          Award-winning agency
        </p>
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#E4001B]" />
      </div>

      {/* One row of badges */}
      <ul className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#07070a]/55 p-2 shadow-[0_20px_50px_-20px_rgba(228,0,27,0.55)] backdrop-blur-md xl:gap-2.5 xl:p-2.5">
        {AWARDS.map((a, i) => (
          <li key={a.src} className="ha-in" style={{ "--i": i }}>
            <div
              className="ha-tile flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white p-1.5 shadow-[0_4px_14px_rgba(0,0,0,0.4)] xl:h-14 xl:w-14 xl:p-2"
              style={{ "--i": i }}
            >
              <Image
                src={a.src}
                alt={a.alt}
                width={120}
                height={120}
                sizes="56px"
                className="h-full w-full object-contain"
              />
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile / tablet: compact auto-scrolling strip under the buttons     */
/* ------------------------------------------------------------------ */
const STRIP_CSS = `
.hs-track{animation:hs-scroll 28s linear infinite;will-change:transform}
@keyframes hs-scroll{
  from{transform:translateX(0)}
  to{transform:translateX(-50%)}
}
.hs-mask{
  -webkit-mask-image:linear-gradient(to right,transparent,#000 8%,#000 92%,transparent);
  mask-image:linear-gradient(to right,transparent,#000 8%,#000 92%,transparent);
}
@media (prefers-reduced-motion:reduce){
  .hs-track{animation:none}
}
`;

export function HeroAwardsStrip() {
  const row = [...AWARDS, ...AWARDS];
  return (
    <div role="group" aria-label="Awards and recognition" className="mt-9 lg:hidden">
      <style>{STRIP_CSS}</style>

      <div className="mb-3 flex items-center justify-center gap-3">
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#E4001B]" />
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/70">
          Award-winning agency
        </p>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#E4001B]" />
      </div>

      <div className="hs-mask overflow-hidden py-1">
        <ul className="hs-track flex w-max">
          {row.map((a, i) => {
            const dup = i >= AWARDS.length;
            return (
              <li key={`${i}-${a.src}`} aria-hidden={dup || undefined} className="shrink-0 pr-3">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-white/10 bg-white p-2 shadow-[0_6px_18px_rgba(0,0,0,0.4)] sm:h-20 sm:w-20">
                  <Image
                    src={a.src}
                    alt={dup ? "" : a.alt}
                    width={120}
                    height={120}
                    sizes="80px"
                    className="h-full w-full object-contain"
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}