"use client";

import Image from "next/image";
import { useState } from "react";

/* ---------- SVG icons (inline, no external files) ---------- */

const Svg = ({ children }) => (
  <svg viewBox="0 0 64 64" className="h-20 w-20" role="img" aria-hidden="true">
    {children}
  </svg>
);

const Adobe = ({ t, bg, fg }) => (
  <Svg>
    <rect x="2.5" y="2.5" width="59" height="59" rx="14" fill={bg} stroke={fg} strokeWidth="2.5" />
    <text
      x="32"
      y="43"
      textAnchor="middle"
      fontSize="30"
      fontWeight="700"
      fontFamily="Arial, Helvetica, sans-serif"
      fill={fg}
    >
      {t}
    </text>
  </Svg>
);

const ICONS = {
  /* Adobe family */
  photoshop: () => <Adobe t="Ps" bg="#001E36" fg="#31A8FF" />,
  illustrator: () => <Adobe t="Ai" bg="#330000" fg="#FF9A00" />,
  aftereffects: () => <Adobe t="Ae" bg="#00005B" fg="#9999FF" />,
  premiere: () => <Adobe t="Pr" bg="#00005B" fg="#9999FF" />,
  animate: () => <Adobe t="An" bg="#2B0033" fg="#FF7BF2" />,
  xd: () => <Adobe t="Xd" bg="#470137" fg="#FF61F6" />,

  procreate: () => (
    <Svg>
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#1c1c20" />
      <path d="M24 50V16h13a10 10 0 0 1 0 20H24" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  dreams: () => (
    <Svg>
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#1c1c20" />
      <path d="M24 50V16h13a10 10 0 0 1 0 20H24" fill="none" stroke="#FF4D6D" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  clipstudio: () => (
    <Svg>
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#1b1b1b" />
      <path d="M44 22A16 16 0 1 0 44 42" fill="none" stroke="#FFD43B" strokeWidth="6" strokeLinecap="round" />
      <circle cx="46" cy="32" r="3.5" fill="#fff" />
    </Svg>
  ),
  krita: () => (
    <Svg>
      <defs>
        <linearGradient id="kr" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3BABFF" />
          <stop offset="1" stopColor="#0b3a66" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#kr)" />
      <path d="M23 15v34M23 33l19-18M29 30l15 19" fill="none" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  blender: () => (
    <Svg>
      <path d="M6 40 14 26h22l-6 8H19l-5 10z" fill="#EA7600" />
      <path d="M22 22 34 14l8 10z" fill="#F5A33A" />
      <circle cx="40" cy="38" r="11" fill="none" stroke="#5E9FD6" strokeWidth="6" />
      <circle cx="40" cy="38" r="4.5" fill="#fff" />
    </Svg>
  ),
  davinci: () => (
    <Svg>
      <circle cx="32" cy="32" r="29" fill="#232323" stroke="#fff" strokeWidth="1.5" />
      <circle cx="32" cy="22" r="8" fill="none" stroke="#FF5757" strokeWidth="4" />
      <circle cx="22.5" cy="38.5" r="8" fill="none" stroke="#3DDC84" strokeWidth="4" />
      <circle cx="41.5" cy="38.5" r="8" fill="none" stroke="#4DA3FF" strokeWidth="4" />
    </Svg>
  ),

  /* Web design */
  figma: () => (
    <Svg>
      <path d="M32 6H22a10 10 0 0 0 0 20h10z" fill="#F24E1E" />
      <path d="M32 6h10a10 10 0 0 1 0 20H32z" fill="#FF7262" />
      <path d="M32 26H22a10 10 0 0 0 0 20h10z" fill="#A259FF" />
      <circle cx="42" cy="36" r="10" fill="#1ABCFE" />
      <path d="M22 46h10v10a10 10 0 1 1-10-10z" fill="#0ACF83" />
    </Svg>
  ),
  sketch: () => (
    <Svg>
      <polygon points="32,58 5,26 18,8 46,8 59,26" fill="#FDB300" />
      <polygon points="5,26 59,26 32,58" fill="#EA6C00" />
      <polygon points="18,8 46,8 32,26" fill="#FDD231" />
      <polygon points="5,26 18,8 32,26" fill="#FDAD00" />
      <polygon points="59,26 46,8 32,26" fill="#FDAD00" />
    </Svg>
  ),
  framer: () => (
    <Svg>
      <g transform="translate(8 8) scale(2)">
        <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" fill="#fff" />
      </g>
    </Svg>
  ),
  webflow: () => (
    <Svg>
      <path d="M7 20 17 46 28 26 39 46 57 14" fill="none" stroke="#146EF5" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  canva: () => (
    <Svg>
      <defs>
        <linearGradient id="cv" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#00C4CC" />
          <stop offset="1" stopColor="#7D2AE8" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="29" fill="url(#cv)" />
      <path d="M42 22a13 13 0 1 0 0 20" fill="none" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" />
    </Svg>
  ),

  /* Web development */
  nextjs: () => (
    <Svg>
      <defs>
        <linearGradient id="nx" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="29" fill="#000" stroke="#fff" strokeWidth="2" />
      <path d="M23 44V20l19 26" fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
      <path d="M42 20v16" fill="none" stroke="url(#nx)" strokeWidth="4" />
    </Svg>
  ),
  react: () => (
    <Svg>
      <g fill="none" stroke="#61DAFB" strokeWidth="3">
        <ellipse cx="32" cy="32" rx="26" ry="10" />
        <ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(60 32 32)" />
        <ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(120 32 32)" />
      </g>
      <circle cx="32" cy="32" r="4.5" fill="#61DAFB" />
    </Svg>
  ),
  tailwind: () => (
    <Svg>
      <g transform="translate(8 8) scale(2)">
        <path
          fill="#38BDF8"
          d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"
        />
      </g>
    </Svg>
  ),
  javascript: () => (
    <Svg>
      <rect x="4" y="4" width="56" height="56" rx="6" fill="#F7DF1E" />
      <text
        x="55"
        y="54"
        textAnchor="end"
        fontSize="26"
        fontWeight="800"
        fontFamily="Arial, Helvetica, sans-serif"
        fill="#000"
      >
        JS
      </text>
    </Svg>
  ),
  wordpress: () => (
    <Svg>
      <circle cx="32" cy="32" r="29" fill="#21759B" />
      <circle cx="32" cy="32" r="25" fill="none" stroke="#fff" strokeWidth="2" />
      <path d="M15 22 25 47 32 29 39 47 49 22" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  elementor: () => (
    <Svg>
      <circle cx="32" cy="32" r="29" fill="#92003B" />
      <rect x="22" y="18" width="5" height="28" fill="#fff" />
      <rect x="31" y="18" width="13" height="5" fill="#fff" />
      <rect x="31" y="29.5" width="13" height="5" fill="#fff" />
      <rect x="31" y="41" width="13" height="5" fill="#fff" />
    </Svg>
  ),
  vercel: () => (
    <Svg>
      <polygon points="32,12 58,54 6,54" fill="#fff" />
    </Svg>
  ),

  /* Streaming */
  obs: () => (
    <Svg>
      <circle cx="32" cy="32" r="29" fill="#302E31" stroke="#fff" strokeWidth="1.5" />
      <g fill="#fff">
        <ellipse cx="32" cy="19" rx="6.5" ry="11" />
        <ellipse cx="32" cy="19" rx="6.5" ry="11" transform="rotate(120 32 32)" />
        <ellipse cx="32" cy="19" rx="6.5" ry="11" transform="rotate(240 32 32)" />
      </g>
    </Svg>
  ),
  streamlabs: () => (
    <Svg>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#31C3A2" />
      <text
        x="32"
        y="45"
        textAnchor="middle"
        fontSize="38"
        fontWeight="800"
        fontFamily="Arial, Helvetica, sans-serif"
        fill="#09322a"
      >
        S
      </text>
    </Svg>
  ),
  twitch: () => (
    <Svg>
      <path d="M10 8 6 18v32h12v8h8l8-8h10l14-14V8z" fill="#9146FF" />
      <rect x="32" y="19" width="5" height="14" fill="#fff" />
      <rect x="45" y="19" width="5" height="14" fill="#fff" />
    </Svg>
  ),
  youtube: () => (
    <Svg>
      <rect x="4" y="13" width="56" height="38" rx="12" fill="#FF0000" />
      <polygon points="26,23 26,41 43,32" fill="#fff" />
    </Svg>
  ),
  discord: () => (
    <Svg>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#5865F2" />
      <path
        d="M16 22q6-5 16-5t16 5q6 10 6 22-6 5-12 5l-3-5q-7 2-14 0l-3 5q-6 0-12-5 0-12 6-22z"
        fill="#fff"
      />
      <circle cx="25" cy="35" r="4" fill="#5865F2" />
      <circle cx="39" cy="35" r="4" fill="#5865F2" />
    </Svg>
  ),
};

/* ---------- Tool groups ----------
   Optional: add `logo: "/images/tools/name.svg"` to any tool to use an official
   logo file instead of the built-in icon. */

const GROUPS = [
  {
    id: "design",
    label: "Design",
    tools: [
      { name: "Photoshop", icon: "photoshop" },
      { name: "Illustrator", icon: "illustrator" },
      { name: "Procreate", icon: "procreate" },
      { name: "Clip Studio Paint", icon: "clipstudio" },
      { name: "Krita", icon: "krita" },
    ],
  },
  {
    id: "animation",
    label: "Animation",
    tools: [
      { name: "After Effects", icon: "aftereffects" },
      { name: "Premiere Pro", icon: "premiere" },
      { name: "Animate", icon: "animate" },
      { name: "Blender", icon: "blender" },
      { name: "DaVinci Resolve", icon: "davinci" },
      { name: "Procreate Dreams", icon: "dreams" },
    ],
  },
  {
    id: "webdesign",
    label: "Web Design",
    tools: [
      { name: "Figma", icon: "figma" },
      { name: "Adobe XD", icon: "xd" },
      { name: "Sketch", icon: "sketch" },
      { name: "Framer", icon: "framer" },
      { name: "Webflow", icon: "webflow" },
      { name: "Canva", icon: "canva" },
    ],
  },
  {
    id: "web",
    label: "Web",
    tools: [
      { name: "Next.js", icon: "nextjs" },
      { name: "React", icon: "react" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "JavaScript", icon: "javascript" },
      { name: "WordPress", icon: "wordpress" },
      { name: "Elementor", icon: "elementor" },
      { name: "Vercel", icon: "vercel" },
    ],
  },
  {
    id: "streaming",
    label: "Streaming",
    tools: [
      { name: "OBS Studio", icon: "obs" },
      { name: "Streamlabs", icon: "streamlabs" },
      { name: "Twitch", icon: "twitch" },
      { name: "YouTube", icon: "youtube" },
      { name: "Discord", icon: "discord" },
    ],
  },
];

function Squiggle({ className = "" }) {
  return (
    <svg aria-hidden="true" width="64" height="8" viewBox="0 0 64 8" fill="none" className={className}>
      <path d="M1 6.5C18 1 40 0 63 4" stroke="#E4001B" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function ToolIcon({ tool }) {
  if (tool.logo) {
    return (
      <Image src={tool.logo} alt={tool.name} width={80} height={80} className="h-20 w-20 object-contain" />
    );
  }
  const Icon = ICONS[tool.icon];
  return Icon ? <Icon /> : null;
}

export default function TechStack() {
  const [active, setActive] = useState(GROUPS[0].id);
  const group = GROUPS.find((g) => g.id === active);

  return (
    <div className="text-center">
      {/* Eyebrow with squiggle */}
      <div className="inline-flex flex-col items-center">
        <span className="text-xs font-semibold tracking-[0.2em] text-white">TOOLS &amp; STACK</span>
        <Squiggle className="mt-1" />
      </div>

      <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">
        The Tools We Use To Create Bold Visuals
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/60">
        Whether it&apos;s illustration, animation, a website or a full stream package, we work with
        industry-standard tools to deliver clean, professional results.
      </p>

      {/* Tabs */}
      <div role="tablist" className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
        {GROUPS.map((g) => {
          const on = g.id === active;
          return (
            <button
              key={g.id}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(g.id)}
              className={`relative pb-3 text-lg transition-colors sm:text-xl ${
                on ? "text-white" : "text-white/50 hover:text-white/80"
              }`}
            >
              {g.label}
              {on && <Squiggle className="absolute -bottom-0.5 left-1/2 -translate-x-1/2" />}
            </button>
          );
        })}
      </div>

      {/* Tools */}
      <ul
        key={group.id}
        role="tabpanel"
        className="tech-panel mx-auto mt-14 flex max-w-5xl flex-wrap justify-center gap-x-10 gap-y-10 sm:gap-x-14"
      >
        {group.tools.map((t) => (
          <li key={t.name} className="flex w-28 flex-col items-center gap-4">
            <ToolIcon tool={t} />
            <span className="text-sm text-white/65">{t.name}</span>
          </li>
        ))}
      </ul>

      <style>{`
        .tech-panel { animation: tech-fade 0.4s ease; }
        @keyframes tech-fade {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .tech-panel { animation: none; }
        }
      `}</style>
    </div>
  );
}