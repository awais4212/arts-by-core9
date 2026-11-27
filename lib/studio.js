// Single source of truth for everything the chatbot knows about Arts by Core9.
// Fill every "" with your real value. Empty links are skipped automatically.

export const SITE_URL = "https://artsbycore9.com";

export const STUDIO = {
  name: "Arts by Core9",
  alias: "Core9 Digital",
  homeCity: "San José, California",
  email: "sales@artsbycore9.com",
  phone: "", // e.g. "+1 ..."
  socials: {
    instagram: "https://www.instagram.com/artsbycore9/",
    behance: "https://www.behance.net/artsbycore9/",
    discord: "", // paste your real Discord invite link
  },
};

export const PAGES = [
  { name: "Home", path: "/" },
  { name: "What We Do (services)", path: "/services" },
  { name: "Portfolio", path: "/our-work" },
  { name: "About us", path: "/about" },
  { name: "Team", path: "/team" },
  { name: "Locations", path: "/locations" },
  { name: "Contact us", path: "/contact" },
];

export const SERVICES = [
  "Artworks",
  "Animations",
  "Comics",
  "Websites",
  "Twitch Stuff (stream banners, panels, overlays)",
  "Video Editing",
  "Social Media",
  "UI/UX",
  "Logo design",
  "Book cover design",
];

export const LOCATIONS = [
  "San José (home city)",
  "Dallas",
  "Austin",
  "Houston",
  "Florida",
  "Miami",
  "Los Angeles",
  "San Francisco",
  "New York",
  "Chicago",
  "Delaware",
  "Saudi Arabia",
  "Dubai",
  "Qatar",
  "Bahrain",
  "Norway",
  "UK",
];

// names: lowercase names a visitor might type (full name AND first name).
// instagram: the member's own Instagram link ("" = falls back to studio Instagram).
export const TEAM = [
  {
    name: "Emma",
    names: ["emma"],
    role: "Artist & Illustrator",
    focus: "expressive illustration that brings characters and stories to life",
    instagram: "https://www.instagram.com/__emma__0.1/",
  },
  {
    name: "Amelia Jones",
    names: ["amelia jones", "amelia"],
    role: "Artist | Illustrator | Creative Mind",
    focus: "character art, illustrations, book covers and animation",
    instagram: "https://www.instagram.com/ameliajonesross.01/",
  },
  {
    name: "Shawn Walker",
    names: ["shawn walker", "shawn"],
    role: "", // e.g. "Logo Designer"
    focus: "",
    instagram: "", // paste Shawn's Instagram
  },
  // Add your other members here, same shape as above.
];

// Visitor wants a real person (without naming anyone)
export const WANTS_HUMAN =
  /\b(human|real person|a person|someone|somebody|team member|representative|live agent|live chat|customer support|redirect me|speak to|talk to|speak with|contact (the )?team)\b/i;

export function findMembers(text) {
  const t = String(text).toLowerCase();
  return TEAM.filter((m) =>
    m.names.some((n) => new RegExp(`\\b${n}\\b`).test(t))
  );
}

function igLink(label) {
  return { type: "instagram", label, url: STUDIO.socials.instagram };
}

// Deterministic reply + button(s) when the visitor names team member(s)
export function memberReply(members) {
  const links = [];
  const lines = [];

  members.forEach((m) => {
    const first = m.name.split(" ")[0];
    const intro = m.role
      ? `${m.name} is our ${m.role}${m.focus ? `, specializing in ${m.focus}` : ""}.`
      : `${m.name} is part of the Arts by Core9 team.`;

    if (m.instagram) {
      lines.push(
        `${intro} You can message ${first} directly on Instagram to discuss your project.`
      );
      links.push({
        type: "instagram",
        label: `Message ${first} on Instagram`,
        url: m.instagram,
      });
    } else {
      lines.push(
        `${intro} I don't have ${first}'s personal Instagram handy, so message the studio on Instagram and mention ${m.name} so it reaches them.`
      );
      links.push(igLink(`Message the studio (ask for ${first})`));
    }
  });

  return { reply: lines.join("\n\n"), links };
}

export function handoffReply() {
  const links = [igLink("Chat with us on Instagram")];
  if (STUDIO.socials.discord) {
    links.push({
      type: "discord",
      label: "Join our Discord",
      url: STUDIO.socials.discord,
    });
  }
  return {
    reply: `Of course! Our team would love to help you personally. Message us on Instagram${
      STUDIO.socials.discord ? " or join our Discord" : ""
    }, or email ${STUDIO.email}.`,
    links,
  };
}

// Platform buttons to attach when a message/reply mentions them
export function detectPlatformLinks(text) {
  const t = String(text).toLowerCase();
  const out = [];
  if (/instagram|\binsta\b/.test(t) && STUDIO.socials.instagram)
    out.push({ type: "instagram", label: "Instagram", url: STUDIO.socials.instagram });
  if (/behance|portfolio|past work/.test(t) && STUDIO.socials.behance)
    out.push({ type: "behance", label: "View our Behance", url: STUDIO.socials.behance });
  if (/discord/.test(t) && STUDIO.socials.discord)
    out.push({ type: "discord", label: "Join our Discord", url: STUDIO.socials.discord });
  return out;
}

export function buildKnowledge() {
  const s = STUDIO.socials;
  const team = TEAM.map(
    (m) =>
      `- ${m.name}${m.role ? ` (${m.role})` : ""}${m.focus ? `: ${m.focus}` : ""}${
        m.instagram ? ` | Instagram: ${m.instagram}` : ""
      }`
  ).join("\n");

  return `ABOUT
${STUDIO.name} (also known as ${STUDIO.alias}) is a creative art and design studio based in ${STUDIO.homeCity}, serving clients worldwide.

SERVICES
${SERVICES.map((x) => `- ${x}`).join("\n")}

TEAM
${team}

LOCATIONS WE SERVE
${LOCATIONS.join(", ")}

WEBSITE PAGES
${PAGES.map((p) => `- ${p.name}: ${SITE_URL}${p.path}`).join("\n")}

CONTACT & SOCIALS
- Email: ${STUDIO.email}
${STUDIO.phone ? `- Phone: ${STUDIO.phone}\n` : ""}- Instagram: ${s.instagram}
- Behance (portfolio): ${s.behance}
${s.discord ? `- Discord: ${s.discord}\n` : ""}- Payments: a "Pay Now" button on the site offers PayPal, Stripe and Wise.`;
}