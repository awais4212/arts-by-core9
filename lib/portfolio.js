// w / h are each image's real size, so the gallery can keep the full picture visible.
// bg: "light" is for transparent logos with dark artwork (they'd vanish on a dark card).

const item = (category, n, title, w, h, bg = "dark") => ({
  id: `${category}-${n}`,
  category,
  title,
  src: `/images/portfolio/${category}/${category}-${String(n).padStart(2, "0")}.webp`,
  w,
  h,
  bg,
});

export const CATEGORIES = [
  {
    id: "logos",
    label: "Logo Design",
    title: "Logos that people remember.",
    desc: "Mascot, emblem and wordmark logos built for gamers, streamers, local businesses and brands that want a strong first impression.",
    includes: ["Mascot & esports logos", "Emblem and badge designs", "Wordmarks and brand marks", "Full file pack for web and print"],
    preview: [0, 1, 3, 8],
    previewGrid: "grid-cols-2",
    cellRatio: "aspect-square",
  },
  {
    id: "banners",
    label: "Banners",
    title: "Banners and screens that set the scene.",
    desc: "Channel banners, header artwork and stream screens that match your logo and look the same on every platform.",
    includes: ["YouTube and Twitch banners", "Starting soon and offline screens", "Social media headers", "Sized for each platform"],
    preview: [2, 3],
    previewGrid: "grid-cols-1",
    cellRatio: "aspect-[16/8]",
  },
  {
    id: "twitch",
    label: "Twitch Panels",
    title: "Twitch panels that look professional.",
    desc: "Custom panel sets for your channel page so viewers can find your schedule, rules, socials and donations at a glance.",
    includes: ["About, schedule and rules panels", "Socials, donate and Discord panels", "Custom characters and icons", "Matched to your channel theme"],
    preview: [0, 1],
    previewGrid: "grid-cols-2",
    cellRatio: "aspect-[4/3]",
  },
  {
    id: "covers",
    label: "Book Covers",
    title: "Covers that earn a second look.",
    desc: "Book covers for fiction, fantasy, thrillers and children's books, designed to stand out in a store and match the story inside.",
    includes: ["Ebook and print covers", "Full wrap covers with spine", "Series branding", "Marketing and promo graphics"],
    preview: [3, 4, 5],
    previewGrid: "grid-cols-3",
    cellRatio: "aspect-[2/3]",
  },
];

export const PORTFOLIO = [
  // Logos
  item("logos", 1, "Last Frontier Toys", 1000, 1000),
  item("logos", 2, "CyberZombi3", 1000, 1000),
  item("logos", 3, "SPEX", 1000, 1000),
  item("logos", 4, "DOBO", 1000, 1000),
  item("logos", 5, "Travelling Barbers", 501, 501),
  item("logos", 6, "Legions of Zoom", 1000, 1000),
  item("logos", 7, "P_STAB12", 1000, 1000),
  item("logos", 8, "Dice Do Part", 669, 1000),
  item("logos", 9, "New Age Card Kings", 1000, 1000),
  item("logos", 10, "Bad Cat Cables", 1000, 1000),
  item("logos", 11, "Better Branding", 1000, 1000, "light"),
  item("logos", 12, "P&E Mowing", 1000, 1000, "light"),
  item("logos", 13, "Punishers", 1000, 1000),

  // Banners
  item("banners", 1, "Stream Banner", 1800, 1013),
  item("banners", 2, "Senpai Twenty Banner", 1800, 450),
  item("banners", 3, "Legion of Zoom Banner", 1800, 720),
  item("banners", 4, "Starting Soon Screen", 1400, 788),

  // Twitch panels
  item("twitch", 1, "Twitch Panels — Lion", 678, 500),
  item("twitch", 2, "Twitch Panels — About Me", 1400, 990),

  // Book covers
  item("covers", 1, "Black Swan Series", 1200, 860),
  item("covers", 2, "Sleeping Beauty", 476, 471),
  item("covers", 3, "Puss in Boots & Jack", 949, 562),
  item("covers", 4, "The Ruolon War", 800, 1200),
  item("covers", 5, "The Huntress", 960, 1200),
  item("covers", 6, "Between Two Kingdoms", 647, 864),
  item("covers", 7, "Deliver Us", 647, 864),
];